"use client";

import Image from "next/image";
import { useState, type CSSProperties, type PointerEvent } from "react";

export function ZymoreLineLogo({
  width = 38,
  height = 28,
  showWordmark = false,
  compact = false,
}: {
  width?: number;
  height?: number;
  showWordmark?: boolean;
  compact?: boolean;
}) {
  const [cycle, setCycle] = useState(0);

  if (showWordmark) {
    return (
      <span
        className="zymore-line-wrap"
        onMouseEnter={() => setCycle((c) => c + 1)}
        onClick={() => setCycle((c) => c + 1)}
      >
        <svg
          key={cycle}
          width={compact ? 118 : 166}
          height={compact ? 24 : 34}
          viewBox="0 0 390 80"
          fill="none"
          aria-hidden="true"
          className={`zymore-line-svg zymore-lockup-svg${compact ? " is-compact" : ""}`}
        >
          <g transform="translate(8, 12) scale(0.162)">
            <path d="M175 6h284l-59 72H117z" className="zm-bar zm-bar-1" pathLength={100} />
            <path d="M117 139h166l-59 71H58z" className="zm-bar zm-bar-2" pathLength={100} />
            <path d="M341 139h59l-59 71h-58z" className="zm-bar zm-bar-3" pathLength={100} />
            <path d="M58 272h284l-59 72H0z" className="zm-bar zm-bar-4" pathLength={100} />
          </g>
          <text
            x="96"
            y="58"
            className="zm-wordmark-stroke"
            pathLength={100}
          >
            ZYMORE
          </text>
        </svg>
      </span>
    );
  }

  return (
    <span
      className="zymore-line-wrap"
      onMouseEnter={() => setCycle((c) => c + 1)}
      onClick={() => setCycle((c) => c + 1)}
    >
      <svg
        key={cycle}
        width={width}
        height={height}
        viewBox="306 365 470 350"
        fill="none"
        aria-hidden="true"
        className="zymore-line-svg"
      >
        <path d="M486 371h284l-59 72H428z" className="zm-bar zm-bar-1" pathLength={100} />
        <path d="M428 504h166l-59 71H369z" className="zm-bar zm-bar-2" pathLength={100} />
        <path d="M652 504h59l-59 71h-58z" className="zm-bar zm-bar-3" pathLength={100} />
        <path d="M369 637h284l-59 72H311z" className="zm-bar zm-bar-4" pathLength={100} />
      </svg>
    </span>
  );
}

export function ZymoreHeroOrbit() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [cycle, setCycle] = useState(0);

  function handleMove(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: Number((-ny * 10).toFixed(2)), y: Number((nx * 14).toFixed(2)) });
  }

  return (
    <div
      className="hero-line-stage"
      onPointerMove={handleMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => setCycle((c) => c + 1)}
      aria-hidden="true"
      style={{ "--hx": `${tilt.x}deg`, "--hy": `${tilt.y}deg` } as CSSProperties}
    >
      <svg
        key={cycle}
        viewBox="0 0 1200 620"
        fill="none"
        className="hero-line-svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse
          cx="600"
          cy="310"
          rx="470"
          ry="180"
          transform="rotate(-9 600 310)"
          stroke="rgba(23, 23, 23, 0.13)"
          strokeWidth="1.2"
          className="hl-arc hl-arc-1"
          pathLength={100}
        />
        <ellipse
          cx="600"
          cy="310"
          rx="360"
          ry="128"
          transform="rotate(14 600 310)"
          stroke="rgba(106, 47, 62, 0.24)"
          strokeWidth="1.3"
          className="hl-arc hl-arc-2"
          pathLength={100}
        />
        <ellipse
          cx="600"
          cy="310"
          rx="540"
          ry="230"
          transform="rotate(-22 600 310)"
          stroke="rgba(141, 159, 137, 0.34)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          className="hl-arc hl-arc-3"
          pathLength={100}
        />
        <path
          d="M110 470 Q 420 120 1090 175"
          stroke="rgba(23, 23, 23, 0.12)"
          strokeWidth="1.2"
          className="hl-arc hl-arc-2"
          pathLength={100}
        />
        <circle cx="260" cy="240" r="5" fill="#6a2f3e" className="hl-dot hl-dot-1" />
        <circle cx="935" cy="195" r="5.5" fill="#8d9f89" className="hl-dot hl-dot-2" />
        <circle cx="885" cy="435" r="4.5" fill="#171717" className="hl-dot hl-dot-3" />
      </svg>
    </div>
  );
}

export function FounderAvatarMotion({ size = 148 }: { size?: number }) {
  const [cycle, setCycle] = useState(0);

  return (
    <button
      type="button"
      className="founder-inline-avatar"
      onMouseEnter={() => setCycle((c) => c + 1)}
      onClick={() => setCycle((c) => c + 1)}
      aria-label="Jay Mehta"
      style={{ width: size, height: size }}
    >
      <svg
        key={cycle}
        viewBox="0 0 160 160"
        fill="none"
        className="founder-inline-ring-svg"
        aria-hidden="true"
      >
        <circle
          cx="80"
          cy="80"
          r="76"
          stroke="rgba(23, 23, 23, 0.25)"
          strokeWidth="1.5"
          className="fa-ring fa-ring-1"
          pathLength={100}
        />
        <circle
          cx="80"
          cy="80"
          r="71"
          stroke="#6a2f3e"
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeLinecap="round"
          className="fa-ring fa-ring-2"
          pathLength={100}
        />
      </svg>
      <span className="founder-inline-photo">
        <Image
          src="/founder-portrait.jpg"
          alt="Jay Mehta"
          width={size}
          height={size}
          className="founder-inline-photo-img"
        />
      </span>
    </button>
  );
}
