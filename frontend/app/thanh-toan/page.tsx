import type { Metadata } from "next";
import CheckoutForm from "@/components/order/CheckoutForm";
import { PageHeader } from "@/components/shell/PageHeader";

export const metadata: Metadata = { title: "Đặt hàng", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHeader title="Đặt hàng" crumbs={[{ label: "Đặt hàng" }]} desc="Chế độ thử nghiệm (Test Mode) · Không phát sinh giao dịch hay thu tiền thật." />
      <div className="lt-container" style={{ marginBottom: 20 }}>
        <div
          role="note"
          aria-label="Thông báo chế độ thử nghiệm"
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 12,
            padding: "14px 16px",
            borderRadius: "var(--radius-md)",
            background: "#FFF8E6",
            border: "1px solid #E5C16C",
            color: "#5C4209",
            fontSize: 13.5,
            lineHeight: 1.55,
          }}
        >
          <span style={{ flex: "0 0 auto", marginTop: 2, color: "#B47B00" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
            </svg>
          </span>
          <div>
            <strong style={{ display: "block", fontSize: 14, color: "#432E04", marginBottom: 2 }}>
              Chế độ thử nghiệm (Test Mode) — Không phát sinh thanh toán thật
            </strong>
            Đây là cửa hàng trực tuyến thuộc dự án sinh viên (Student project – E-Business, Hanoi University). Bạn có thể trải nghiệm đầy đủ quy trình đặt hàng; đơn hàng và mã VietQR chỉ mang tính mô phỏng, vui lòng <strong>không chuyển khoản tiền thật</strong>.
          </div>
        </div>
      </div>
      <CheckoutForm />
    </>
  );
}
