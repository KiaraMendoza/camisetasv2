"use client";

import { useState } from "react";
import toast from "react-hot-toast";

interface NewsletterBlockProps {
  data: {
    title: string;
    description?: string;
    placeholder: string;
    buttonText: string;
  };
}

export default function NewsletterBlock({ data }: NewsletterBlockProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Thanks for subscribing!");
    setEmail("");
    setLoading(false);
  };

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">{data.title}</h2>
          {data.description && (
            <p className="text-lg mb-8 opacity-90">{data.description}</p>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={data.placeholder}
              required
              className="flex-1 px-4 py-3 rounded-md text-foreground"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-3 bg-background text-foreground rounded-md font-semibold hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "..." : data.buttonText}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
