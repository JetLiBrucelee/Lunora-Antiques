import { products, users, type User, type InsertUser, type Product, type InsertProduct } from "@shared/schema";
import { db } from "./db";
import { eq, ilike, and, gte, lte, sql, asc, desc, count } from "drizzle-orm";

export interface ProductFilters {
  page?: number;
  count?: number;
  sort?: string;
  category?: string;
  period?: string;
  maker?: string;
  material?: string;
  origin?: string;
  style?: string;
  productType?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  featured?: boolean;
}

export interface FilterOptions {
  categories: string[];
  periods: string[];
  makers: string[];
  materials: string[];
  origins: string[];
  styles: string[];
  productTypes: string[];
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getProducts(filters: ProductFilters): Promise<{ products: Product[]; total: number }>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProductById(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: number, data: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: number): Promise<boolean>;
  getAllProductsForAdmin(): Promise<Pick<Product, 'id' | 'name' | 'category' | 'price' | 'images' | 'featured' | 'inStock' | 'itemNumber' | 'slug'>[]>;
  getFilterOptions(): Promise<FilterOptions>;
  getProductCount(): Promise<number>;
  getCategoryStats(): Promise<{ category: string; count: number }[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getProducts(filters: ProductFilters): Promise<{ products: Product[]; total: number }> {
    const page = filters.page || 1;
    const limit = filters.count || 24;
    const offset = (page - 1) * limit;

    const conditions = [];

    if (filters.category) {
      conditions.push(eq(products.category, filters.category));
    }
    if (filters.period) {
      conditions.push(eq(products.period, filters.period));
    }
    if (filters.maker) {
      conditions.push(eq(products.maker, filters.maker));
    }
    if (filters.material) {
      conditions.push(eq(products.material, filters.material));
    }
    if (filters.origin) {
      conditions.push(eq(products.origin, filters.origin));
    }
    if (filters.style) {
      conditions.push(eq(products.style, filters.style));
    }
    if (filters.productType) {
      conditions.push(eq(products.productType, filters.productType));
    }
    if (filters.minPrice !== undefined) {
      conditions.push(gte(products.price, filters.minPrice));
    }
    if (filters.maxPrice !== undefined) {
      conditions.push(lte(products.price, filters.maxPrice));
    }
    if (filters.search) {
      conditions.push(ilike(products.name, `%${filters.search}%`));
    }
    if (filters.featured) {
      conditions.push(eq(products.featured, true));
    }

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    let orderBy;
    switch (filters.sort) {
      case 'price-asc':
        orderBy = asc(products.price);
        break;
      case 'price-desc':
        orderBy = desc(products.price);
        break;
      case 'name-asc':
        orderBy = asc(products.name);
        break;
      case 'name-desc':
        orderBy = desc(products.name);
        break;
      case 'newest':
        orderBy = desc(products.id);
        break;
      default:
        orderBy = desc(products.featured);
        break;
    }

    const [totalResult] = await db
      .select({ count: count() })
      .from(products)
      .where(whereClause);

    const results = await db
      .select()
      .from(products)
      .where(whereClause)
      .orderBy(orderBy, asc(products.id))
      .limit(limit)
      .offset(offset);

    return { products: results, total: totalResult.count };
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.slug, slug));
    return product || undefined;
  }

  async getProductById(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db.insert(products).values(insertProduct).returning();
    return product;
  }

  async getFilterOptions(): Promise<FilterOptions> {
    const [cats, periods, makers, materials, origins, styles, types] = await Promise.all([
      db.selectDistinct({ value: products.category }).from(products).orderBy(asc(products.category)),
      db.selectDistinct({ value: products.period }).from(products).where(sql`${products.period} IS NOT NULL`).orderBy(asc(products.period)),
      db.selectDistinct({ value: products.maker }).from(products).where(sql`${products.maker} IS NOT NULL`).orderBy(asc(products.maker)),
      db.selectDistinct({ value: products.material }).from(products).where(sql`${products.material} IS NOT NULL`).orderBy(asc(products.material)),
      db.selectDistinct({ value: products.origin }).from(products).where(sql`${products.origin} IS NOT NULL`).orderBy(asc(products.origin)),
      db.selectDistinct({ value: products.style }).from(products).where(sql`${products.style} IS NOT NULL`).orderBy(asc(products.style)),
      db.selectDistinct({ value: products.productType }).from(products).where(sql`${products.productType} IS NOT NULL`).orderBy(asc(products.productType)),
    ]);

    return {
      categories: cats.map(c => c.value),
      periods: periods.map(p => p.value!),
      makers: makers.map(m => m.value!),
      materials: materials.map(m => m.value!),
      origins: origins.map(o => o.value!),
      styles: styles.map(s => s.value!),
      productTypes: types.map(t => t.value!),
    };
  }

  async getProductCount(): Promise<number> {
    const [result] = await db.select({ count: count() }).from(products);
    return result.count;
  }

  async updateProduct(id: number, data: Partial<InsertProduct>): Promise<Product | undefined> {
    const [product] = await db.update(products).set(data).where(eq(products.id, id)).returning();
    return product || undefined;
  }

  async deleteProduct(id: number): Promise<boolean> {
    const result = await db.delete(products).where(eq(products.id, id)).returning();
    return result.length > 0;
  }

  async getAllProductsForAdmin(): Promise<Pick<Product, 'id' | 'name' | 'category' | 'price' | 'images' | 'featured' | 'inStock' | 'itemNumber' | 'slug'>[]> {
    return db.select({
      id: products.id,
      name: products.name,
      category: products.category,
      price: products.price,
      images: products.images,
      featured: products.featured,
      inStock: products.inStock,
      itemNumber: products.itemNumber,
      slug: products.slug,
    }).from(products).orderBy(desc(products.id));
  }

  async getCategoryStats(): Promise<{ category: string; count: number }[]> {
    const results = await db
      .select({ category: products.category, count: count() })
      .from(products)
      .groupBy(products.category)
      .orderBy(asc(products.category));
    return results;
  }
}

export const storage = new DatabaseStorage();
