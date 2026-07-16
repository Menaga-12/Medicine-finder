import client from "./client";

export const getWishlist = () => client.get("/wishlist").then(r => r.data);
export const addToWishlist = (medicine_id) => client.post("/wishlist", { medicine_id }).then(r => r.data);
export const removeFromWishlist = (medicineId) => client.delete(`/wishlist/${medicineId}`).then(r => r.data);
