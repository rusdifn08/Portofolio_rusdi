import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Smartphone,
  Maximize2,
  Minimize2,
  Wifi,
  BatteryCharging,
  Signal,
  Sparkles,
} from "lucide-react";

const PhoneShell = ({
  children,
  statusBarDark = false,
  homeIndicatorDark = false,
  scaleClass = "",
  interactive = true,
  phoneBg = "#FFFFFF",
}) => (
  <div
    className={`relative w-[372px] h-[758px] rounded-[46px] p-[11px] bg-gradient-to-b from-[#2A2E39] via-[#171A23] to-[#11131B] shadow-[0_32px_90px_rgba(0,0,0,0.65)] border border-white/15 shrink-0 select-none ${scaleClass}`}
  >
    {/* Hardware Side Buttons */}
    <div className="pointer-events-none absolute -left-[3px] top-28 w-[3px] h-9 rounded-l bg-[#3B404E]" />
    <div className="pointer-events-none absolute -left-[3px] top-44 w-[3px] h-14 rounded-l bg-[#3B404E]" />
    <div className="pointer-events-none absolute -left-[3px] top-60 w-[3px] h-14 rounded-l bg-[#3B404E]" />
    <div className="pointer-events-none absolute -right-[3px] top-36 w-[3px] h-20 rounded-r bg-[#3B404E]" />

    {/* Inner Display Viewport */}
    <div
      className="relative w-full h-full rounded-[36px] overflow-hidden flex flex-col"
      style={{ backgroundColor: phoneBg }}
    >
      {/* Top Status Bar + Dynamic Island */}
      <div
        className={`relative z-30 flex items-center justify-between px-6 pt-2.5 pb-1.5 text-[11px] font-semibold shrink-0 ${
          statusBarDark ? "text-[#1E293B]" : "text-white"
        }`}
      >
        <span className="font-mono tracking-tight">09:41</span>
        <div
          className="absolute left-1/2 -translate-x-1/2 top-2 w-[96px] h-[24px] rounded-full bg-[#090A0F] flex items-center justify-end pr-2.5 border border-white/10"
          aria-hidden="true"
        >
          <span className="w-2 h-2 rounded-full bg-[#1C2333] ring-1 ring-white/15" />
        </div>
        <div className="flex items-center gap-1.5">
          <Signal className="w-3.5 h-3.5" />
          <Wifi className="w-3.5 h-3.5" />
          <BatteryCharging className="w-4 h-4" />
        </div>
      </div>

      {/* App Content Slot */}
      <div
        className={`relative flex-1 min-h-0 flex flex-col ${
          interactive ? "" : "pointer-events-none"
        }`}
      >
        {children}
      </div>

      {/* Bottom Gesture Pill */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-1.5 z-40 flex justify-center"
        aria-hidden="true"
      >
        <div
          className={`w-28 h-1 rounded-full ${
            homeIndicatorDark ? "bg-black/25" : "bg-white/35"
          }`}
        />
      </div>
    </div>
  </div>
);

/**
 * Interactive Mobile App Demo Studio wrapper for Flutter mobile portfolio projects.
 * Supports normal interactive studio mode and `?capture=1` headless capture showcase mode.
 */
const MobileDemoStudio = ({
  title,
  subtitle,
  badgeText,
  projectSlug,
  tabs = [],
  activeTab,
  onTabChange,
  statusBarDark = true,
  homeIndicatorDark = true,
  phoneBg = "#F9F6F0",
  captureBackdrop = "radial-gradient(circle at 28% 20%, rgba(245,158,11,0.16), transparent 55%), radial-gradient(circle at 80% 80%, rgba(16,185,129,0.12), transparent 50%), #0B0D13",
  captureHighlights = [],
  renderScreen,
  inspectorContent,
}) => {
  const [fullScreenMobile, setFullScreenMobile] = useState(false);

  const searchParams =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : null;
  const isCapture = searchParams?.get("capture") === "1";
  const secondaryTab = searchParams?.get("secondary") || null;

  // Headless Capture Showcase Mode (clean 1280x720 dual-phone composition for portfolio card wallpapers)
  if (isCapture) {
    const activeMeta = tabs.find((t) => t.id === activeTab) || tabs[0];
    return (
      <div
        className="w-screen h-screen overflow-hidden flex items-center justify-between px-14 relative"
        style={{ background: captureBackdrop }}
      >
        {/* Left Editorial Info Block */}
        <div className="max-w-[440px] z-10 space-y-5 text-[#F4F4F6]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-[#FBBF24]">
            <Smartphone className="w-3.5 h-3.5" />
            <span>{badgeText}</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white leading-tight">
              {title}
            </h1>
            <p className="text-base text-[#B4B9C7] leading-relaxed">
              {subtitle}
            </p>
          </div>

          {activeMeta && (
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#11131B]/90 border border-amber-400/35">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="font-mono text-xs uppercase tracking-wider text-[#F4F4F6]">
                Screen: {activeMeta.label}
              </span>
            </div>
          )}

          {captureHighlights.length > 0 && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              {captureHighlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#11131B]/85 border border-white/10 px-3.5 py-2.5"
                >
                  <div className="font-display text-lg font-bold text-[#F59E0B]">
                    {item.value}
                  </div>
                  <div className="font-mono text-[11px] text-[#B4B9C7]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Dual Smartphone Showcase */}
        <div className="relative flex items-center justify-center w-[640px] h-[680px]">
          {secondaryTab && (
            <div className="absolute right-0 top-12 opacity-90 transform scale-[0.76] rotate-[5deg] origin-center z-0">
              <PhoneShell
                statusBarDark={statusBarDark}
                homeIndicatorDark={homeIndicatorDark}
                interactive={false}
                phoneBg={phoneBg}
              >
                {renderScreen(secondaryTab, false)}
              </PhoneShell>
            </div>
          )}

          <div
            className={`relative z-10 transform scale-[0.86] origin-center ${
              secondaryTab ? "-translate-x-24 -rotate-[2deg]" : ""
            }`}
          >
            <PhoneShell
              statusBarDark={statusBarDark}
              homeIndicatorDark={homeIndicatorDark}
              interactive={false}
              phoneBg={phoneBg}
            >
              {renderScreen(activeTab, false)}
            </PhoneShell>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F4F4F6] flex flex-col">
      {/* Studio Top Bar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#090A0F]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to={projectSlug ? `/project/${projectSlug}` : "/#Portofolio"}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#11131B] border border-white/15 hover:border-amber-400/50 text-xs sm:text-sm font-medium text-[#F4F4F6] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#F59E0B]" />
              <span>Kembali ke Portofolio</span>
            </Link>
            <div className="hidden sm:block h-5 w-px bg-white/10" />
            <div className="hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]" />
              <span className="font-display font-semibold text-sm text-[#F4F4F6]">
                {title}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#11131B] border border-white/10 font-mono text-xs text-[#F59E0B]">
                {badgeText}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto max-w-full">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#F59E0B] border-[#F59E0B] text-[#090A0F] font-semibold"
                      : "bg-[#11131B] border-white/10 text-[#B4B9C7] hover:text-[#F4F4F6] hover:border-white/25"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setFullScreenMobile((v) => !v)}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#11131B] border border-white/15 hover:border-amber-400/50 text-xs font-mono text-[#F4F4F6] cursor-pointer"
              title="Toggle Focus Phone View"
            >
              {fullScreenMobile ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Studio View</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>Fokus HP</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8 lg:gap-12">
        {/* Small screen native full-bleed mobile viewport OR Desktop Smartphone Bezel */}
        <div className="w-full sm:w-auto flex justify-center">
          <div className="sm:hidden w-full max-w-[420px] h-[700px] rounded-3xl overflow-hidden border border-white/15 shadow-2xl flex flex-col" style={{ backgroundColor: phoneBg }}>
            {renderScreen(activeTab, true)}
          </div>

          <div className="hidden sm:block">
            <PhoneShell
              statusBarDark={statusBarDark}
              homeIndicatorDark={homeIndicatorDark}
              interactive
              phoneBg={phoneBg}
            >
              {renderScreen(activeTab, true)}
            </PhoneShell>
          </div>
        </div>

        {/* Right Side Interactive Inspector & Feature Guide */}
        {!fullScreenMobile && (
          <aside className="w-full max-w-xl lg:flex-1 space-y-5">
            <div className="rounded-2xl bg-[#11131B] border border-white/10 p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#10B981]">
                  <Sparkles className="w-4 h-4" />
                  <span>INTERACTIVE FLUTTER MOBILE SIMULATOR</span>
                </div>
                <span className="font-mono text-xs text-[#B4B9C7]">
                  60–120 FPS UI Fidelity
                </span>
              </div>

              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F6]">
                  {title}
                </h1>
                <p className="mt-1.5 text-sm text-[#B4B9C7] leading-relaxed">
                  {subtitle}
                </p>
              </div>

              {inspectorContent}
            </div>
          </aside>
        )}
      </main>
    </div>
  );
};

export default MobileDemoStudio;
