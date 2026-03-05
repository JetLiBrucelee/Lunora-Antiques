import type { Express } from "express";
import { createServer, type Server } from "http";
import nodemailer from "nodemailer";
import { z } from "zod";
import { storage } from "./storage";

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

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },
});

const CONTACT_EMAIL = "eli@courtstawar.com";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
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
        : "General Inquiry - Lunora Global Antiques";

      const htmlBody = `
        <h2>New Inquiry from Lunora Global Antiques</h2>
        ${productName ? `<p><strong>Product:</strong> ${escapeHtml(productName)}</p>` : ''}
        ${productItemNumber ? `<p><strong>Item Number:</strong> ${escapeHtml(productItemNumber)}</p>` : ''}
        <p><strong>From:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `;

      const smtpConfigured = process.env.SMTP_USER && process.env.SMTP_PASS;

      if (smtpConfigured) {
        await transporter.sendMail({
          from: `"Lunora Global Antiques" <${process.env.SMTP_USER}>`,
          to: CONTACT_EMAIL,
          replyTo: email,
          subject,
          html: htmlBody,
        });
      }

      console.log(`Inquiry received: ${subject} from ${name} <${email}>`);
      res.json({
        success: true,
        message: "Your inquiry has been sent successfully.",
        mailtoFallback: !smtpConfigured,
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
        <h2>New Contact Form Message - Lunora Global Antiques</h2>
        <p><strong>From:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
      `;

      const smtpConfigured = process.env.SMTP_USER && process.env.SMTP_PASS;

      if (smtpConfigured) {
        await transporter.sendMail({
          from: `"Lunora Global Antiques" <${process.env.SMTP_USER}>`,
          to: CONTACT_EMAIL,
          replyTo: email,
          subject: `Contact: ${subject}`,
          html: htmlBody,
        });
      }

      console.log(`Contact message received: ${subject} from ${name} <${email}>`);
      res.json({
        success: true,
        message: "Your message has been sent successfully.",
        mailtoFallback: !smtpConfigured,
      });
    } catch (error) {
      console.error("Error sending contact message:", error);
      res.status(500).json({ message: "Failed to send message. Please try emailing us directly at eli@courtstawar.com" });
    }
  });

  return httpServer;
}
