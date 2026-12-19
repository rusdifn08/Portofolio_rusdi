import React, { useState, useEffect, memo } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Github, Mail, ArrowUpRight, MessageCircle } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";
import HeroVisual from "../components/HeroVisual";

const StatusLine = memo(() => (
  <div
    className="inline-flex items-center text-[11px] sm:text-xs font-mono text-[#B4B9C7] leading-relaxed"
    data-aos="fade-up"
    data-aos-delay="120"
  >
    <span>
      {profile.studio} · {profile.location} · Ready for Innovation
    </span>
  </div>
));

const MainTitle = memo(() => (
  <div data-aos="fade-up" data-aos-delay="180">
    <h1 className="font-display text-[clamp(1.45rem,6.3vw,2.75rem)] lg:text-[clamp(1.9rem,3.05vw,3.2rem)] font-semibold tracking-[-0.025em] leading-[1.08]">
      <span className="text-[#F4F4F6] block whitespace-nowrap">
        Fullstack Multiplatform
      </span>
      <span className="text-[#F59E0B] block mt-1">Engineer</span>
    </h1>
  </div>
));

const CTAButton = memo(({ href, text, icon: Icon, primary = false }) => (
  <a
    href={href}
    className={`group px-5 h-11 rounded-lg border font-medium text-sm inline-flex items-center justify-center gap-2 transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] ${
      primary
        ? "bg-[#F59E0B] border-[#F59E0B] text-[#090A0F] font-semibold hover:bg-[#D97706] hover:border-[#D97706]"
        : "btn-surface-depth bg-[#11131B] border-white/15 text-[#F4F4F6] hover:border-amber-400/50"
    }`}
  >
    <span>{text}</span>
    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
  </a>
));

const SocialLink = memo(({ icon: Icon, link, label }) => (
  <a
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-10 h-10 rounded-lg bg-[#11131B] inline-flex items-center justify-center border border-white/10 text-[#B4B9C7] hover:text-[#F59E0B] hover:border-amber-400/40 transition-colors duration-150 active:scale-[0.98]"
  >
    <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
  </a>
));

const ROLES = [
  "Fullstack Multiplatform Developer",
  "AI Engineer · Computer Vision",
  "Internet of Things (IoT) Engineer",
  "Founder of Supernova Labs Studio",
];

const CAPABILITY_SUMMARY =
  "Fullstack Multiplatform · AI Computer Vision · Industrial IoT · Rust & Flutter";

const SOCIAL_LINKS = [
  { icon: Github, link: profile.github, label: "GitHub Profile" },
  {
    icon: MessageCircle,
    link: `https://wa.me/${profile.whatsapp}`,
    label: "WhatsApp Rusdi Fadli Nuryuda",
  },
  {
    icon: Mail,
    link: `mailto:${profile.email}`,
    label: "Email Rusdi Fadli Nuryuda",
  },
];

const Home = () => {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const initAOS = () => {
      AOS.init({ once: true, offset: 12 });
    };
    initAOS();
    window.addEventListener("resize", initAOS);
    return () => window.removeEventListener("resize", initAOS);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    return () => setIsLoaded(false);
  }, []);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <>
      <Helmet>
        <title>
          {profile.name} — {profile.role} | {profile.studio}
        </title>
        <meta name="description" content={profile.bioShort} />
      </Helmet>

      <div
        className="min-h-[100svh] bg-transparent overflow-x-clip px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16"
        id="Home"
      >
        <div
          className={`relative z-10 transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="max-w-7xl mx-auto min-h-[100svh] flex flex-col justify-center">
            <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between pt-24 sm:pt-28 lg:pt-24 xl:pt-28 pb-12 sm:pb-16 lg:pb-14 gap-10 lg:gap-8 xl:gap-12">
              {/* Left Column */}
              <div className="w-full lg:w-[46%] min-w-0 text-left order-1">
                <div className="space-y-4 sm:space-y-5">
                  <StatusLine />
                  <MainTitle />

                  {/* Smooth Role Switcher */}
                  <div
                    className="min-h-[28px] flex items-center overflow-hidden"
                    data-aos="fade-up"
                    data-aos-delay="240"
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={ROLES[roleIndex]}
                        initial={
                          prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }
                        }
                        transition={{
                          duration: 0.22,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="font-mono text-sm sm:text-base text-[#10B981] font-medium"
                      >
                        {ROLES[roleIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm sm:text-base lg:text-lg text-[#B4B9C7] max-w-xl leading-relaxed"
                    data-aos="fade-up"
                    data-aos-delay="300"
                  >
                    {profile.bioShort}
                  </p>

                  {/* Quiet Capability Line (replaces pill clutter) */}
                  <p
                    className="hidden sm:block font-mono text-xs text-[#8E95A8] leading-relaxed"
                    data-aos="fade-up"
                    data-aos-delay="340"
                  >
                    {CAPABILITY_SUMMARY}
                  </p>

                  {/* Primary & Secondary Actions */}
                  <div
                    className="flex flex-wrap gap-3 w-full justify-start pt-2"
                    data-aos="fade-up"
                    data-aos-delay="380"
                  >
                    <CTAButton
                      href="#Portofolio"
                      text="Projects"
                      icon={ArrowUpRight}
                      primary
                    />
                    <CTAButton href="#Contact" text="Contact" icon={Mail} />
                  </div>

                  {/* Social Links */}
                  <div
                    className="flex gap-2.5 sm:gap-3 justify-start pt-1"
                    data-aos="fade-up"
                    data-aos-delay="420"
                  >
                    {SOCIAL_LINKS.map((social) => (
                      <SocialLink key={social.label} {...social} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Frameless Complex Hero Motion Graphics Stage */}
              <div
                className="w-full lg:w-[54%] min-w-0 h-auto relative flex items-center justify-center order-2 mt-2 lg:mt-0"
                data-aos="fade-up"
                data-aos-delay="260"
              >
                <HeroVisual />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(Home);
