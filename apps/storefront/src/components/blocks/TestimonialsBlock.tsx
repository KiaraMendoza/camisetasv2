import { Star } from "lucide-react";

interface TestimonialsBlockProps {
  data: {
    title: string;
    testimonials: Array<{
      customerName: string;
      rating: number;
      content: string;
    }>;
  };
}

export default function TestimonialsBlock({ data }: TestimonialsBlockProps) {
  return (
    <section className="py-16 bg-muted/40">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">{data.title}</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.testimonials?.map((testimonial, index) => (
            <div key={index} className="bg-background p-6 rounded-lg shadow-sm">
              <div className="flex mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">
                {testimonial.content}
              </p>
              <p className="font-semibold">{testimonial.customerName}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
