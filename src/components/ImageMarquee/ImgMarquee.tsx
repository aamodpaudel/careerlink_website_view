import React from "react";
interface imageMarqueePropsType {
  images: imageType[];
}
interface imageType {
  src: string;
  alt: string;
}

const ImgMarquee: React.FC<imageMarqueePropsType> = ({ images }) => {
  return (
    <div className="relative flex overflow-x-hidden">
      <div className="flex flex-row py-12 animate-marquee">
        {images.map((image, index) => {
          return (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              className="h-12 md:h-16 px-4 overflow-auto md:overflow-visible"
            />
          );
        })}
      </div>

      <div className="flex flex-row absolute top-0 py-12 animate-marquee2">
        {images.map((image, index) => {
          return (
            <img
              key={index}
              src={image.src}
              alt={image.alt}
              className="h-12 md:h-16 px-4 overflow-auto md:overflow-visible"
            />
          );
        })}
      </div>
    </div>
  );
};

export { ImgMarquee };
