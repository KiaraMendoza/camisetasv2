import Image from "next/image";
import { getStrapiMedia } from "@/lib/utils";

interface ProductContentProps {
  content: any;
}

export default function ProductContent({ content }: ProductContentProps) {
  const attributes = content.attributes;

  return (
    <div className="space-y-12">
      {attributes.fabricDescription && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Fabric & Material</h2>
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: attributes.fabricDescription }}
          />
        </section>
      )}

      {attributes.careInstructions && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Care Instructions</h2>
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: attributes.careInstructions }}
          />
        </section>
      )}

      {attributes.features && attributes.features.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {attributes.features.map((feature: any, index: number) => (
              <div key={index} className="flex gap-4">
                {feature.icon && (
                  <span className="text-2xl">{feature.icon}</span>
                )}
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  {feature.description && (
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {attributes.lifestyleImages?.data &&
        attributes.lifestyleImages.data.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold mb-4">Lifestyle</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {attributes.lifestyleImages.data.map((image: any) => (
                <div
                  key={image.id}
                  className="aspect-square relative overflow-hidden rounded-lg"
                >
                  <Image
                    src={getStrapiMedia(image.attributes.url)}
                    alt="Lifestyle"
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
    </div>
  );
}
