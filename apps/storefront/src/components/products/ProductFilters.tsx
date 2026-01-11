"use client";

import { useRouter, useSearchParams } from "next/navigation";

export default function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Size</h3>
        <div className="space-y-2">
          {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
            <label key={size} className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                onChange={(e) =>
                  handleFilterChange("size", e.target.checked ? size : "")
                }
              />
              <span className="text-sm">{size}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Fit</h3>
        <div className="space-y-2">
          {["Regular", "Oversized", "Slim"].map((fit) => (
            <label key={fit} className="flex items-center">
              <input
                type="radio"
                name="fit"
                className="mr-2"
                onChange={() => handleFilterChange("fit", fit.toLowerCase())}
              />
              <span className="text-sm">{fit}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Sort By</h3>
        <select
          className="w-full border rounded-md px-3 py-2 text-sm"
          onChange={(e) => handleFilterChange("sort", e.target.value)}
        >
          <option value="">Default</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </div>
  );
}
