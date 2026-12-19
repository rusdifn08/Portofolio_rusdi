import React, { useEffect, useRef, useState, memo } from "react";
import { useReducedMotion } from "framer-motion";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";

const ORBIT_STACK = [
  { name: "React", icon: "/reactjs.svg", category: "Fullstack Web" },
  { name: "Rust", icon: "/tech/rust.svg", category: "Systems & Desktop" },
  { name: "Tauri", icon: "/tech/tauri.svg", category: "Native Desktop" },
  { name: "Flutter", icon: "/tech/flutter.svg", category: "Cross-Platform Mobile" },
  { name: "Python", icon: "/tech/python.svg", category: "AI & Automation" },
  {
    name: "AI Computer Vision",
    icon: "/tech/ai-vision.svg",
    category: "Edge CV & Detection",
  },
  { name: "MQTT IoT", icon: "/tech/mqtt.svg", category: "Industrial Telemetry" },
  {
    name: "TypeScript",
    icon: "/tech/typescript.svg",
    category: "Type-Safe Fullstack",
  },
  { name: "Three.js", icon: "/tech/threejs.svg", category: "3D WebGL Spatial" },
  {
    name: "PostgreSQL",
    icon: "/tech/postgresql.svg",
    category: "Production Database",
  },
];

const TILT_DEG = -18;
const TILT_RAD = (TILT_DEG * Math.PI) / 180;
const COS_T = Math.cos(TILT_RAD);
const SIN_T = Math.sin(TILT_RAD);
const ORBIT_SPEED_RAD_PER_SEC = 0.48;

