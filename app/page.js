"use client";

import { useEffect, useRef, useState } from "react";


const NAMA = "Putri Yunia Yasmin"; 
const UMUR = 21; 
const PESAN =
  "Semoga panjang umur, sehat selalu, dan semua mimpinya satu per satu jadi kenyataan. Terima kasih sudah jadi orang sebaik ini.";

const CONFETTI_COLORS = ["#FF6B9D", "#FFC145", "#4EC5F1", "#9B5DE5", "#00F5A0"];

function Confetti({ active }) {
  const pieces = useRef(
    Array.from({ length: 80 }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 2.5,
      duration: 3 + Math.random() * 3,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      size: 6 + Math.random() * 8,
      rotate: Math.random() * 360,
    }))
  );
  if (!active) return null;
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.current.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            background: p.color,
            width: p.size,
            height: p.size * 0.6,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [blown, setBlown] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef(null);

  const blowCandles = () => {
    if (blown) return;
    setBlown(true);
    const a = audioRef.current;
    if (a) {
      a.volume = 0.7;
      a.play().catch(() => {});
    }
  };

  const toggleMute = () => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = !a.muted;
    setMuted(a.muted);
  };

  return (
    <main className="wrap">
      <audio ref={audioRef} src="/birthday-song.mp3" loop preload="auto" />
      <Confetti active={blown} />

      <p className="eyebrow">
        <i className="fa-solid fa-envelope-open-text" /> Ada pesan spesial buat…
      </p>
      <h1 className="name">{NAMA}</h1>

      {!blown ? (
        <p className="hint">
          <i className="fa-solid fa-wind" /> Ketuk kuenya untuk tiup lilin!
        </p>
      ) : (
        <p className="hint lit">
          <i className="fa-solid fa-champagne-glasses" /> Yeay! Selamat ulang
          tahun yang ke-{UMUR}! 
        </p>
      )}

      <button
        className={`cake ${blown ? "blown" : ""}`}
        onClick={blowCandles}
        aria-label="Tiup lilin"
      >
        <div className="candles">
          {[0, 1, 2].map((i) => (
            <span className="candle" key={i}>
              <span className={`flame ${blown ? "out" : ""}`} />
              {blown && <span className="smoke" />}
            </span>
          ))}
        </div>
        <i className="fa-solid fa-cake-candles cake-icon" />
      </button>

      <section className={`card ${blown ? "show" : ""}`}>
        <i className="fa-solid fa-heart card-heart" />
        <p>{PESAN}</p>
        <div className="icons-row">
          <i className="fa-solid fa-gift" />
          <i className="fa-solid fa-balloon" />
          <i className="fa-solid fa-star" />
          <i className="fa-solid fa-music" />
        </div>
      </section>

      {blown && (
        <button className="mute" onClick={toggleMute} aria-label="Suara">
          <i className={`fa-solid ${muted ? "fa-volume-xmark" : "fa-volume-high"}`} />
        </button>
      )}
    </main>
  );
}
