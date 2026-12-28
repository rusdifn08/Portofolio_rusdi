import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Code2,
  Star,
  ChevronRight,
  Layers,
  Layout,
  Globe,
  Package,
  Cpu,
  Code,
  Play,
} from "lucide-react";
import { projects } from "../data/projects";
import { profile } from "../data/profile";
import { toSlug } from "../utils/slug";
import ProjectImageCarousel from "../components/ProjectImageCarousel";

const TECH_ICONS = {
  React: Globe,
  "React 19": Globe,
  Tailwind: Layout,
  "Tailwind CSS v4": Layout,
  Express: Cpu,
  "Node.js Express": Cpu,
  Python: Code,
  JavaScript: Code,
  TypeScript: Code,
  Rust: Cpu,
  default: Package,
};

const TechBadge = ({ tech }) => {
  const Icon = TECH_ICONS[tech] || TECH_ICONS.default;
  return (
    <div className="px-3 py-2 md:px-4 md:py-2 bg-[#11131B] rounded-xl border border-white/10 hover:border-amber-400/40 transition-colors cursor-default">
      <div className="flex items-center gap-2">
        <Icon className="w-4 h-4 text-[#F59E0B]" />
        <span className="text-xs md:text-sm font-medium text-[#F4F4F6]">
          {tech}
        </span>
      </div>
    </div>
  );
};

const FeatureItem = ({ feature }) => (
  <li className="flex items-start space-x-3 p-3 rounded-xl border border-transparent hover:border-white/10 hover:bg-[#181B26] transition-colors">
    <div className="mt-2 w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
    <span className="text-sm md:text-base text-[#B4B9C7] leading-relaxed">
      {feature}
    </span>
  </li>
);

const ProjectStats = ({ techCount, featureCount }) => (
  <div className="grid grid-cols-2 gap-3 md:gap-4">
    <div className="flex items-center space-x-3 bg-[#11131B] p-4 rounded-xl border border-white/10">
      <div className="bg-[#181B26] p-2.5 rounded-lg border border-white/10">
        <Code2 className="text-[#F59E0B] w-5 h-5" strokeWidth={1.75} />
      </div>
      <div>
        <div className="font-display text-xl font-bold text-[#F4F4F6] tabular-nums">
          {techCount}
        </div>
        <div className="text-xs text-[#B4B9C7]">Total Teknologi</div>
      </div>
    </div>

    <div className="flex items-center space-x-3 bg-[#11131B] p-4 rounded-xl border border-white/10">
      <div className="bg-[#181B26] p-2.5 rounded-lg border border-white/10">
        <Layers className="text-[#10B981] w-5 h-5" strokeWidth={1.75} />
      </div>
      <div>
        <div className="font-display text-xl font-bold text-[#F4F4F6] tabular-nums">
          {featureCount}
        </div>
        <div className="text-xs text-[#B4B9C7]">Fitur Utama</div>
      </div>
    </div>
  </div>
);

const ProjectDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [activeMedia, setActiveMedia] = useState(0);

  const project = projects.find(
    (p) => p.slug === slug || toSlug(p.title) === slug
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveMedia(0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#090A0F] flex items-center justify-center px-4">
        <div className="text-center space-y-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-[#F4F4F6]">
            Proyek Tidak Ditemukan
          </h1>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#11131B] rounded-xl text-[#F4F4F6] border border-white/10 hover:border-amber-400/50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>
      </div>
    );
  }

  const mediaList =
    project.images && project.images.length > 0
      ? project.images
      : project.gallery && project.gallery.length > 0
      ? project.gallery.map((src, idx) => ({
          src,
          label: `${project.title} ${idx + 1}`,
        }))
      : [{ src: project.image, label: project.title }];

  const consultUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    `Halo Rusdi Fadli Nuryuda, saya tertarik berdiskusi mengenai sistem "${project.title}".`
  )}`;

  return (
    <>
      <Helmet>
        <title>
          {project.title} — {profile.name} | {profile.studio}
        </title>
        <meta name="description" content={project.summary} />
      </Helmet>

      <div className="min-h-screen bg-transparent px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 relative overflow-x-clip pt-20 sm:pt-24">
        <div className="relative z-10 max-w-7xl mx-auto py-8 md:py-16">
          <div className="flex items-center space-x-3 md:space-x-4 mb-8 md:mb-12">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-[#11131B] rounded-lg text-[#F4F4F6] hover:border-amber-400/45 transition-colors border border-white/10 text-sm md:text-base active:scale-[0.98]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Back</span>
            </button>
            <div className="flex items-center space-x-2 text-sm text-[#B4B9C7] min-w-0">
              <span>Projects</span>
              <ChevronRight className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span className="text-[#F4F4F6] truncate">{project.title}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 md:gap-14">
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#10B981]">
                  <span>{project.projectType}</span>
                  {project.client && (
                    <>
                      <span>·</span>
                      <span>{project.client}</span>
                    </>
                  )}
                </div>

                <h1 className="font-display text-3xl md:text-5xl font-semibold tracking-[-0.02em] text-[#F4F4F6] leading-tight text-balance">
                  {project.title}
                </h1>
              </div>

              <div className="space-y-4">
                <p className="text-base md:text-lg text-[#B4B9C7] leading-relaxed">
                  {project.description}
                </p>
                <div className="text-sm md:text-base text-[#B4B9C7] bg-[#11131B] border border-white/10 rounded-xl p-5">
                  <strong className="text-[#F4F4F6] block mb-1.5">
                    Arsitektur Sistem
                  </strong>
                  {project.architecture}
                </div>
              </div>

              <ProjectStats
                techCount={project.techStack.length}
                featureCount={project.highlights.length}
              />

              <div className="flex flex-wrap gap-3 md:gap-4">
                {project.demoUrl && (
                  <Link
                    to={project.demoUrl}
                    className="w-full sm:w-auto justify-center inline-flex items-center space-x-2 px-6 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] font-semibold rounded-xl transition-colors text-sm md:text-base"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Buka Live Interactive Demo</span>
                  </Link>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto justify-center inline-flex items-center space-x-2 px-6 py-3 bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] font-semibold rounded-xl transition-colors text-sm md:text-base"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Kunjungi Website</span>
                  </a>
                )}

                <a
                  href={consultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full sm:w-auto justify-center inline-flex items-center space-x-2 px-6 py-3 rounded-xl transition-colors text-sm md:text-base ${
                    project.demoUrl || project.liveUrl
                      ? "bg-[#11131B] hover:border-amber-400/50 text-[#F4F4F6] border border-white/15"
                      : "bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] font-semibold"
                  }`}
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Konsultasi WhatsApp</span>
                </a>

                <a
                  href={project.githubUrl || profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto justify-center inline-flex items-center space-x-2 px-6 py-3 bg-[#11131B] hover:border-amber-400/50 text-[#F4F4F6] rounded-xl transition-colors border border-white/15 text-sm md:text-base"
                >
                  <Github className="w-4 h-4 text-[#F59E0B]" />
                  <span>GitHub</span>
                </a>
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-lg md:text-xl font-semibold text-[#F4F4F6] flex items-center gap-2.5">
                  <Code2 className="w-5 h-5 text-[#F59E0B]" />
                  <span>Technologies Used</span>
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.techStack.map((tech) => (
                    <TechBadge key={tech} tech={tech} />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 md:space-y-8">
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#11131B]">
                <ProjectImageCarousel
                  images={mediaList}
                  title={project.title}
                  activeIndex={activeMedia}
                  onIndexChange={setActiveMedia}
                  aspectClass="aspect-[16/10]"
                  intervalMs={4200}
                  roundedClass="rounded-2xl"
                />
              </div>

              {mediaList.length > 1 && (
                <div className="flex flex-wrap gap-3">
                  {mediaList.map((item, idx) => (
                    <button
                      key={`${item.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveMedia(idx)}
                      title={item.label}
                      className={`group/thumb w-28 sm:w-32 text-left rounded-lg overflow-hidden border transition-all cursor-pointer bg-[#11131B] ${
                        activeMedia === idx
                          ? "border-[#F59E0B]"
                          : "border-white/10 hover:border-white/30"
                      }`}
                    >
                      <img
                        src={item.src}
                        alt={`${project.title} — ${item.label}`}
                        className={`w-full aspect-[16/10] object-cover object-top transition-opacity ${
                          activeMedia === idx
                            ? "opacity-100"
                            : "opacity-65 group-hover/thumb:opacity-100"
                        }`}
                      />
                      <div className="px-2 py-1.5 font-mono text-xs text-[#F4F4F6] truncate border-t border-white/10">
                        {item.label}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              <div className="bg-[#11131B] rounded-2xl p-6 md:p-8 border border-white/10 space-y-5">
                <h2 className="font-display text-xl font-semibold text-[#F4F4F6] flex items-center gap-2.5">
                  <Star className="w-5 h-5 text-[#F59E0B]" />
                  <span>Key Features</span>
                </h2>
                <ul className="list-none space-y-2">
                  {project.highlights.map((feature, index) => (
                    <FeatureItem key={index} feature={feature} />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProjectDetails;
