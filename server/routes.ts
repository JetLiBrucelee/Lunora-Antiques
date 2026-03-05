import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import multer from "multer";
import path from "path";
import fs from "fs";
import { storage } from "./storage";
import { getUncachableResendClient } from "./resend";
import { analyzeProductImage } from "./ai";
import { insertProductSchema } from "@shared/schema";

const ADMIN_EMAIL = "eli@courtstawar.com";
const ADMIN_PASSWORD = "Admin1122";

const uploadDir = path.join(process.cwd(), "client", "public", "images", "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, uploadDir),
    filename: (_req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const ext = path.extname(file.originalname);
      cb(null, `product-${uniqueSuffix}${ext}`);
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = allowed.test(file.mimetype);
    cb(null, extOk && mimeOk);
  },
});

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.session?.isAdmin) {
    return next();
  }
  res.status(401).json({ message: "Unauthorized" });
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const inquirySchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(200),
  phone: z.string().max(50).optional().default(""),
  message: z.string().min(1).max(5000),
  productName: z.string().max(500).optional().default(""),
  productItemNumber: z.string().max(50).nullable().optional(),
});

const contactSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(200),
  subject: z.string().min(1).max(500),
  message: z.string().min(1).max(5000),
});

const CONTACT_EMAIL = "eli@courtstawar.com";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // ── Admin Auth ────────────────────────────────────────────────
  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body;
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      req.session.isAdmin = true;
      req.session.adminEmail = email;
      return res.json({ success: true, email });
    }
    res.status(401).json({ message: "Invalid email or password" });
  });

  app.post("/api/admin/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to logout" });
      }
      res.json({ success: true });
    });
  });

  app.get("/api/admin/me", (req, res) => {
    if (req.session?.isAdmin) {
      return res.json({ authenticated: true, email: req.session.adminEmail });
    }
    res.status(401).json({ authenticated: false });
  });

  // ── Admin Stats ───────────────────────────────────────────────
  app.get("/api/admin/stats", requireAdmin, async (_req, res) => {
    try {
      const totalProducts = await storage.getProductCount();
      const categoryStats = await storage.getCategoryStats();
      const allProducts = await storage.getAllProductsForAdmin();
      const featuredCount = allProducts.filter(p => p.featured).length;
      const inStockCount = allProducts.filter(p => p.inStock).length;

      res.json({
        totalProducts,
        categories: categoryStats.length,
        featured: featuredCount,
        inStock: inStockCount,
        categoryStats,
      });
    } catch (error) {
      console.error("Error fetching admin stats:", error);
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  // ── Admin Products CRUD ───────────────────────────────────────
  app.get("/api/admin/products", requireAdmin, async (_req, res) => {
    try {
      const products = await storage.getAllProductsForAdmin();
      res.json(products);
    } catch (error) {
      console.error("Error fetching admin products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.post("/api/admin/products", requireAdmin, async (req, res) => {
    try {
      const parsed = insertProductSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid product data", errors: parsed.error.flatten() });
      }
      const product = await storage.createProduct(parsed.data);
      res.status(201).json(product);
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  app.get("/api/admin/products/:id", requireAdmin, async (req, res) => {
    try {
      const product = await storage.getProductById(parseInt(req.params.id));
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.patch("/api/admin/products/:id", requireAdmin, async (req, res) => {
    try {
      const parsed = insertProductSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid product data", errors: parsed.error.flatten() });
      }
      const product = await storage.updateProduct(parseInt(req.params.id), parsed.data);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  app.delete("/api/admin/products/:id", requireAdmin, async (req, res) => {
    try {
      const deleted = await storage.deleteProduct(parseInt(req.params.id));
      if (!deleted) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // ── Image Upload ──────────────────────────────────────────────
  app.post("/api/admin/upload", requireAdmin, upload.single("image"), (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "No image uploaded" });
    }
    const imageUrl = `/images/uploads/${req.file.filename}`;
    res.json({ url: imageUrl });
  });

  // ── AI Image Analysis ────────────────────────────────────────
  app.post("/api/admin/analyze-image", requireAdmin, async (req, res) => {
    try {
      const { image } = req.body;
      if (!image) {
        return res.status(400).json({ message: "No image data provided" });
      }
      const base64Data = image.includes(",") ? image.split(",")[1] : image;
      const analysis = await analyzeProductImage(base64Data);
      res.json(analysis);
    } catch (error) {
      console.error("Error analyzing image:", error);
      res.status(500).json({ message: "Failed to analyze image" });
    }
  });

  // ── Public Product Routes ─────────────────────────────────────
  app.get("/api/products", async (req, res) => {
    try {
      const parsedPage = req.query.page ? parseInt(req.query.page as string) : 1;
      const parsedCount = req.query.count ? parseInt(req.query.count as string) : 24;
      const parsedMinPrice = req.query.minPrice ? parseInt(req.query.minPrice as string) : undefined;
      const parsedMaxPrice = req.query.maxPrice ? parseInt(req.query.maxPrice as string) : undefined;

      const filters = {
        page: isNaN(parsedPage) || parsedPage < 1 ? 1 : parsedPage,
        count: isNaN(parsedCount) || parsedCount < 1 ? 24 : Math.min(parsedCount, 100),
        sort: req.query.sort as string | undefined,
        category: req.query.category as string | undefined,
        period: req.query.period as string | undefined,
        maker: req.query.maker as string | undefined,
        material: req.query.material as string | undefined,
        origin: req.query.origin as string | undefined,
        style: req.query.style as string | undefined,
        productType: req.query.productType as string | undefined,
        minPrice: parsedMinPrice !== undefined && !isNaN(parsedMinPrice) ? parsedMinPrice : undefined,
        maxPrice: parsedMaxPrice !== undefined && !isNaN(parsedMaxPrice) ? parsedMaxPrice : undefined,
        search: req.query.search as string | undefined,
        featured: req.query.featured === 'true' ? true : undefined,
      };

      const result = await storage.getProducts(filters);
      res.json(result);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:slug", async (req, res) => {
    try {
      const product = await storage.getProductBySlug(req.params.slug);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      console.error("Error fetching product:", error);
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  app.get("/api/filters", async (_req, res) => {
    try {
      const filters = await storage.getFilterOptions();
      res.json(filters);
    } catch (error) {
      console.error("Error fetching filters:", error);
      res.status(500).json({ message: "Failed to fetch filters" });
    }
  });

  app.get("/api/featured", async (_req, res) => {
    try {
      const result = await storage.getProducts({ featured: true, count: 8 });
      res.json(result.products);
    } catch (error) {
      console.error("Error fetching featured products:", error);
      res.status(500).json({ message: "Failed to fetch featured products" });
    }
  });

  app.post("/api/inquire", async (req, res) => {
    try {
      const parsed = inquirySchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid form data. Please check all required fields." });
      }
      const { name, email, phone, message, productName, productItemNumber } = parsed.data;

      const subject = productName
        ? `Inquiry: ${productName} (${productItemNumber || 'N/A'})`
        : "General Inquiry - Courtstawar Global Antiques";

      const htmlBody = `
        <h2>New Inquiry from Courtstawar Global Antiques</h2>
        ${productName ? `<p><strong>Product:</strong> ${escapeHtml(productName)}</p>` : ''}
        ${productItemNumber ? `<p><strong>Item Number:</strong> ${escapeHtml(productItemNumber)}</p>` : ''}
        <p><strong>From:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `;

      const { client, fromEmail } = await getUncachableResendClient();
      await client.emails.send({
        from: fromEmail || "Courtstawar Global Antiques <onboarding@resend.dev>",
        to: CONTACT_EMAIL,
        replyTo: email,
        subject,
        html: htmlBody,
      });

      console.log(`Inquiry sent via Resend: ${subject} from ${name} <${email}>`);
      res.json({
        success: true,
        message: "Your inquiry has been sent successfully.",
      });
    } catch (error) {
      console.error("Error sending inquiry:", error);
      res.status(500).json({ message: "Failed to send inquiry. Please try emailing us directly at eli@courtstawar.com" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const parsed = contactSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid form data. Please check all required fields." });
      }
      const { name, email, subject, message } = parsed.data;

      const htmlBody = `
        <h2>New Contact Form Message - Courtstawar Global Antiques</h2>
        <p><strong>From:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `;

      const { client, fromEmail } = await getUncachableResendClient();
      await client.emails.send({
        from: fromEmail || "Courtstawar Global Antiques <onboarding@resend.dev>",
        to: CONTACT_EMAIL,
        replyTo: email,
        subject: `Contact: ${subject}`,
        html: htmlBody,
      });

      console.log(`Contact message sent via Resend: ${subject} from ${name} <${email}>`);
      res.json({
        success: true,
        message: "Your message has been sent successfully.",
      });
    } catch (error) {
      console.error("Error sending contact message:", error);
      res.status(500).json({ message: "Failed to send message. Please try emailing us directly at eli@courtstawar.com" });
    }
  });

  return httpServer;
}
