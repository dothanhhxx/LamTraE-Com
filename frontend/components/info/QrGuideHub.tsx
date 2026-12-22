"use client";

import Link from "next/link";
import { Button, Icon } from "@/components/ds";
import { TeaSprig } from "@/components/shell/PhotoBand";
import type { Product } from "@/lib/products";
import { SITE, telLink, zaloLink } from "@/lib/site";
import BrandFilmSection from "./guide/BrandFilmSection";
import { CARE_PILLARS, GUIDE_NAV_LINKS } from "./guide/guide-data";

export { GUIDE_VIDEOS, type GuideVideo } from "./guide/guide-data";

export default function QrGuideHub({
  products: _products,
  initialSlug: _initialSlug,
}: {
  products?: Product[];
  initialSlug?: string;
} = {}) {
  const channels = [
    {
      href: SITE.facebook,
      external: true,
      icon: "facebook",
      title: "Fanpage Facebook Lam Trà",
      desc: "Xem video mới, ưu đãi và nhắn tin trực tiếp",
      arrow: "external-link",
      accent: false,
    },
    {
      href: zaloLink(),
      external: true,
      icon: "zalo",
      title: `Nhắn Zalo tư vấn ${SITE.phone}`,
      desc: "Hỏi cách pha, đặt thêm trà, đổi trả trong 7 ngày",
      arrow: "chevron-right",
      accent: false,
    },
    {
      href: SITE.tiktok,
      external: true,
      icon: "tiktok",
      title: "Kênh TikTok Lam Trà",
      desc: "Clip ngắn hướng dẫn pha trà và chuyện đồi chè",
      arrow: "external-link",
      accent: true,
    },
    {
      href: "/san-pham",
      external: false,
      icon: "store",
      title: "Cửa hàng Lam Trà Online",
      desc: "Xem bảng giá Móc Câu, Nõn Tôm, Trà Đinh và quà biếu",
      arrow: "arrow-right",
      accent: true,
    },
  ];

  return (
    <div className="lt-guide-page">
      {/* 1. Hero toàn màn hình đồng bộ với Trang chủ */}
      <section className="lt-guide-hero" aria-labelledby="heading-huong-dan">
        <div className="lt-container lt-guide-hero-inner">
          <div className="lt-guide-hero-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/lam-tra-emblem.svg"
              alt="Biểu tượng Lam Trà"
              width={38}
              height={38}
              className="lt-guide-hero-emblem"
            />
            <span className="lt-guide-hero-origin">Tân Cương, Thái Nguyên</span>
          </div>

          <h1 id="heading-huong-dan" className="lt-guide-hero-title">
            Kết nối cùng Lam Trà
            <span>trọn vị Tân Cương</span>
          </h1>

          <p className="lt-guide-hero-lead">
            Khám phá câu chuyện văn hoá vùng đất chè Tân Cương, Thái Nguyên và kết nối nhanh Fanpage Facebook, kênh TikTok, Zalo tư vấn của Lam Trà.
          </p>

          <div className="lt-guide-hero-actions">
            <a href="#video-lam-tra" className="lt-hero-cta-btn">
              <Icon name="play" size={16} />
              <span>Câu chuyện văn hoá vùng chè</span>
            </a>
            <a href="#ket-noi-nhanh" className="lt-guide-hero-sec">
              <Icon name="arrow-right" size={16} />
              <span>Kết nối kênh chính thức</span>
            </a>
          </div>

          <nav className="lt-guide-hero-nav" aria-label="Điều hướng nhanh trong trang">
            {GUIDE_NAV_LINKS.map((item) =>
              item.href.startsWith("/") ? (
                <Link key={item.href} href={item.href} className="lt-guide-hero-jump">
                  <Icon name={item.icon} size={15} />
                  <span>{item.label}</span>
                </Link>
              ) : (
                <a key={item.href} href={item.href} className="lt-guide-hero-jump">
                  <Icon name={item.icon} size={15} />
                  <span>{item.label}</span>
                </a>
              )
            )}
          </nav>
        </div>
      </section>

      {/* 2. Phim giới thiệu Lam Trà (Full HD 1080p) */}
      <BrandFilmSection />

      {/* 3. Kết nối kênh chính thức */}
      <section
        id="ket-noi-nhanh"
        className="lt-guide-section lt-guide-channels"
        aria-labelledby="heading-ket-noi"
      >
        <div className="lt-container lt-guide-channels-grid">
          <div className="lt-guide-channels-intro">
            <p className="lt-guide-kicker">Kênh chính thức</p>
            <h2 id="heading-ket-noi" className="lt-guide-channels-title">
              Kết nối cùng
              <span>Lam Trà mỗi ngày</span>
            </h2>
            <p className="lt-guide-channels-note">
              Hỗ trợ khách hàng từ {SITE.hours}. Theo dõi Lam Trà để cập nhật video pha trà, chuyện đồi chè và ưu đãi mới nhất.
            </p>
            <figure className="lt-guide-torn-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/journey/binh-minh.webp"
                alt="Bình minh trên đồi chè Tân Cương cùng chén trà nóng"
                width={526}
                height={262}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div className="lt-guide-channel-list">
            {channels.map((ch) => {
              const content = (
                <>
                  <span className="lt-guide-channel-icon" aria-hidden="true">
                    <Icon name={ch.icon} size={20} />
                  </span>
                  <span className="lt-guide-channel-copy">
                    <strong>{ch.title}</strong>
                    <span>{ch.desc}</span>
                  </span>
                  <span className="lt-guide-channel-arrow" aria-hidden="true">
                    <Icon name={ch.arrow} size={18} />
                  </span>
                </>
              );

              const className = `lt-guide-channel-item ${ch.accent ? "is-accent" : ""}`;

              return ch.external ? (
                <a
                  key={ch.title}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={className}
                >
                  {content}
                </a>
              ) : (
                <Link key={ch.title} href={ch.href} className={className}>
                  {content}
                </Link>
              );
            })}

            <div className="lt-guide-channel-actions">
              <Button href="/tra-cuu-don" variant="secondary" iconLeft="receipt">
                Kiểm tra đơn hàng
              </Button>
              <Button href={telLink()} variant="ghost" iconLeft="phone">
                Gọi Hotline {SITE.phone}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Cam kết bảo quản & đổi trả */}
      <TeaSprig side="right" />
      <section
        id="an-tam-thuong-tra"
        className="lt-bg-veil lt-guide-care"
        aria-labelledby="heading-thong-tin-nhanh"
      >
        <div className="lt-container lt-guide-care-grid">
          <div className="lt-guide-head">
            <p className="lt-guide-kicker">An tâm thưởng thức</p>
            <h2 id="heading-thong-tin-nhanh" className="lt-guide-title">
              An tâm <span>thưởng trà</span>
            </h2>
          </div>

          <ul className="lt-guide-care-list">
            {CARE_PILLARS.map((card) => (
              <li key={card.title} className="lt-guide-care-item">
                <Icon name={card.icon} size={26} />
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
