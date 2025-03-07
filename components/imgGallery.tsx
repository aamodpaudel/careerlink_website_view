import React from "react";
import Image from "next/image";

interface ImagePropsType {
  images: ImageType[];
}

interface ImageType {
  src: string;
  alt: string;
}

const ImgGallery: React.FC<ImagePropsType> = ({ images }) => {
  return (
    <div className="flex items-center md:justify-center gap-8 flex-wrap pt-4">
      {images.map((image, index) => (
        <div key={index} className="">
          <Image
            src={image.src}
            alt={image.alt}
            className="w-auto h-10 md:h-13"
            width={300}
            height={200}
          />
        </div>
      ))}
    </div>
  );
};

export default ImgGallery;
