import React, { useEffect, memo, useMemo } from "react";
import { FileText, Code, Award, Globe, ArrowUpRight } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import OrbitalPortrait from "../components/OrbitalPortrait";

const Header = memo(() => (
  <div className="text-center mb-10 lg:mb-12 px-4">
    <h2
      className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-[#F4F4F6]"
      data-aos="fade-up"
      data-aos-duration="500"
    >
      About Me
    </h2>
    <p
      className="mt-3 text-[#B4B9C7] max-w-2xl mx-auto text-base sm:text-lg"
      data-aos="fade-up"
      data-aos-duration="600"
    >
      Engineering Multiplatform Software, Edge Computer Vision &amp; Industrial IoT
    </p>
  </div>
));

const StatCard = memo(({ icon: Icon, value, label, description, delay }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={delay}
    data-aos-duration="500"
    className="group bg-[#11131B] rounded-xl p-6 border border-white/10 hover:border-amber-400/40 transition-colors duration-150 h-full flex flex-col justify-between"
  >
    <div className="flex items-center justify-between mb-6">
      <Icon
        className="w-[18px] h-[18px] text-[#B4B9C7] group-hover:text-[#F59E0B] transition-colors"
        strokeWidth={1.5}
      />
      <span className="font-display text-3xl sm:text-4xl font-medium text-[#F4F4F6] tabular-nums">
        {value}
      </span>
    </div>

    <div>
      <p className="text-sm font-medium text-[#F4F4F6] mb-1">{label}</p>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-[#B4B9C7]">{description}</p>
        <ArrowUpRight
          className="w-4 h-4 text-[#8E95A8] group-hover:text-[#F59E0B] transition-colors shrink-0"
          strokeWidth={1.5}
        />
      </div>
    </div>
  </div>
));

const AboutPage = () => {
  useEffect(() => {
    const initAOS = () => {
      AOS.init({ once: true });
    };
    initAOS();

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  const statsData = useMemo(
    () => [
      {
        icon: Code,
        value: projects.length,
        label: "Total proyek",
        description: "Multiplatform, AI Vision, 3D & Industrial IoT",
        delay: 0,
      },
      {
        icon: Award,
        value: "2+",
        label: "Klien enterprise",
        description: "PT. Gistex Garment & PT. Matrispan MEPC",
        delay: 60,
      },
      {
        icon: Globe,
        value: "3",
        label: "Disiplin inti",
        description: "Fullstack Multiplatform · Computer Vision · IoT",
        delay: 120,
      },
    ],
    []
  );

  const whatsappUrl = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
    "Halo Rusdi Fadli Nuryuda, saya ingin berkonsultasi mengenai pembuatan proyek sistem."
  )}`;

  return (
    <div
      className="h-auto py-16 sm:py-20 lg:py-24 text-[#F4F4F6] overflow-x-clip px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 scroll-mt-20"
      id="About"
      itemScope
      itemType="https://schema.org/Person"
    >
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="w-full mx-auto pt-4 sm:pt-8 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-16 items-center">
          <div className="space-y-5 text-center lg:text-left">
            <div className="space-y-2" data-aos="fade-up" data-aos-duration="500">
              <h3
                className="font-display text-3xl sm:text-4xl lg:text-[40px] font-semibold tracking-[-0.02em] leading-[1.12] text-[#F4F4F6]"
                itemProp="name"
              >
                {profile.name}
              </h3>
              <p className="font-mono text-xs sm:text-sm text-[#10B981]">
                {profile.specialties.join(" · ")}
              </p>
            </div>

            <div
              className="space-y-4 text-base text-[#B4B9C7] leading-relaxed text-center lg:text-left"
              data-aos="fade-up"
              data-aos-delay="60"
              data-aos-duration="500"
            >
              <p>{profile.bioExtended[0]}</p>
              <p>{profile.bioExtended[1]}</p>
            </div>

            {/* Quiet Editorial Hairline Quote (no nested box, no italic) */}
            <blockquote
              className="border-l-2 border-[#F59E0B] pl-4 py-1 my-4 text-left text-sm sm:text-base text-[#B4B9C7] leading-relaxed"
              data-aos="fade-up"
              data-aos-delay="120"
              data-aos-duration="500"
            >
              {profile.quote}
            </blockquote>

            <div
              className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-3 w-full pt-2"
              data-aos="fade-up"
              data-aos-delay="160"
              data-aos-duration="500"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 h-11 rounded-lg bg-[#F59E0B] text-[#090A0F] font-semibold transition-colors duration-150 hover:bg-[#D97706] active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
              >
                <FileText className="w-4 h-4" strokeWidth={1.5} />
                <span>Konsultasi WA</span>
              </a>
              <a
                href="#Portofolio"
                className="btn-surface-depth w-full sm:w-auto px-5 h-11 rounded-lg bg-[#11131B] border border-white/15 text-[#F4F4F6] font-medium transition-colors duration-150 hover:border-amber-400/50 active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
              >
                <Code className="w-4 h-4 text-[#B4B9C7]" strokeWidth={1.5} />
                <span>View Projects</span>
              </a>
            </div>
          </div>

          <OrbitalPortrait />
        </div>

          <a href="#Portofolio" className="block mt-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {statsData.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default memo(AboutPage);
