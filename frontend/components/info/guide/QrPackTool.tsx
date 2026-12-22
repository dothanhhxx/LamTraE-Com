"use client";

import { useEffect, useMemo, useState } from "react";
import { Button, CopyButton, Icon } from "@/components/ds";
import type { Product } from "@/lib/products";
import { SITE } from "@/lib/site";

export default function QrPackTool({
  products,
  initialSlug,
}: {
  products: Product[];
  initialSlug?: string;
}) {
  const teaProducts = useMemo(() => {
    const withBrew = products.filter((p) => p.brew);
    return withBrew.length > 0 ? withBrew : products;
  }, [products]);

  const [qrTargetSlug, setQrTargetSlug] = useState<string>(() => {
    if (initialSlug && products.some((p) => p.slug === initialSlug)) {
      return initialSlug;
    }
    return "all";
  });

  useEffect(() => {
    if (initialSlug && products.some((p) => p.slug === initialSlug)) {
      setQrTargetSlug(initialSlug);
    }
  }, [initialSlug, products]);
  const [origin, setOrigin] = useState(() =>
    SITE.url && !SITE.url.includes("localhost")
      ? SITE.url.replace(/\/$/, "")
      : "https://lamtravn.duckdns.org"
  );

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      !window.location.hostname.includes("localhost") &&
      window.location.hostname !== "127.0.0.1"
    ) {
      setOrigin(window.location.origin);
    }
  }, []);

  const qrUrl = useMemo(() => {
    const base = `${origin}/huong-dan`;
    if (qrTargetSlug && qrTargetSlug !== "all") {
      return `${base}?tra=${encodeURIComponent(qrTargetSlug)}`;
    }
    return base;
  }, [origin, qrTargetSlug]);

  const qrImageSrc = useMemo(() => {
    const params = new URLSearchParams({
      size: "600x600",
      margin: "16",
      color: "24341F",
      bgcolor: "FCF8F1",
      format: "svg",
      qzone: "2",
      data: qrUrl,
    });
    return `https://api.qrserver.com/v1/create-qr-code/?${params.toString()}`;
  }, [qrUrl]);

  const qrPngDownloadSrc = useMemo(() => {
    const params = new URLSearchParams({
      size: "1000x1000",
      margin: "24",
      color: "24341F",
      bgcolor: "FCF8F1",
      format: "png",
      qzone: "2",
      data: qrUrl,
    });
    return `https://api.qrserver.com/v1/create-qr-code/?${params.toString()}`;
  }, [qrUrl]);

  const handleDownloadQr = async (format: "svg" | "png") => {
    const src = format === "svg" ? qrImageSrc : qrPngDownloadSrc;
    const fileName =
      qrTargetSlug === "all"
        ? `qr-lam-tra-huong-dan.${format}`
        : `qr-lam-tra-${qrTargetSlug}.${format}`;
    try {
      const response = await fetch(src);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(src, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section
      id="ma-qr-bao-bi"
      className="lt-guide-section lt-guide-qr-section"
      aria-labelledby="heading-ma-qr"
    >
      <div className="lt-container">
        <details className="lt-guide-qr-details">
          <summary className="lt-guide-qr-summary">
            <span className="lt-guide-qr-summary-icon" aria-hidden="true">
              <Icon name="qr-code" size={20} />
            </span>
            <span id="heading-ma-qr" className="lt-guide-qr-summary-text">
              Công cụ lấy mã QR in lên bao bì sản phẩm (dành cho cửa hàng)
            </span>
            <span className="lt-guide-qr-chevron" aria-hidden="true">
              <Icon name="chevron-right" size={18} />
            </span>
          </summary>

          <div className="lt-guide-qr-body">
            <figure className="lt-guide-qr-preview">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrImageSrc}
                alt={`Mã QR dẫn tới ${qrUrl}`}
                width={180}
                height={180}
              />
              <figcaption>Quét xem hướng dẫn pha trà</figcaption>
            </figure>

            <div className="lt-guide-qr-controls">
              <div className="lt-guide-qr-field">
                <label htmlFor="qr-product-select">Chọn loại mã QR muốn in lên vỏ hộp</label>
                <select
                  id="qr-product-select"
                  value={qrTargetSlug}
                  onChange={(e) => setQrTargetSlug(e.target.value)}
                >
                  <option value="all">Mã QR chung cho mọi vỏ hộp (/huong-dan)</option>
                  {teaProducts.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      Mã QR riêng cho hộp: {p.name} (/huong-dan?tra={p.slug})
                    </option>
                  ))}
                </select>
              </div>

              <div className="lt-guide-qr-link-box">
                <code>{qrUrl}</code>
                <CopyButton text={qrUrl} label="Chép link" />
              </div>

              <div className="lt-guide-qr-actions">
                <Button size="sm" iconLeft="download" onClick={() => handleDownloadQr("png")}>
                  Tải ảnh QR sắc nét (PNG 1000px)
                </Button>
                <Button size="sm" variant="secondary" iconLeft="download" onClick={() => handleDownloadQr("svg")}>
                  Tải file Vector in ấn (SVG)
                </Button>
              </div>

              <p className="lt-guide-qr-note">
                Mã QR này trỏ trực tiếp về <strong>{qrUrl}</strong>. Sau khi in lên bao bì, bạn có thể thay đổi video, thông tin pha trà hoặc link mạng xã hội bất kỳ lúc nào mà không cần in lại vỏ hộp.
              </p>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
