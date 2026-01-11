import Medusa from "@medusajs/medusa-js";

const MEDUSA_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL || "http://localhost:9000";

export const medusaClient = new Medusa({
  baseUrl: MEDUSA_URL,
  maxRetries: 3,
});

export async function getProducts(params?: any) {
  try {
    const response = await medusaClient.products.list(params);
    return response;
  } catch (error) {
    console.error("Error fetching products:", error);
    return null;
  }
}

export async function getProductByHandle(handle: string) {
  try {
    const response = await medusaClient.products.list({ handle });
    return response.products?.[0] || null;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function getProductById(id: string) {
  try {
    const response = await medusaClient.products.retrieve(id);
    return response.product;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
}

export async function createCart(regionId?: string) {
  try {
    const response = await medusaClient.carts.create({
      region_id: regionId,
    });
    return response.cart;
  } catch (error) {
    console.error("Error creating cart:", error);
    return null;
  }
}

export async function getCart(cartId: string) {
  try {
    const response = await medusaClient.carts.retrieve(cartId);
    return response.cart;
  } catch (error) {
    console.error("Error fetching cart:", error);
    return null;
  }
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity: number
) {
  try {
    const response = await medusaClient.carts.lineItems.create(cartId, {
      variant_id: variantId,
      quantity,
    });
    return response.cart;
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
}

export async function updateLineItem(
  cartId: string,
  lineItemId: string,
  quantity: number
) {
  try {
    const response = await medusaClient.carts.lineItems.update(
      cartId,
      lineItemId,
      {
        quantity,
      }
    );
    return response.cart;
  } catch (error) {
    console.error("Error updating line item:", error);
    throw error;
  }
}

export async function removeLineItem(cartId: string, lineItemId: string) {
  try {
    const response = await medusaClient.carts.lineItems.delete(
      cartId,
      lineItemId
    );
    return response.cart;
  } catch (error) {
    console.error("Error removing line item:", error);
    throw error;
  }
}

export async function completeCart(cartId: string) {
  try {
    const response = await medusaClient.carts.complete(cartId);
    return response;
  } catch (error) {
    console.error("Error completing cart:", error);
    throw error;
  }
}

export async function getRegions() {
  try {
    const response = await medusaClient.regions.list();
    return response.regions;
  } catch (error) {
    console.error("Error fetching regions:", error);
    return [];
  }
}
