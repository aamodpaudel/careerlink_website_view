import ImgGallery from "@/components/imgGallery";
import React from "react";
export const orgImages = [
  {
    src: "/images/cosmic.png",
    alt: "sdg",
  },
  {
    src: "/images/star.png",
    alt: "star",
  },
  {
    src: "/images/ioe.png",
    alt: "ioe",
  },
];
export default function OrganizationSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto md:px-6">
        <h2 className="text-left md:text-center text-3xl font-bold tracking-tighter sm:text-4xl xl:text-5xl/none mb-2 md:mb-6 max-w-4xl mx-auto md:p-4">
          Trusted by <span className="text-pink-600">Organizations </span>
        </h2>
        <p className="max-w-5xl text-left md:text-center text-muted-foreground text-lg md:text-xl md:mb-16 mx-auto">
          Empowering visionary companies to pioneer the future of their industries
        </p>
        <div className="flex items-center justify-center">
          <ImgGallery images={orgImages} />
        </div>
      </div>
    </section>
  );
}
