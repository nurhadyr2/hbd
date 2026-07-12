"use client";

import { useEffect, useRef, useState } from "react";


const NAMA = "Putri Yunia Yasmin";
const UMUR = 21;
const PESAN =
  "Di usia yang baru ini, semoga langkahmu selalu dituntun ke arah yang baik. Semoga setiap lembar skripsi yang kamu tulis menemukan jalannya, dan saat sidang nanti, semoga kata-katamu mengalir setenang doa yang selama ini kamu langitkan. Panjang umur, sehat selalu, dan biarkan mimpi-mimpimu mekar satu per satu, pelan tapi pasti. Terima kasih sudah menjadi orang sebaik ini put.";

const YT_VIDEO_ID = "C7xYjdvxeas";

const CONFETTI_COLORS = ["#d8a7b1", "#e3cba8", "#a9c5b8", "#b8aed2", "#f0ddc9"];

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
  const [opened, setOpened] = useState(false);
  const [blown, setBlown] = useState(false);
  const [muted, setMuted] = useState(false);
  const playerRef = useRef(null);
  const wantPlayRef = useRef(false);

  useEffect(() => {
    const createPlayer = () => {
      playerRef.current = new window.YT.Player("yt-audio", {
        videoId: YT_VIDEO_ID,
        playerVars: {
          playsinline: 1,
          controls: 0,
          loop: 1,
          playlist: YT_VIDEO_ID,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(60);
            if (wantPlayRef.current) e.target.playVideo();
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = createPlayer;
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(s);
    }
  }, []);

  const playMusic = () => {
    wantPlayRef.current = true;
    const p = playerRef.current;
    if (p && typeof p.playVideo === "function") {
      p.setVolume(60);
      p.playVideo();
    }
  };

  const openEnvelope = () => {
    if (opened) return;
    setOpened(true);
    playMusic();
  };

  const blowCandles = () => {
    if (blown) return;
    setBlown(true);
    playMusic();
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p || typeof p.mute !== "function") return;
    if (p.isMuted()) {
      p.unMute();
      setMuted(false);
    } else {
      p.mute();
      setMuted(true);
    }
  };

  return (
    <main className="wrap">
      <div id="yt-audio" className="yt-audio" aria-hidden="true" />

      <div className={`intro ${opened ? "opened" : ""}`}>
        <button className="envelope" onClick={openEnvelope} aria-label="Buka undangan">
          <i className="fa-solid fa-envelope envelope-icon" />
          <span className="seal">
            <i className="fa-solid fa-lock" />
          </span>
        </button>
        <p className="intro-text"> This is a little gift from me Putri.
        </p>
      </div>

      <Confetti active={blown} />

      <h1 className="name">{NAMA}</h1>

      {!blown ? (
        <p className="hint">
   Its something not special for you from me.
        </p>
      ) : (
        <p className="hint lit">
          <i className="fa-solid fa-gift" /> Selamat ulang
          tahun!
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
        <i className="card-icon" />
        <p>{PESAN}</p>
        <div className="icons-row">
          <i className="fa-solid fa-gift" />
          <i className="fa-solid fa-star" />
          <i className="fa-solid fa-music" />
          <i className="fa-solid fa-cake-candles" />
        </div>
      </section>

      {opened && (
        <button className="mute" onClick={toggleMute} aria-label="Suara">
          <i className={`fa-solid ${muted ? "fa-volume-xmark" : "fa-volume-high"}`} />
        </button>
      )}
    </main>
  );
}
