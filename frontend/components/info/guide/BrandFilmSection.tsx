"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/ds";
import { SITE } from "@/lib/site";

const DRIVE_WATCH_URL =
  "https://drive.google.com/file/d/1eEs6b1E6NTM0gRlXwNJWxqOfpmVJ7KGA/view";

export default function BrandFilmSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const handlePlay = async () => {
    const el = videoRef.current;
    if (!el) return;
    setStarted(true);
    try {
      await el.play();
    } catch {
      // Trình duyệt có thể yêu cầu bấm nút play trên thanh điều khiển gốc
    }
  };

  const handleFullscreen = async () => {
    const el = videoRef.current;
    if (!el) return;
    if (!started) {
      setStarted(true);
      try {
        await el.play();
      } catch {
        // Tiếp tục mở toàn màn hình để người xem tự bấm phát
      }
    }
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else {
        const webkitEl = el as HTMLVideoElement & {
          webkitEnterFullscreen?: () => void;
        };
        webkitEl.webkitEnterFullscreen?.();
      }
    } catch {
      // Thiết bị không hỗ trợ Fullscreen API
    }
  };

  return (
    <section
      id="video-lam-tra"
      className="lt-guide-section lt-guide-film-section"
      aria-labelledby="heading-film"
    >
      <div className="lt-container">
        <div className="lt-guide-film-wrap">
          <header className="lt-guide-film-head">
            <div className="lt-guide-film-titlerow">
              <h2 id="heading-film" className="lt-guide-film-title">
                Câu chuyện văn hoá vùng đất chè
              </h2>
              <span className="lt-guide-film-rule" aria-hidden="true" />
              <span className="lt-guide-film-origin">Tân Cương, Thái Nguyên</span>
            </div>
            <p className="lt-guide-film-lead">
              Thước phim ghi lại hành trình từ nương chè sương sớm đến chén trà trọn vị — phát trực tiếp chất lượng Full HD 1080p.
            </p>
          </header>

          <div className="lt-guide-film-theater">
            <div className="lt-guide-film-frame">
              {loadError ? (
                <div className="lt-guide-film-error" role="alert">
                  <Icon name="video" size={28} />
                  <p>
                    Chưa tải được bản phát trực tiếp trên trình duyệt này. Bạn có thể mở bản gốc 4K trên Google Drive hoặc xem trên TikTok.
                  </p>
                  <div className="lt-guide-film-error-actions">
                    <a
                      href={DRIVE_WATCH_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lt-guide-btn-gold"
                    >
                      <Icon name="external-link" size={15} />
                      <span>Mở bản gốc trên Google Drive</span>
                    </a>
                    <a
                      href={SITE.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lt-guide-btn-outline-light"
                    >
                      <Icon name="tiktok" size={15} />
                      <span>Xem trên TikTok</span>
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    className="lt-guide-film-video"
                    src="/assets/videos/lam-tra-film.mp4"
                    poster="/assets/videos/lam-tra-film-poster.webp"
                    controls={started}
                    playsInline
                    preload="metadata"
                    aria-label="Câu chuyện văn hoá vùng đất chè Tân Cương, Thái Nguyên — chất lượng Full HD 1080p"
                    onPlay={() => setStarted(true)}
                    onEnded={() => setStarted(false)}
                    onError={() => setLoadError(true)}
                  />
                  {!started && (
                    <button
                      type="button"
                      className="lt-guide-film-cover"
                      onClick={handlePlay}
                      aria-label="Phát video câu chuyện văn hoá vùng đất chè Tân Cương, Thái Nguyên"
                    >
                      <span className="lt-guide-film-play" aria-hidden="true">
                        <Icon name="play" size={28} />
                      </span>
                    </button>
                  )}
                </>
              )}
            </div>

            <div className="lt-guide-film-bar">
              <div className="lt-guide-film-meta">
                <span className="lt-guide-film-quality">Full HD 1080p</span>
                <span className="lt-guide-film-sep" aria-hidden="true" />
                <span className="lt-guide-film-duration">2 phút 41 giây</span>
              </div>

              <div className="lt-guide-film-actions">
                {!loadError && (
                  <button
                    type="button"
                    className="lt-guide-btn-gold lt-guide-film-fs-btn"
                    onClick={handleFullscreen}
                  >
                    <Icon name="play" size={14} />
                    <span>Phát toàn màn hình</span>
                  </button>
                )}
                <div className="lt-guide-film-socials">
                  <a
                    href={SITE.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lt-guide-btn-outline-light"
                  >
                    <Icon name="tiktok" size={15} />
                    <span>TikTok</span>
                  </a>
                  <a
                    href={SITE.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lt-guide-btn-outline-light"
                  >
                    <Icon name="facebook" size={15} />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
