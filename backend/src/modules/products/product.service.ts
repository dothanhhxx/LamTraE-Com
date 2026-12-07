import { ProductRepository } from "./product.repository.js";
import { MessageRepository } from "../messages/message.repository.js";
import { OrderRepository } from "../orders/order.repository.js";
import type { Product } from "../../shared/types/product.types.js";

export class ProductService {
  /** Tính rating, reviews, sold thực tế từ database (messages loại danh-gia và orders đã hoàn thành) */
  private static async attachLiveStats(products: Product[]): Promise<Product[]> {
    try {
      const [messages, orders] = await Promise.all([
        MessageRepository.findAll(),
        OrderRepository.findAll(),
      ]);

      const reviewStats = new Map<string, { sum: number; count: number }>();
      for (const m of messages) {
        if (m.type !== "danh-gia" || !m.product) continue;
        const stars = Math.max(1, Math.min(5, Number(m.stars) || 5));
        const prev = reviewStats.get(m.product) ?? { sum: 0, count: 0 };
        prev.sum += stars;
        prev.count += 1;
        reviewStats.set(m.product, prev);
      }

      const soldMap = new Map<string, number>();
      for (const o of orders) {
        // Chỉ tính đơn đã hoàn thành (status === 3)
        if (o.status !== 3) continue;
        for (const it of o.items || []) {
          soldMap.set(it.slug, (soldMap.get(it.slug) ?? 0) + (Number(it.qty) || 0));
        }
      }

      return products.map((p) => {
        const rs = reviewStats.get(p.slug);
        const reviews = rs ? rs.count : 0;
        const rating = rs && rs.count > 0 ? Math.round((rs.sum / rs.count) * 10) / 10 : 0;
        const sold = soldMap.get(p.slug) ?? 0;
        return { ...p, rating, reviews, sold };
      });
    } catch {
      return products.map((p) => ({ ...p, rating: 0, reviews: 0, sold: 0 }));
    }
  }

  /** Lấy danh sách sản phẩm (storefront: chỉ lấy active, admin: lấy toàn bộ trừ deleted) */
  static async getAllProducts(includeInactive = false): Promise<Product[]> {
    const list = await ProductRepository.findAll();
    const filtered = list.filter((p) => {
      if (p.deleted) return false;
      if (!includeInactive && p.active === false) return false;
      return true;
    });
    return this.attachLiveStats(filtered);
  }

  /** Lấy chi tiết một sản phẩm theo slug */
  static async getProductBySlug(slug: string, includeInactive = false): Promise<Product | null> {
    const p = await ProductRepository.findBySlug(slug);
    if (!p || p.deleted) return null;
    if (!includeInactive && p.active === false) return null;
    const [withStats] = await this.attachLiveStats([p]);
    return withStats;
  }

