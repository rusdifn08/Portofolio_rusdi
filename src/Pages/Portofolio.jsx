import React, { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Code,
  Award,
  Boxes,
  ArrowRight,
  Layers,
  Globe,
  Smartphone,
  Monitor,
  Play,
} from "lucide-react";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import { projects as localProjects } from "../data/projects";

const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    type="button"
    onClick={onClick}
    className="px-4 py-2 text-[#F4F4F6] text-sm font-medium transition-colors flex items-center gap-2 bg-[#11131B] hover:bg-[#181B26] rounded-lg border border-white/15 hover:border-amber-400/50 group"
  >
    <span>{isShowingMore ? "See Less" : "See More"}</span>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-[#F59E0B] transition-transform duration-300 ${
        isShowingMore ? "rotate-180" : ""
      }`}
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  </button>
);

const TECH_STACKS = [
  { icon: "reactjs.svg", language: "React" },
  { icon: "tech/nextjs.svg", language: "Next.js" },
  { icon: "tech/svelte.svg", language: "Svelte" },
  { icon: "tech/astro.svg", language: "Astro" },
  { icon: "tech/typescript.svg", language: "TypeScript" },
  { icon: "javascript.svg", language: "JavaScript" },
  { icon: "tailwind.svg", language: "Tailwind CSS" },
  { icon: "vite.svg", language: "Vite" },
  { icon: "nodejs.svg", language: "Node.js" },
  { icon: "tech/rust.svg", language: "Rust" },
  { icon: "tech/tauri.svg", language: "Tauri" },
  { icon: "tech/flutter.svg", language: "Flutter" },
  { icon: "tech/dart.svg", language: "Dart" },
  { icon: "tech/threejs.svg", language: "Three.js" },
  { icon: "tech/webgl.svg", language: "WebGL" },
  { icon: "tech/godot.svg", language: "Godot Engine" },
  { icon: "tech/postgresql.svg", language: "PostgreSQL" },
  { icon: "tech/sqlite.svg", language: "SQLite" },
  { icon: "tech/mysql.svg", language: "MySQL" },
  { icon: "tech/mqtt.svg", language: "MQTT" },
  { icon: "tech/websocket.svg", language: "WebSocket" },
  { icon: "firebase.svg", language: "Firebase" },
  { icon: "tech/supabase.svg", language: "Supabase" },
  { icon: "tech/cloudflare.svg", language: "Cloudflare" },
  { icon: "tech/python.svg", language: "Python" },
  { icon: "MUI.svg", language: "Material UI" },
  { icon: "html.svg", language: "HTML5" },
  { icon: "css.svg", language: "CSS3" },
  { icon: "vercel.svg", language: "Vercel" },
  { icon: "tech/ai-vision.svg", language: "Edge AI Vision" },
];

const CLIENT_SYSTEMS = [
  {
    id: "gistex",
    client: "PT Gistex Garment Indonesia",
    logo: "/clients/gistex-logo.png",
    role: "Enterprise Manufacturing · RFID & IoT",
    systemTitle: "Gistex Monitoring System",
    slug: "gistex-rfid-monitoring",
    demoUrl: "/demo/gistex-rfid",
    summary:
      "Sistem pemantauan lini produksi garmen multi-cabang (CLN, MJL, MJL2) berbasis streaming tag RFID, MQTT, WebSocket, dan ekspor laporan shift otomatis.",
    stack: ["React 19", "MQTT", "MySQL2"],
  },
  {
    id: "matrispan",
    client: "PT Matrispan Exim Phoenix Corp",
    logo: "/clients/matrispan-logo.png",
    logoClass: "max-h-[100px]",
    role: "Global B2B Export · Trading House",
    systemTitle: "B2B Export Portal & RFQ Generator",
    slug: "matrispan-mepc-export-portal",
    demoUrl: null,
    summary:
      "Portal ekspor B2B komoditas unggulan Indonesia dengan katalog spesifikasi HS Code, keranjang RFQ, dan generator proforma invoice PDF otomatis.",
    stack: ["Svelte 5", "TypeScript", "jsPDF"],
  },
  {
    id: "supernova",
    client: "Supernova Labs Studio",
    logo: "/clients/supernova-logo.png",
    logoClass: "max-h-24",
    role: "Product Studio · Multiplatform Systems",
    systemTitle: "Supernova Ecosystem & B2B Portal",
    slug: "supernova-labs-landing",
    demoUrl: null,
    summary:
      "Studio rekayasa produk lintas Web, Desktop Rust/Tauri, Mobile Flutter, AI Computer Vision, dan ERP offline-first (NovaDesk, Supernova POS, Coffee Labs, Developer Labs).",
    stack: ["Rust / Tauri", "Flutter", "Astro"],
  },
];

const PLATFORM_OPTIONS = [
  { id: "All", label: "All", icon: Layers },
  { id: "Web", label: "Web", icon: Globe },
  { id: "Mobile", label: "Mobile", icon: Smartphone },
  { id: "Desktop", label: "Desktop & Games", icon: Monitor },
];

export default function Portofolio() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    AOS.init({ once: true });

    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [activeTab, selectedPlatform, showAllProjects]);

  const platformCounts = useMemo(
    () => ({
      All: localProjects.length,
      Web: localProjects.filter((p) => p.platform === "Web").length,
      Mobile: localProjects.filter((p) => p.platform === "Mobile").length,
      Desktop: localProjects.filter((p) => p.platform === "Desktop").length,
    }),
    []
  );

  const filteredProjects = useMemo(
    () =>
      selectedPlatform === "All"
        ? localProjects
        : localProjects.filter((p) => p.platform === selectedPlatform),
    [selectedPlatform]
  );

  const initialItems = isMobile ? 4 : 6;
  const displayedProjects =
    selectedPlatform !== "All" || showAllProjects
      ? filteredProjects
      : filteredProjects.slice(0, initialItems);

  const tabs = [
    { id: 0, label: `Projects (${localProjects.length})`, icon: Code },
    { id: 1, label: `Client & Systems (${CLIENT_SYSTEMS.length})`, icon: Award },
    { id: 2, label: "Tech Stack", icon: Boxes },
  ];

  return (
    <div
      className="px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 w-full py-16 lg:py-24 bg-transparent overflow-x-clip scroll-mt-20"
      id="Portofolio"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header section */}
      <div
        className="text-center pb-10"
        data-aos="fade-up"
        data-aos-duration="500"
      >
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-[#F4F4F6]">
          Portfolio Showcase
        </h2>
        <p className="text-[#B4B9C7] max-w-2xl mx-auto text-sm sm:text-base mt-3">
          12 karya sistem produksi lintas desktop Rust/Tauri, mobile Flutter,
          solusi klien enterprise, dan proyek 3D WebGL
        </p>
      </div>

      {/* 3-Tab Switcher */}
      <div className="w-full">
        <div
          className="border-b border-white/10 mb-8"
          role="tablist"
          aria-label="Portfolio tabs"
        >
          <div className="grid grid-cols-3 gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center justify-center py-3 sm:py-4 px-1.5 sm:px-3 text-[11px] sm:text-sm leading-tight text-center font-medium transition-colors border-b-2 ${
                    isSelected
                      ? "border-[#F59E0B] text-[#F4F4F6]"
                      : "border-transparent text-[#B4B9C7] hover:text-[#F4F4F6]"
                  }`}
                >
                  <Icon
                    className={`mb-1.5 w-[18px] h-[18px] ${
                      isSelected ? "text-[#F59E0B]" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab 0: All 12 Projects with Platform Filter */}
        {activeTab === 0 && (
          <div className="py-2">
            {/* Platform Filter Bar (All / Web / Mobile / Desktop & Games) */}
            <div
              className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-8"
              role="group"
              aria-label="Filter projects by platform"
            >
              {PLATFORM_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = selectedPlatform === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedPlatform(opt.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium border transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] cursor-pointer ${
                      active
                        ? "bg-[#F59E0B] border-[#F59E0B] text-[#090A0F] font-semibold"
                        : "bg-[#11131B] border-white/10 text-[#B4B9C7] hover:text-[#F4F4F6] hover:border-amber-400/45"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                    <span>{opt.label}</span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        active ? "text-[#090A0F]/80" : "text-[#8E95A8]"
                      }`}
                    >
                      {platformCounts[opt.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 w-full">
              {displayedProjects.map((project, index) => (
                <div
                  key={project.id}
                  data-aos="fade-up"
                  data-aos-duration="700"
                  data-aos-delay={Math.min(index * 40, 240)}
                >
                  <CardProject
                    Img={project.image}
                    Images={project.images}
                    Index={index}
                    Title={project.title}
                    Description={project.summary}
                    Badge={`${project.platform} · ${
                      project.client && project.client !== "Supernova Labs Studio"
                        ? project.client
                        : project.projectType
                    }`}
                    Slug={project.slug}
                    DemoUrl={project.demoUrl}
                  />
                </div>
              ))}
            </div>

            {selectedPlatform === "All" && filteredProjects.length > initialItems && (
              <div className="mt-8 w-full flex justify-start">
                <ToggleButton
                  onClick={() => setShowAllProjects((prev) => !prev)}
                  isShowingMore={showAllProjects}
                />
              </div>
            )}
          </div>
        )}

        {/* Tab 1: Client & Enterprise Systems (3 Official Clients) */}
        {activeTab === 1 && (
          <div className="py-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {CLIENT_SYSTEMS.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-2xl bg-[#11131B] border border-white/10 p-6 hover:border-amber-400/45 transition-colors duration-150 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    {/* Unified White Logo Stage for all 3 official client logos */}
                    <div className="bg-white border border-slate-200 rounded-xl h-32 px-6 flex items-center justify-center">
                      <img
                        src={item.logo}
                        alt={`Logo ${item.client}`}
                        loading="lazy"
                        className={`${
                          item.logoClass || "max-h-20"
                        } max-w-[220px] w-auto object-contain select-none`}
                      />
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-mono text-[#10B981] font-medium">
                        {item.role}
                      </p>
                      <h3 className="font-display text-xl font-medium text-[#F4F4F6] group-hover:text-[#F59E0B] transition-colors">
                        <Link to={`/project/${item.slug}`}>{item.client}</Link>
                      </h3>
                      <p className="text-xs font-mono text-[#8E95A8]">
                        {item.systemTitle}
                      </p>
                      <p className="text-sm text-[#B4B9C7] leading-relaxed pt-1">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-xs font-mono text-[#8E95A8]">
                      {item.stack.join(" · ")}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.demoUrl && (
                        <Link
                          to={item.demoUrl}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] font-semibold text-xs transition-[background-color,transform] duration-150 active:scale-[0.98]"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                          <span>Live Demo</span>
                        </Link>
                      )}
                      <Link
                        to={`/project/${item.slug}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181B26] border border-white/10 hover:border-amber-400/45 text-xs font-medium text-[#F4F4F6] transition-[border-color,color,transform] duration-150 active:scale-[0.98]"
                      >
                        <span>Details</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#B4B9C7] group-hover:text-[#F59E0B] transition-colors"
                          strokeWidth={1.5}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Tech Stack */}
        {activeTab === 2 && (
          <div className="py-2 pb-12">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-4 lg:gap-5 w-full">
              {TECH_STACKS.map((stack) => (
                <TechStackIcon
                  key={stack.language}
                  TechStackIcon={stack.icon}
                  Language={stack.language}
                />
              ))}
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
