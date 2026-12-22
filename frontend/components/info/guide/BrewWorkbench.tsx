"use client";

import { useEffect, useMemo, useState } from "react";
import { Button, Icon } from "@/components/ds";
import { photo, type Product } from "@/lib/products";
import { formatDuration, parseSeconds } from "./guide-data";

const RING_RADIUS = 60;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function BrewWorkbench({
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

  const [selectedSlug, setSelectedSlug] = useState<string>(() => {
    if (initialSlug && products.some((p) => p.slug === initialSlug)) {
      return initialSlug;
    }
    return teaProducts[0]?.slug ?? products[0]?.slug ?? "tra-moc-cau";
  });

  const selectedProduct = useMemo(
    () => products.find((p) => p.slug === selectedSlug) ?? teaProducts[0] ?? products[0],
    [products, teaProducts, selectedSlug]
  );

  const baseSeconds = useMemo(() => parseSeconds(selectedProduct?.brew?.time), [selectedProduct]);
  const [infusionRound, setInfusionRound] = useState<number>(1);
  const targetSeconds = baseSeconds + (infusionRound - 1) * 10;

  const [timeLeft, setTimeLeft] = useState<number>(targetSeconds);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerDone, setTimerDone] = useState<boolean>(false);

  useEffect(() => {
    if (initialSlug && products.some((p) => p.slug === initialSlug)) {
      setSelectedSlug(initialSlug);
    }
  }, [initialSlug, products]);

  useEffect(() => {
    setTimerRunning(false);
    setTimerDone(false);
    setTimeLeft(baseSeconds + (infusionRound - 1) * 10);
  }, [baseSeconds, infusionRound, selectedSlug]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setTimerRunning(false);
          setTimerDone(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const progress = targetSeconds > 0 ? Math.max(0, Math.min(1, timeLeft / targetSeconds)) : 0;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  const handleStartPause = () => {
    if (timerDone || timeLeft === 0) {
      setTimeLeft(targetSeconds);
      setTimerDone(false);
      setTimerRunning(true);
    } else {
      setTimerRunning((r) => !r);
    }
  };

  const handleReset = () => {
    setTimerRunning(false);
    setTimerDone(false);
    setTimeLeft(targetSeconds);
  };

  return (
    <section
      id="cong-thuc-pha"
      className="lt-guide-section lt-guide-brew"
      aria-labelledby="heading-cong-thuc"
    >
      <div className="lt-container">
        <header className="lt-guide-head">
          <p className="lt-guide-kicker">Thông số từng dòng trà</p>
          <h2 id="heading-cong-thuc" className="lt-guide-title">
            Chọn dòng trà <span>bạn đang pha</span>
          </h2>
          <p className="lt-guide-lead">
            Chạm vào tên loại trà trên vỏ hộp để xem đúng nhiệt độ nước và bật đồng hồ canh giờ hãm trà.
          </p>
        </header>

        <div className="lt-guide-tea-strip" role="tablist" aria-label="Chọn dòng trà">
          {teaProducts.map((p) => {
            const selected = p.slug === selectedProduct?.slug;
            return (
              <button
                key={p.slug}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedSlug(p.slug)}
                className={`lt-guide-tea-tab ${selected ? "is-active" : ""}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo(p.ph)} alt="" className="lt-guide-tea-thumb" width={36} height={36} />
                <span>{p.name}</span>
              </button>
            );
          })}
        </div>

        {selectedProduct && (
          <div className="lt-guide-workbench" role="tabpanel" aria-label={selectedProduct.name}>
            <article className="lt-guide-spec-pane">
              <div className="lt-guide-spec-head">
                <div className="lt-guide-spec-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo(selectedProduct.ph)} alt={selectedProduct.name} width={88} height={88} />
                </div>
                <div className="lt-guide-spec-meta">
                  <div className="lt-guide-spec-kind">
                    {selectedProduct.kind} — {selectedProduct.origin}
                  </div>
                  <h3 className="lt-guide-spec-name">{selectedProduct.name}</h3>
                  <p className="lt-guide-spec-note">{selectedProduct.note}</p>
                </div>
              </div>

              {selectedProduct.brew ? (
                <>
                  <dl className="lt-guide-metrics">
                    <div className="lt-guide-metric">
                      <dt>
                        <Icon name="thermometer" size={16} />
                        <span>Nhiệt độ nước</span>
                      </dt>
                      <dd>{selectedProduct.brew.temp}</dd>
                    </div>
                    <div className="lt-guide-metric">
                      <dt>
                        <Icon name="leaf" size={16} />
                        <span>Lượng trà</span>
                      </dt>
                      <dd>{selectedProduct.brew.amount}</dd>
                    </div>
                    <div className="lt-guide-metric">
                      <dt>
                        <Icon name="timer" size={16} />
                        <span>Thời gian hãm</span>
                      </dt>
                      <dd>{selectedProduct.brew.time}</dd>
                    </div>
                    <div className="lt-guide-metric">
                      <dt>
                        <Icon name="repeat" size={16} />
                        <span>Số tuần nước</span>
                      </dt>
                      <dd>{selectedProduct.brew.infusions}</dd>
                    </div>
                  </dl>

                  <div className="lt-guide-tip">
                    <Icon name="info" size={18} />
                    <p>
                      <strong>Mẹo từ nghệ nhân:</strong> {selectedProduct.brew.tip}
                    </p>
                  </div>
                </>
              ) : (
                <p className="lt-guide-spec-desc">{selectedProduct.desc}</p>
              )}

              <div className="lt-guide-spec-actions">
                <Button href={`/san-pham/${selectedProduct.slug}`} size="sm" iconRight="arrow-right">
                  Xem chi tiết sản phẩm
                </Button>
                <Button href="/tra-dam/cach-pha-tra-thai-nguyen" variant="secondary" size="sm" iconLeft="book-open">
                  Bài viết hướng dẫn đầy đủ
                </Button>
              </div>
            </article>

            <div className="lt-guide-timer-pane">
              <p className="lt-guide-timer-label">Đồng hồ canh giờ hãm trà</p>

              <div className="lt-guide-rounds" role="group" aria-label="Chọn tuần nước">
                {[1, 2, 3, 4].map((round) => {
                  const roundSecs = baseSeconds + (round - 1) * 10;
                  const active = infusionRound === round;
                  return (
                    <button
                      key={round}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setInfusionRound(round)}
                      className={`lt-guide-round-btn ${active ? "is-active" : ""}`}
                    >
                      <span>Nước {round}</span>
                      <span className="lt-guide-round-time">{formatDuration(roundSecs)}</span>
                    </button>
                  );
                })}
              </div>

              <div className="lt-guide-ring-wrap" aria-live="polite">
                <svg className="lt-guide-ring-svg" width="148" height="148" viewBox="0 0 140 140" aria-hidden="true">
                  <circle className="lt-guide-ring-track" cx="70" cy="70" r={RING_RADIUS} />
                  <circle
                    className={`lt-guide-ring-progress ${timerDone ? "is-done" : ""}`}
                    cx="70"
                    cy="70"
                    r={RING_RADIUS}
                    strokeDasharray={RING_CIRCUMFERENCE}
                    style={{ strokeDashoffset }}
                  />
                </svg>
                <div className="lt-guide-ring-readout">
                  <span className="lt-guide-ring-value">{formatDuration(timeLeft)}</span>
                  <span className="lt-guide-ring-status">
                    {timerDone
                      ? "Rót trà ngay"
                      : timerRunning
                      ? "Đang hãm trà"
                      : `Chuẩn ${formatDuration(targetSeconds)}`}
                  </span>
                </div>
              </div>

              {timerDone && (
                <p className="lt-guide-timer-done">
                  Đã đủ thời gian. Bạn rót hết nước trà ra chén để trà không bị đắng nhé.
                </p>
              )}

              <div className="lt-guide-timer-actions">
                <button type="button" onClick={handleStartPause} className="lt-guide-timer-start">
                  <Icon name={timerRunning ? "clock" : "play"} size={16} />
                  <span>{timerRunning ? "Tạm dừng" : timerDone ? "Hãm lại" : "Bắt đầu hãm"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Đặt lại đồng hồ"
                  title="Đặt lại đồng hồ"
                  className="lt-guide-timer-reset"
                >
                  <Icon name="rotate-ccw" size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
