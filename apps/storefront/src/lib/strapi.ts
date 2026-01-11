import axios from "axios";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

const strapiClient = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: STRAPI_API_TOKEN
    ? {
        Authorization: `Bearer ${STRAPI_API_TOKEN}`,
      }
    : {},
});

export async function getHomepage() {
  try {
    const response = await strapiClient.get("/homepage", {
      params: {
        populate: "deep",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching homepage:", error);
    return null;
  }
}

export async function getProductContent(medusaProductId: string) {
  try {
    const response = await strapiClient.get("/product-contents", {
      params: {
        filters: {
          medusaProductId: {
            $eq: medusaProductId,
          },
        },
        populate: "deep",
      },
    });
    return response.data?.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching product content:", error);
    return null;
  }
}

export async function getPage(slug: string) {
  try {
    const response = await strapiClient.get("/pages", {
      params: {
        filters: {
          slug: {
            $eq: slug,
          },
        },
        populate: "deep",
      },
    });
    return response.data?.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching page:", error);
    return null;
  }
}

export async function getSizeGuide(id: string) {
  try {
    const response = await strapiClient.get(`/size-guides/${id}`, {
      params: {
        populate: "deep",
      },
    });
    return response.data?.data || null;
  } catch (error) {
    console.error("Error fetching size guide:", error);
    return null;
  }
}
