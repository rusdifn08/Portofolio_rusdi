import React from "react";

const TechStackIcon = ({ TechStackIcon: IconSrc, Language }) => {
  return (
    <div className="group h-full p-4 sm:p-5 rounded-xl bg-[#11131B] border border-white/10 hover:border-amber-400/45 transition-colors duration-150 flex flex-col items-center justify-center gap-3 cursor-default">
      <div className="h-12 w-12 md:h-14 md:w-14 flex items-center justify-center">
        <img
          src={`/${IconSrc}`}
          alt={`${Language} logo`}
          loading="lazy"
          className="tech-card-icon h-11 w-11 md:h-12 md:w-12 object-contain"
        />
      </div>
      <span className="text-[#F4F4F6] font-medium text-sm text-center leading-snug">
        {Language}
      </span>
    </div>
  );
};

export default TechStackIcon;
