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
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 p-4">
      {images.map((image, index) => (
        <div key={index} className="flex justify-center items-center">
          <Image
            src={image.src}
            alt={image.alt}
            className="w-full"
            width={250}
            height={200}
          />
        </div>
      ))}
    </div>
  );
};

export default ImgGallery;
