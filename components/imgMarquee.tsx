import React from "react";
import Image from "next/image";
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
            <Image
              key={index}
              src={image.src}
              alt={image.alt}
              className="h-10 md:h-14 w-auto px-4 overflow-auto md:overflow-visible"
              width={250}
              height={200}
            />
          );
        })}
      </div>

      <div className="flex flex-row absolute top-0 py-12 animate-marquee2">
        {images.map((image, index) => {
          return (
            <Image
              key={index}
              src={image.src}
              alt={image.alt}
              className="h-10 md:h-14 w-auto px-4 overflow-auto md:overflow-visible"
              width={250}
              height={200}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ImgMarquee;