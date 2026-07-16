import client from "./client";

export const placeOrder = (payload) => client.post("/orders", payload).then(r => r.data);
export const getMyOrders = () => client.get("/orders").then(r => r.data);
export const getOrder = (id) => client.get(`/orders/${id}`).then(r => r.data);
export const updateOrderStatus = (id, status) => client.patch(`/orders/${id}/status`, { status }).then(r => r.data);
