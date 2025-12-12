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

export const getAllCarts = async () => {
  try {
    const res = await fetch("https://dummyjson.com/carts", {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch carts");
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch carts error:", err);
    throw err;
  }
};

export const fetchCart = async (cartId = 1) => {
  try {
    const res = await fetch(`https://dummyjson.com/carts/${cartId}`, {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch cart");
    }

    const result = await res.json();
    return result;
  } catch (err) {
    console.error("Fetch cart error:", err);
    throw err;
  }
};

export const getCartsByUser = async (userId) => {
  try {
    const res = await fetch(`https://dummyjson.com/carts/user/${userId}`, {
      method: "GET",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch user carts");
    }

    return await res.json();
  } catch (err) {
    console.error("Fetch user carts error:", err);
    throw err;
  }
};

export const removeFromCart = async (id) => {
  try {
    const res = await fetch(`https://dummyjson.com/carts/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Failed to remove from cart");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
};

export const updateCart = async (cartId, userId, products, merge = false) => {
  try {
    const res = await fetch(`https://dummyjson.com/carts/${cartId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        products,
        merge,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to update cart");
    }

    return await res.json();
  } catch (error) {
    console.error("Error updating cart:", error);
    throw error;
  }
};

export const addToCart = async (userId, products) => {
  // console.log("userid received", userId, products);
  try {
    const res = await fetch("https://dummyjson.com/carts/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        products,
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to add to cart");
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Error adding to cart:", error);
    throw error;
  }
};
