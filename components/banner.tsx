import { ArrowRight, X } from "lucide-react";

type BannerProps = {
  onClose: () => void;
  onClick: () => void;
  title: string;
  subtitle: string;
  mobileTitle?: string;
  mobileSubtitle?: string;
};

const Banner: React.FC<BannerProps> = ({
  onClose,
  onClick,
  title,
  subtitle,
  mobileTitle,
  mobileSubtitle,
}) => {
  return (
    <div
      className="relative block md:absolute md:top-24 md:left-1/2 md:-translate-x-1/2 z-50 w-[95%] max-w-5xl cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between gap-4 border border-[#db2777]/50 ring-1 ring-[#db2777]/20 shadow-[0_0_12px_0_rgba(219,39,119,0.15)] backdrop-blur-sm rounded-xl px-4 py-3 bg-background/80 hover:ring-[#db2777]/40 hover:shadow-[0_0_18px_0_rgba(219,39,119,0.25)] transition-all duration-200">
        {/* Left: label + text */}
        <div className="flex items-start gap-3 min-w-0">
          <span className="hidden sm:inline-flex flex-shrink-0 mt-0.5 text-[10px] font-semibold tracking-widest uppercase text-[#db2777] border border-[#db2777]/40 rounded px-1.5 py-0.5">
            New
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-sm text-foreground leading-snug">
              {title}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-snug">
              {subtitle}
            </p>
          </div>
        </div>

        {/* Right: CTA + close */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-sm font-medium text-[#db2777] flex items-center gap-1 hover:underline whitespace-nowrap">
            Learn more <ArrowRight className="w-3.5 h-3.5" />
          </span>
          <button
            className="text-muted-foreground hover:text-foreground transition-colors"
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
