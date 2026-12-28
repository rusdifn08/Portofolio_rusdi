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

const MARQUEE_PRIMARY = ["RUSDI FADLI NURYUDA", "RUSDI FADLI NURYUDA"];
const MARQUEE_SECONDARY = [
  "RUSDI FADLI NURYUDA",
  "FULLSTACK MULTIPLATFORM",
  "AI COMPUTER VISION",
  "INDUSTRIAL IOT",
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
  const primaryTrackRef = useRef(null);
  const secondaryTrackRef = useRef(null);
  const primaryOffsetRef = useRef(0);
  const secondaryOffsetRef = useRef(0);
  const speedMultRef = useRef(1);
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

      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const targetMult = pausedRef.current ? 0.25 : slowOrbitRef.current ? 0.38 : 1;
      speedMultRef.current += (targetMult - speedMultRef.current) * Math.min(1, dt * 4.5);

      if (!pausedRef.current) {
        angleRef.current += ORBIT_SPEED_RAD_PER_SEC * speedMultRef.current * dt;
      }
      applyPositions(angleRef.current);

      const pNode = primaryTrackRef.current;
      if (pNode) {
        const half = pNode.scrollWidth / 2;
        if (half > 0) {
          primaryOffsetRef.current -= 46 * speedMultRef.current * dt;
          if (primaryOffsetRef.current <= -half) primaryOffsetRef.current += half;
          pNode.style.transform = `translate3d(${primaryOffsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }

      const sNode = secondaryTrackRef.current;
      if (sNode) {
        const half = sNode.scrollWidth / 2;
        if (half > 0) {
          if (secondaryOffsetRef.current === 0) secondaryOffsetRef.current = -half;
          secondaryOffsetRef.current += 34 * speedMultRef.current * dt;
          if (secondaryOffsetRef.current >= 0) secondaryOffsetRef.current -= half;
          sNode.style.transform = `translate3d(${secondaryOffsetRef.current.toFixed(2)}px, 0, 0)`;
        }
      }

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
          {/* Layer 0: Dual-track edge-feathered editorial running text behind portrait */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[14%] bottom-[16%] z-0 overflow-hidden flex flex-col justify-center gap-2 sm:gap-3.5 transition-transform duration-500 ease-out"
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, #000000 14%, #000000 86%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, #000000 14%, #000000 86%, transparent 100%)",
              transform: prefersReduced
                ? "none"
                : `translate3d(${(-photoTilt.x * 1.4).toFixed(1)}px, ${(-photoTilt.y * 1.1).toFixed(1)}px, 0)`,
            }}
            aria-hidden="true"
          >
            {/* Track 1: Primary display name running left */}
            <div
              ref={primaryTrackRef}
              className="flex w-max items-center will-change-transform"
            >
              {[0, 1].map((dup) => (
                <div key={`p-${dup}`} className="flex items-center shrink-0">
                  {MARQUEE_PRIMARY.map((text, i) => (
                    <span
                      key={`p-${dup}-${i}`}
                      className="inline-flex items-center whitespace-nowrap"
                    >
                      <span
                        className="font-display font-bold uppercase tracking-[0.06em] whitespace-nowrap text-[40px] sm:text-[52px] lg:text-[58px] leading-none"
                        style={{
                          color: "transparent",
                          WebkitTextStroke: `1.25px ${
                            isLight
                              ? isPhotoHovered
                                ? "rgba(15, 23, 42, 0.34)"
                                : "rgba(15, 23, 42, 0.16)"
                              : isPhotoHovered
                              ? "rgba(244, 244, 246, 0.42)"
                              : "rgba(244, 244, 246, 0.18)"
                          }`,
                          transition:
                            "-webkit-text-stroke-color 350ms ease, opacity 350ms ease",
                        }}
                      >
                        {text}
                      </span>
                      <span
                        className={`mx-5 sm:mx-7 inline-block w-1.5 h-1.5 rotate-45 bg-[#F59E0B] transition-opacity duration-300 ${
                          isPhotoHovered ? "opacity-75" : "opacity-35"
                        }`}
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* Track 2: Counter-flowing editorial secondary track running right */}
            <div
              ref={secondaryTrackRef}
              className="flex w-max items-center will-change-transform"
            >
              {[0, 1].map((dup) => (
                <div key={`s-${dup}`} className="flex items-center shrink-0">
                  {MARQUEE_SECONDARY.map((text, i) => (
                    <span
                      key={`s-${dup}-${i}`}
                      className="inline-flex items-center whitespace-nowrap"
                    >
                      <span
                        className="font-display font-bold uppercase tracking-[0.12em] whitespace-nowrap text-[20px] sm:text-[26px] lg:text-[28px] leading-none"
                        style={{
                          color: "transparent",
                          WebkitTextStroke: `1px ${
                            isLight
                              ? isPhotoHovered
                                ? "rgba(180, 83, 9, 0.44)"
                                : "rgba(180, 83, 9, 0.22)"
                              : isPhotoHovered
                              ? "rgba(245, 158, 11, 0.50)"
                              : "rgba(245, 158, 11, 0.22)"
                          }`,
                          transition: "-webkit-text-stroke-color 350ms ease",
                        }}
                      >
                        {text}
                      </span>
                      <span
                        className={`mx-4 sm:mx-6 inline-block w-5 h-[1px] bg-[#10B981] align-middle transition-opacity duration-300 ${
                          isPhotoHovered ? "opacity-70" : "opacity-30"
                        }`}
                      />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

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
