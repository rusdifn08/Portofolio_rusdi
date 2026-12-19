import React from "react";
import { Github, Mail, MessageCircle, Globe, ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";

const socialLinks = [
  {
    name: "WhatsApp",
    displayName: "Konsultasi WhatsApp",
    subText: `${profile.whatsappDisplay} · Respon cepat`,
    icon: MessageCircle,
    url: `https://wa.me/${profile.whatsapp}`,
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: profile.githubHandle,
    icon: Github,
    url: profile.github,
  },
  {
    name: "Email",
    displayName: "Email",
    subText: profile.email,
    icon: Mail,
    url: `mailto:${profile.email}`,
  },
  {
    name: "Studio",
    displayName: profile.studio,
    subText: "All-in-One IT Product Studio",
    icon: Globe,
    url: profile.studioUrl,
  },
];

const SocialLinks = () => {
  return (
    <div className="w-full space-y-3">
      <h3 className="font-display text-lg font-medium text-[#F4F4F6]">
        Kontak Langsung
      </h3>

      <div className="divide-y divide-white/10">
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-3 px-2 -mx-2 rounded-lg hover:bg-[#181B26] transition-colors duration-150"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-5 flex items-center justify-center shrink-0">
                  <Icon
                    className="w-[18px] h-[18px] text-[#B4B9C7] group-hover:text-[#F59E0B] transition-colors"
                    strokeWidth={1.5}
                  />
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-[#F4F4F6] group-hover:text-[#F59E0B] transition-colors truncate">
                    {link.displayName}
                  </span>
                  <span className="text-xs text-[#B4B9C7] truncate">
                    {link.subText}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-[#8E95A8] group-hover:text-[#F59E0B] transition-colors shrink-0"
                strokeWidth={1.5}
              />
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default SocialLinks;
