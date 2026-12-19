import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import ProjectImageCarousel from "./ProjectImageCarousel";

const CardProject = ({
  Img,
  Images,
  Index = 0,
  Title,
  Description,
  Badge,
  Slug,
  DemoUrl,
}) => {
  const slideImages =
    Array.isArray(Images) && Images.length > 0
      ? Images
      : [{ src: Img, label: Title }];

  return (
    <article className="group relative w-full h-full rounded-2xl bg-[#11131B] border border-white/10 hover:border-amber-400/45 transition-colors duration-150 overflow-hidden flex flex-col">
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <ProjectImageCarousel
            images={slideImages}
            title={Title}
            to={DemoUrl || `/project/${Slug}`}
            staggerIndex={Index}
            aspectClass="aspect-[16/9]"
          />

          <div className="mt-4 space-y-2">
            <h3 className="font-display text-xl font-medium text-[#F4F4F6] group-hover:text-[#F59E0B] transition-colors">
              <Link to={`/project/${Slug}`}>{Title}</Link>
            </h3>

            <p className="text-[#B4B9C7] text-sm leading-relaxed line-clamp-2">
              {Description}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
          <span className="text-[#10B981] font-mono text-xs font-medium truncate min-w-0">
            {Badge}
          </span>

          <div className="flex items-center gap-2 shrink-0">
            {DemoUrl && (
              <Link
                to={DemoUrl}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#090A0F] font-semibold text-xs transition-[background-color,transform] duration-150 active:scale-[0.98]"
              >
                <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                <span>Live Demo</span>
              </Link>
            )}

            <Link
              to={`/project/${Slug}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181B26] border border-white/10 hover:border-amber-400/45 text-[#F4F4F6] transition-[border-color,color,transform] duration-150 active:scale-[0.98]"
            >
              <span className="text-sm font-medium">Details</span>
              <ArrowRight
                className="w-4 h-4 text-[#B4B9C7] group-hover:text-[#F59E0B] transition-colors"
                strokeWidth={1.5}
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default CardProject;
