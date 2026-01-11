import Image from "next/image";
import Link from "next/link";
import { getStrapiMedia } from "@/lib/utils";

interface HeroBlockProps {
  data: {
    heading: string;
    subheading?: string;
    backgroundImage: any;
    ctaText?: string;
    ctaLink?: string;
    textPosition: "left" | "center" | "right";
  };
}

export default function HeroBlock({ data }: HeroBlockProps) {
  const imageUrl = getStrapiMedia(data.backgroundImage?.data?.attributes?.url);
  const textAlign =
    data.textPosition === "center"
      ? "text-center"
      : data.textPosition === "right"
      ? "text-right"
      : "text-left";
  const justifyContent =
    data.textPosition === "center"
      ? "justify-center"
      : data.textPosition === "right"
      ? "justify-end"
      : "justify-start";

  return (
    <section className="relative h-[600px] flex items-center">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={data.heading}
          fill
          className="object-cover"
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/40" />

      <div
        className={`container mx-auto px-4 relative z-10 flex ${justifyContent}`}
      >
        <div className={`max-w-2xl ${textAlign}`}>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            {data.heading}
          </h1>
          {data.subheading && (
            <p className="text-xl md:text-2xl text-white/90 mb-8">
              {data.subheading}
            </p>
          )}
          {data.ctaText && data.ctaLink && (
            <Link
              href={data.ctaLink}
              className="inline-block bg-white text-black px-8 py-4 rounded-md font-semibold hover:bg-white/90 transition"
            >
              {data.ctaText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
