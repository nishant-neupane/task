export const fetchUsers = async (id) => {
  try {
    const res = await fetch(
      `https://dummyjson.com/users/${id}
`,
      {
        method: "GET",
      }
    );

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
