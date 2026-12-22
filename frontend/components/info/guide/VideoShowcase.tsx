"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ds";
import { SITE } from "@/lib/site";
import { GUIDE_VIDEOS } from "./guide-data";

export default function VideoShowcase() {
  const [activeVideoId, setActiveVideoId] = useState<string>(GUIDE_VIDEOS[0].id);
  const [playingStep, setPlayingStep] = useState<number>(0);

  const activeVideo = useMemo(
    () => GUIDE_VIDEOS.find((v) => v.id === activeVideoId) ?? GUIDE_VIDEOS[0],
    [activeVideoId]
  );

  const currentHighlight = activeVideo.highlights[playingStep] ?? activeVideo.highlights[0];
  const totalSteps = activeVideo.highlights.length;

  const handleSelectVideo = (id: string) => {
    setActiveVideoId(id);
    setPlayingStep(0);
  };

  const handlePrevStep = () => {
    setPlayingStep((p) => (p - 1 + totalSteps) % totalSteps);
  };

  const handleNextStep = () => {
    setPlayingStep((p) => (p + 1) % totalSteps);
  };

  return (
    <section
      id="video-huong-dan"
      className="lt-bg-ink lt-guide-video-band"
      aria-labelledby="heading-video"
    >
      <div className="lt-container lt-guide-video-grid">
        <div className="lt-guide-cinema-frame">
          {activeVideo.embedUrl ? (
            <div className="lt-guide-cinema-media">
              {activeVideo.embedUrl.endsWith(".mp4") ? (
                <video
                  src={activeVideo.embedUrl}
                  poster={activeVideo.poster}
                  controls
                  playsInline
                />
              ) : (
                <iframe
                  src={activeVideo.embedUrl}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          ) : (
            <div className="lt-guide-cinema-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={activeVideo.poster} alt={activeVideo.title} className="lt-guide-cinema-poster" />
              <div className="lt-guide-cinema-scrim" aria-hidden="true" />

              <div className="lt-guide-cinema-meta">
                <span className="lt-guide-cinema-tag">
                  <Icon name="video" size={14} />
                  <span>{activeVideo.step}</span>
                  <span>{activeVideo.duration}</span>
                </span>
              </div>

              <div className="lt-guide-cinema-caption">
                <p className="lt-guide-cinema-step-title">{currentHighlight?.title}</p>
                <p className="lt-guide-cinema-step-detail">{currentHighlight?.detail}</p>

                <div className="lt-guide-cinema-controls">
                  <div className="lt-guide-cinema-dots" role="group" aria-label="Chọn bước minh họa">
                    {activeVideo.highlights.map((h, idx) => (
                      <button
                        key={h.title}
                        type="button"
                        aria-label={`Bước ${idx + 1}: ${h.title}`}
                        aria-pressed={playingStep === idx}
                        onClick={() => setPlayingStep(idx)}
                        className={`lt-guide-cinema-dot ${playingStep === idx ? "is-active" : ""}`}
                      />
                    ))}
                  </div>
                  <div className="lt-guide-cinema-nav">
                    <button type="button" onClick={handlePrevStep} className="lt-guide-cinema-btn" aria-label="Bước trước">
                      <Icon name="chevron-left" size={15} />
                      <span>Trước</span>
                    </button>
                    <button type="button" onClick={handleNextStep} className="lt-guide-cinema-btn is-primary">
                      <Icon name="play" size={12} />
                      <span>
                        Tiếp ({playingStep + 1}/{totalSteps})
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lt-guide-video-panel">
          <p className="lt-guide-kicker is-on-dark">Trải nghiệm trực quan</p>
          <h2 id="heading-video" className="lt-guide-title is-on-dark">
            Video hướng dẫn <span>pha trà và bảo quản</span>
          </h2>
          <p className="lt-guide-video-summary">{activeVideo.summary}</p>

          <div className="lt-guide-video-tabs" role="tablist" aria-label="Chọn chủ đề video">
            {GUIDE_VIDEOS.map((vid) => {
              const active = vid.id === activeVideo.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectVideo(vid.id)}
                  className={`lt-guide-video-tab ${active ? "is-active" : ""}`}
                >
                  <span className="lt-guide-video-tab-top">
                    <span className="lt-guide-video-tab-step">{vid.step}</span>
                    <span className="lt-guide-video-tab-dur">
                      <Icon name="clock" size={13} />
                      {vid.duration}
                    </span>
                  </span>
                  <span className="lt-guide-video-tab-title">{vid.title}</span>
                </button>
              );
            })}
          </div>

          <ol className="lt-guide-step-list">
            {activeVideo.highlights.map((h, idx) => {
              const active = idx === playingStep;
              return (
                <li key={h.title}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlayingStep(idx)}
                    className={`lt-guide-step-item ${active ? "is-active" : ""}`}
                  >
                    <span className="lt-guide-step-title">{h.title}</span>
                    <span className="lt-guide-step-detail">{h.detail}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="lt-guide-video-actions">
            <a
              href={SITE.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="lt-guide-btn-gold"
            >
              <Icon name="facebook" size={16} />
              <span>Xem trên Facebook</span>
              <Icon name="external-link" size={14} />
            </a>
            <a
              href={SITE.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="lt-guide-btn-outline-light"
            >
              <Icon name="tiktok" size={16} />
              <span>Xem trên TikTok</span>
              <Icon name="external-link" size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
