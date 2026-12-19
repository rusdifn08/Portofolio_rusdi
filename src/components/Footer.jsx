import React from "react";
import { profile } from "../data/profile";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#090A0F]/70 backdrop-blur-sm">
      <div className="py-6 px-4 text-center">
        <span className="block text-sm text-[#B4B9C7]">
          © {currentYear}{" "}
          <a
            href={profile.studioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-[#F59E0B]"
          >
            {profile.name} — {profile.studio}
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
