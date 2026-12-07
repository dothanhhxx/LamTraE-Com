import type { FastifyPluginAsync } from "fastify";
import { adminAuthGuard } from "../../middleware/auth-guard.js";
import { MessageService } from "./message.service.js";
import { OrderRepository } from "../orders/order.repository.js";
import type { ContactType, MessageStatus } from "../../shared/types/contact.types.js";
import { isEmail, isPhone, normalizePhone } from "../../shared/checkout.js";

const TYPES = ["lien-he", "bao-gia", "danh-gia"] as const;
type Kind = (typeof TYPES)[number];

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const messagesRoutes: FastifyPluginAsync = async (fastify) => {
  // Public: Lấy danh sách đánh giá thực tế từ database (có đối chiếu đơn hàng để gắn nhãn Đã mua hàng)
  fastify.get("/api/reviews", async (request, reply) => {
    const query = (request.query as { product?: string }) || {};
    const slug = (query.product || "").trim();

    const [allReviews, allOrders] = await Promise.all([
      MessageService.getMessages({ type: "danh-gia" }),
      OrderRepository.findAll(),
    ]);

    const visible = allReviews.filter((m) => !slug || m.product === slug);

    const reviews = visible.map((m) => {
      const mPhone = normalizePhone(m.phone || "");
      const mCode = (m.subject || "").trim().toUpperCase();
      const matchedOrder = allOrders.find((o) => {
        if (o.status < 0) return false;
        const hasItem = !m.product || (o.items || []).some((it) => it.slug === m.product);
        if (!hasItem) return false;
        if (mCode && o.code.toUpperCase() === mCode) return true;
        if (mPhone && (normalizePhone(o.buyer?.phone || "") === mPhone || normalizePhone(o.recipient?.phone || "") === mPhone)) {
          return true;
        }
        return false;
      });
      const matchedItem = matchedOrder?.items?.find((it) => it.slug === m.product);
      const d = new Date(m.createdAt);
      const date = Number.isNaN(d.getTime())
        ? ""
        : `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;

      return {
        id: m.id,
        slug: m.product || "",
        name: m.name,
        stars: Math.max(1, Math.min(5, Number(m.stars) || 5)),
        date,
        text: m.message,
        verified: Boolean(matchedOrder),
        variant: matchedItem?.variant || undefined,
      };
    });

    reply.header("Cache-Control", "no-cache, no-store, must-revalidate");
    return { ok: true, reviews };
  });

  // Public: Gửi liên hệ, yêu cầu báo giá hoặc đánh giá sản phẩm
  fastify.post("/api/contact", async (request, reply) => {
    const b = (request.body as Record<string, any>) || {};
    if (b.website) {
      return reply.status(400).send({ error: "Bị chặn." });
    }

    const type = (TYPES as readonly string[]).includes(b.type) ? (b.type as Kind) : "lien-he";
    const rec = {
      type,
      name: str(b.name, 80),
      phone: normalizePhone(str(b.phone, 20)),
      email: str(b.email, 120),
      subject: str(b.subject, 120),
      company: str(b.company, 120),
      quantity: str(b.quantity, 40),
      budget: str(b.budget, 40),
      date: str(b.date, 40),
      product: str(b.product || b.subject, 80),
      stars: Math.max(1, Math.min(5, Number(b.stars) || 5)),
      message: str(b.message, 2000),
      createdAt: new Date().toISOString(),
    };

    const errors: Record<string, string> = {};
    if (!rec.name) errors.name = "Bạn cho Lam Trà xin tên.";
    if (type === "danh-gia") {
      if (rec.message.length < 10) errors.message = "Bạn viết thêm vài dòng cảm nhận nhé.";
    } else {
      if (!isPhone(rec.phone) && !isEmail(rec.email)) {
        errors.phone = "Bạn để lại số điện thoại hoặc email để Lam Trà liên lạc.";
      }
      if (type === "lien-he" && rec.message.length < 5) {
        errors.message = "Bạn ghi nội dung cần hỏi nhé.";
      }
    }

    if (Object.keys(errors).length > 0) {
      return reply.status(422).send({ errors });
    }

    await MessageService.createMessage(rec as any);
    return { ok: true };
  });

  // Admin: Lấy danh sách tin nhắn và thống kê
  fastify.get("/api/admin/messages", { preHandler: [adminAuthGuard] }, async (request) => {
    const query = (request.query as Record<string, string>) || {};
    const typeParam = query.type;
    const statusParam = query.status;
    const search = query.search || undefined;

    const type = typeParam ? (typeParam as ContactType) : undefined;
    const status = statusParam ? (statusParam as MessageStatus) : undefined;

    const [messages, metrics] = await Promise.all([
      MessageService.getMessages({ type, status, search }),
      MessageService.getMetrics(),
    ]);

    return {
      ok: true,
      messages,
      metrics,
    };
  });

  // Admin: Cập nhật trạng thái tin nhắn
  fastify.patch("/api/admin/messages", { preHandler: [adminAuthGuard] }, async (request, reply) => {
    const body = (request.body as { id?: string; status?: MessageStatus; adminNote?: string }) || {};
    const { id, status, adminNote } = body;

    if (!id || !status) {
      return reply.status(400).send({ ok: false, error: "Thiếu ID hoặc trạng thái mới." });
    }

    const result = await MessageService.updateStatus(id, status, adminNote);
    if (!result.ok) {
      return reply.status(400).send({ ok: false, error: result.error });
    }

    return { ok: true };
  });
};
