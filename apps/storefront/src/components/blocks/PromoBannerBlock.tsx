import Link from "next/link";

interface PromoBannerBlockProps {
  data: {
    text: string;
    backgroundColor: string;
    textColor: string;
    ctaText?: string;
    ctaLink?: string;
  };
}

export default function PromoBannerBlock({ data }: PromoBannerBlockProps) {
  return (
    <section
      className="py-4"
      style={{
        backgroundColor: data.backgroundColor,
        color: data.textColor,
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <p className="font-medium">{data.text}</p>
          {data.ctaText && data.ctaLink && (
            <Link
              href={data.ctaLink}
              className="underline font-semibold hover:opacity-80"
            >
              {data.ctaText}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
