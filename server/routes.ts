import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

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

  return httpServer;
}