  /** Thêm mới một sản phẩm */
  static async createProduct(data: Partial<Product>): Promise<{ ok: boolean; product?: Product; error?: string }> {
    if (!data.name || !data.name.trim()) {
      return { ok: false, error: "Tên sản phẩm không được để trống." };
    }

    const slug = (data.slug || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");

    if (!slug) {
      return { ok: false, error: "Đường dẫn (slug) không hợp lệ." };
    }

    const existing = await ProductRepository.findBySlug(slug);
    if (existing && !existing.deleted) {
      return { ok: false, error: `Mã đường dẫn "${slug}" đã tồn tại. Vui lòng chọn slug khác.` };
    }

    const base = Number(data.base);
    if (isNaN(base) || base <= 0) {
      return { ok: false, error: "Giá bán cơ sở phải là số lớn hơn 0." };
    }

    const product: Product = {
      slug,
      name: data.name.trim(),
      category: data.category || "tra-xanh",
      kind: data.kind || "Trà xanh",
      note: data.note || "",
      base,
      compareAt: data.compareAt ? Number(data.compareAt) : undefined,
      standardBase: data.standardBase ? Number(data.standardBase) : undefined,
      fixed: !!data.fixed,
      rating: data.rating ?? 0,
      reviews: data.reviews || 0,
      sold: data.sold || 0,
      isNew: data.isNew !== undefined ? data.isNew : true,
      addedAt: data.addedAt || new Date().toISOString().slice(0, 10),
      origin: data.origin || "Tân Cương · Thái Nguyên",
      ph: data.ph || "moccau",
      standardPh: data.standardPh || undefined,
      gallery: data.gallery || [],
      standardGallery: data.standardGallery || [],
      desc: data.desc || "",
      purposes: data.purposes || ["hang-ngay"],
      occasions: data.occasions || [],
      specs: data.specs || [],
      brew: data.brew,
      stock: data.stock || {},
      active: data.active !== undefined ? data.active : true,
      deleted: false,
    };

    const saved = await ProductRepository.save(product);
    return { ok: true, product: saved };
  }

  /** Cập nhật thông tin toàn diện của sản phẩm */
  static async updateProduct(
    currentSlug: string,
    data: Partial<Product>
  ): Promise<{ ok: boolean; product?: Product; error?: string }> {
    const existing = await ProductRepository.findBySlug(currentSlug);
    if (!existing || existing.deleted) {
      return { ok: false, error: "Không tìm thấy sản phẩm cần cập nhật." };
    }

    const newSlug = data.slug
      ? data.slug
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, "-")
          .replace(/^-+|-+$/g, "")
      : currentSlug;

    if (newSlug !== currentSlug) {
      const slugCheck = await ProductRepository.findBySlug(newSlug);
      if (slugCheck && !slugCheck.deleted) {
        return { ok: false, error: `Mã đường dẫn "${newSlug}" đã được sử dụng bởi sản phẩm khác.` };
      }
    }

    const base = data.base !== undefined ? Number(data.base) : existing.base;
    if (isNaN(base) || base <= 0) {
      return { ok: false, error: "Giá bán cơ sở phải là số lớn hơn 0." };
    }

    const merged: Product = {
      ...existing,
      ...data,
      slug: newSlug,
      base,
      compareAt: data.compareAt !== undefined ? (data.compareAt ? Number(data.compareAt) : undefined) : existing.compareAt,
      standardBase: data.standardBase !== undefined ? (data.standardBase ? Number(data.standardBase) : undefined) : existing.standardBase,
      standardPh: data.standardPh !== undefined ? (data.standardPh || undefined) : existing.standardPh,
      standardGallery: data.standardGallery !== undefined ? data.standardGallery : existing.standardGallery,
      active: data.active !== undefined ? data.active : existing.active,
      deleted: false,
    };

    const saved = await ProductRepository.save(merged, currentSlug);
    return { ok: true, product: saved };
  }

  /** Xóa sản phẩm */
  static async deleteProduct(slug: string): Promise<{ ok: boolean; error?: string }> {
    const existing = await ProductRepository.findBySlug(slug);
    if (!existing || existing.deleted) {
      return { ok: false, error: "Không tìm thấy sản phẩm cần xóa." };
    }

    await ProductRepository.delete(slug);
    return { ok: true };
  }

  /** Cập nhật nhanh giá và trạng thái (inline edit) */
  static async updateQuick(
    slug: string,
    patch: { base?: number; compareAt?: number; standardBase?: number; active?: boolean; stock?: Record<string, number> }
  ): Promise<{ ok: boolean; product?: Product; error?: string }> {
    const updated = await ProductRepository.updateQuick(slug, patch);
    if (!updated) {
      return { ok: false, error: "Không tìm thấy sản phẩm." };
    }
    return { ok: true, product: updated };
  }

  /** Đồng bộ danh mục sản phẩm chuẩn vào hệ thống */
  static async syncDefaults(forceReset = false): Promise<{ ok: boolean; count: number; products: Product[] }> {
    const products = await ProductRepository.syncDefaults(forceReset);
    return { ok: true, count: products.length, products };
  }
}

