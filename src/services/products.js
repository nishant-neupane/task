export const products = async (limit = 30) => {
  try {
    const res = await fetch(`https://dummyjson.com/products?limit=${limit}`, {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch products");
    }

    const result = await res.json();
    return result;
  } catch (err) {
    console.error("Fetch products error:", err);
    throw err;
  }
};

export const individualProduct = async (id) => {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch product");
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch product error:", err);
    throw err;
  }
};

export const getCategories = async () => {
  try {
    const res = await fetch("https://dummyjson.com/products/categories", {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch categories");
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch categories error:", err);
    throw err;
  }
};