const OrbitalPortrait = () => {
  const prefersReduced = useReducedMotion();
  const { isLight } = useTheme();
  const stageRef = useRef(null);
  const badgeRefs = useRef([]);
  const angleRef = useRef(0.35);
  const lastTimeRef = useRef(0);
  const pausedRef = useRef(false);
  const slowOrbitRef = useRef(false);

  const [hoveredTech, setHoveredTech] = useState(null);
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);
  const [photoTilt, setPhotoTilt] = useState({ x: 0, y: 0 });
  const [dims, setDims] = useState({ width: 440, height: 460 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;

    const updateDims = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(280, Math.round(rect.width || 440));
      const h = Math.max(360, Math.round(rect.height || 460));
      setDims((prev) =>
        prev.width === w && prev.height === h ? prev : { width: w, height: h }
      );
    };

    updateDims();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateDims);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  const cx = dims.width / 2;
  const cy = dims.height * 0.59;
  // Keep orbit radius strictly inside container so mobile 360px never overflows
  const rx = Math.min(dims.width * 0.41, 180);
  const ry = rx * 0.30;
  const badgeHalf = dims.width < 380 ? 19 : 23;

  useEffect(() => {
    const count = ORBIT_STACK.length;

    const applyPositions = (baseAngle) => {
      for (let i = 0; i < count; i += 1) {
        const node = badgeRefs.current[i];
        if (!node) continue;
        const theta = (i / count) * Math.PI * 2 + baseAngle;
        const ex = Math.cos(theta) * rx;
        const ey = Math.sin(theta) * ry;
        const px = cx + ex * COS_T - ey * SIN_T;
        const py = cy + ex * SIN_T + ey * COS_T;
        const depth = Math.sin(theta); // -1 (back) to +1 (front)
        const depthNorm = (depth + 1) / 2;
        const scale = 0.72 + depthNorm * 0.36;
        const opacity = 0.52 + depthNorm * 0.48;

        node.style.zIndex = depth >= 0 ? "35" : "15";
        node.style.opacity = opacity.toFixed(3);
        node.style.transform = `translate3d(${(px - badgeHalf).toFixed(1)}px, ${(
          py - badgeHalf
        ).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    };

    applyPositions(angleRef.current);

    if (prefersReduced) return undefined;

    let rafId = 0;
    lastTimeRef.current = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.06);
      lastTimeRef.current = now;

      if (!pausedRef.current) {
        const speed = slowOrbitRef.current
          ? ORBIT_SPEED_RAD_PER_SEC * 0.38
          : ORBIT_SPEED_RAD_PER_SEC;
        angleRef.current += speed * dt;
      }
      applyPositions(angleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [cx, cy, rx, ry, badgeHalf, prefersReduced]);

  const handleEnter = (tech) => {
    pausedRef.current = true;
    setHoveredTech(tech);
  };

  const handleLeave = () => {
    pausedRef.current = false;
    setHoveredTech(null);
  };

  const handlePhotoEnter = () => {
    setIsPhotoHovered(true);
    slowOrbitRef.current = true;
  };

  const handlePhotoMove = (e) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPhotoTilt({ x: nx * 7, y: ny * 5 });
  };

  const handlePhotoLeave = () => {
    setIsPhotoHovered(false);
    slowOrbitRef.current = false;
    setPhotoTilt({ x: 0, y: 0 });
  };

  // Exact upper/back & lower/front halves of tilted ellipse
  const backArcPath = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`;
  const frontArcPath = `M ${cx + rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy}`;

  return (
    <div className="flex flex-col items-center justify-center w-full py-2">
      <div
        className="relative w-full max-w-[460px] mx-auto flex flex-col items-center select-none"
        data-aos="fade-up"
        data-aos-duration="900"
      >
        {/* 3-Layer Editorial Orbital Portrait Stage (No enclosing circular crop) */}
        <div
          ref={stageRef}
          className="relative w-full h-[350px] sm:h-[420px] lg:h-[460px] flex items-end justify-center overflow-hidden sm:overflow-visible"
        >
          {/* Layer 0: Architectural outlined display name watermark */}
          <svg
            viewBox="0 0 460 470"
            className="pointer-events-none absolute inset-0 w-full h-full z-0 transition-transform duration-500 ease-out"
            style={{
              transform: prefersReduced
                ? "none"
                : `translate3d(${(-photoTilt.x * 1.4).toFixed(1)}px, ${(-photoTilt.y * 1.1).toFixed(1)}px, 0)`,
            }}
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
          >
            <text
              x="230"
              y="228"
              textAnchor="middle"
              fill="none"
              stroke={isLight ? "#0F172A" : "#F4F4F6"}
              strokeOpacity={
                isLight
                  ? isPhotoHovered
                    ? "0.24"
                    : "0.12"
                  : isPhotoHovered
                  ? "0.22"
                  : "0.10"
              }
              strokeWidth="1.2"
              fontSize="74"
              fontFamily="'Bricolage Grotesque', sans-serif"
              fontWeight="700"
              letterSpacing="4"
              style={{ transition: "stroke-opacity 350ms ease" }}
            >
              RUSDI
            </text>
            <text
              x="230"
              y="286"
              textAnchor="middle"
              fill="none"
              stroke={isLight ? "#B45309" : "#F59E0B"}
              strokeOpacity={
                isLight
                  ? isPhotoHovered
                    ? "0.36"
                    : "0.18"
                  : isPhotoHovered
                  ? "0.32"
                  : "0.14"
              }
              strokeWidth="1.1"
              fontSize="42"
              fontFamily="'Bricolage Grotesque', sans-serif"
              fontWeight="700"
              letterSpacing="3"
              style={{ transition: "stroke-opacity 350ms ease" }}
            >
              NURYUDA
            </text>
          </svg>

          {/* Layer 1: Back elliptical orbital track (behind torso) */}
          <svg
            width={dims.width}
            height={dims.height}
            viewBox={`0 0 ${dims.width} ${dims.height}`}
            className="pointer-events-none absolute inset-0 z-10"
            aria-hidden="true"
          >
            <g transform={`rotate(${TILT_DEG} ${cx} ${cy})`}>
              <path
                d={backArcPath}
                fill="none"
                stroke="#F59E0B"
                strokeOpacity={isPhotoHovered ? "0.56" : "0.34"}
                strokeWidth="1.6"
                strokeDasharray="6 5"
                style={{ transition: "stroke-opacity 350ms ease" }}
              />
            </g>
          </svg>

          {/* Layer 2: Transparent cutout portrait (middle plane, shadow-free with editorial hover) */}
          <img
            src={profile.photo}
            alt="Rusdi Fadli Nuryuda — Fullstack Multiplatform, AI Computer Vision & IoT Engineer"
            itemProp="image"
            loading="eager"
            onMouseEnter={handlePhotoEnter}
            onMouseMove={handlePhotoMove}
            onMouseLeave={handlePhotoLeave}
            className="relative z-20 h-[310px] sm:h-[385px] lg:h-[425px] w-auto object-contain cursor-pointer select-none origin-bottom transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
            style={{
              maskImage:
                "linear-gradient(to bottom, #000000 78%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000000 78%, transparent 100%)",
              transform:
                isPhotoHovered && !prefersReduced
                  ? `translate3d(${photoTilt.x.toFixed(1)}px, ${(
                      photoTilt.y - 6
                    ).toFixed(1)}px, 0) scale(1.035)`
                  : "translate3d(0, 0, 0) scale(1)",
              filter: isPhotoHovered
                ? "brightness(1.04) contrast(1.03)"
                : "none",
            }}
          />

          {/* Layer 3: Front elliptical orbital track (passes across chest) */}
          <svg
            width={dims.width}
            height={dims.height}
            viewBox={`0 0 ${dims.width} ${dims.height}`}
            className="pointer-events-none absolute inset-0 z-30"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="orbitalFrontStroke"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#10B981" stopOpacity="0.88" />
                <stop offset="50%" stopColor="#F59E0B" stopOpacity="1" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.88" />
              </linearGradient>
            </defs>
            <g transform={`rotate(${TILT_DEG} ${cx} ${cy})`}>
              <path
                d={frontArcPath}
                fill="none"
                stroke="url(#orbitalFrontStroke)"
                strokeWidth={isPhotoHovered ? "2.7" : "2.2"}
                strokeLinecap="round"
                style={{
                  transition: "stroke-opacity 350ms ease, stroke-width 350ms ease",
                }}
              />
            </g>
          </svg>

          {/* Orbiting Tech Stack Medallions (dynamically layered z-15 back / z-35 front) */}
          {ORBIT_STACK.map((tech, idx) => (
            <button
              key={tech.name}
              type="button"
              ref={(el) => {
                badgeRefs.current[idx] = el;
              }}
              onMouseEnter={() => handleEnter(tech)}
              onMouseLeave={handleLeave}
              onFocus={() => handleEnter(tech)}
              onBlur={handleLeave}
              aria-label={`${tech.name} — ${tech.category}`}
              title={`${tech.name} · ${tech.category}`}
              className="preserve-dark absolute top-0 left-0 w-10 h-10 sm:w-[46px] sm:h-[46px] rounded-full bg-[#11131B] border border-white/25 hover:border-[#F59E0B] focus:outline-none focus:border-[#F59E0B] shadow-[0_8px_20px_rgba(0,0,0,0.68)] flex items-center justify-center p-2 cursor-pointer transition-colors will-change-transform"
              style={{ zIndex: 15, opacity: 0.7 }}
            >
              <img
                src={tech.icon}
                alt={tech.name}
                width="28"
                height="28"
                className="w-full h-full object-contain pointer-events-none"
                draggable={false}
              />
            </button>
          ))}
        </div>

        {/* Interactive Caption Line */}
        <div className="mt-3 min-h-[24px] text-xs font-mono text-[#B4B9C7] text-center px-2 leading-relaxed">
          <span className="inline-block w-2 h-2 rounded-full bg-[#10B981] mr-2 align-middle" />
          {hoveredTech ? (
            <span className="align-middle">
              <strong className="text-[#F4F4F6] font-semibold">
                {hoveredTech.name}
              </strong>{" "}
              <span className="text-[#F59E0B]">·</span> {hoveredTech.category}
            </span>
          ) : isPhotoHovered ? (
            <span className="align-middle">
              <strong className="text-[#F4F4F6] font-semibold">
                Rusdi Fadli Nuryuda
              </strong>{" "}
              <span className="text-[#F59E0B]">·</span> Fullstack Multiplatform ·
              AI CV · IoT
            </span>
          ) : (
            <span className="align-middle">
              {profile.studio} · {profile.location} · 10 Core Technologies
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default memo(OrbitalPortrait);
