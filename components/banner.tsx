import { Zap, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
      className="relative block md:absolute md:top-24 md:left-1/2 md:transform md:-translate-x-1/2 z-50 rounded-2xl bg-gradient-to-r from-pink-600 to-purple-600 text-white py-4 px-4 cursor-pointer hover:from-pink-700 hover:to-purple-700 transition-all duration-300 w-[95%] max-w-7xl shadow-lg"
      onClick={onClick}
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center space-y-2 md:space-y-0 md:space-x-4 w-full">
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-yellow-300 animate-pulse" />
            <Badge className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 font-bold">
              LIMITED TIME
            </Badge>
          </div>

          <div className="hidden md:block">
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-sm opacity-90">{subtitle}</p>
          </div>

          <div className="md:hidden">
            <h3 className="font-bold text-base">{mobileTitle || title}</h3>
            <p className="text-xs opacity-90">{mobileSubtitle || subtitle}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 self-end md:self-auto">
          <Button
            variant="secondary"
            size="sm"
            className="bg-white text-pink-600 hover:bg-gray-100 font-semibold hidden md:inline-flex"
          >
            Learn More
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
         
          {/* <Button
            variant="ghost"
            size="sm"
            className="absolute top-2 right-2 text-white hover:bg-white/20 p-1"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            <X className="h-4 w-4" />
          </Button> */}
        </div>
      </div>
    </div>
  );
};

export default Banner;
