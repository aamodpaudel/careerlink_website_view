import Image from "next/image";

interface SectionProps {
  title: string;
  highlightedTitle: string;
  text: string[];
  imageSrc: string;
  altText: string;
  reverseOrder?: boolean;
}

const Section = ({
  title,
  highlightedTitle,
  text,
  imageSrc,
  altText,
  reverseOrder = false,
}: SectionProps) => {
  return (
    <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center`}>

      <div className={reverseOrder ? "order-1 lg:order-2" : "order-1"}>
        <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={altText}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className={reverseOrder ? "order-2 lg:order-1" : "order-2"}>
        <div className="space-y-4">
          <h2 className="text-2xl md:text-3xl font-semibold">
            {title} <span className="text-pink-600">{highlightedTitle}</span>
          </h2>

          <div className="space-y-4">
            {text.map((paragraph, idx) => (
              <p key={idx} className="text-gray-600">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function EmpoweringSection() {
  return null;
}
