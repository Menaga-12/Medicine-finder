import client from "./client";

export const getAnalytics = () => client.get("/admin/analytics").then(r => r.data);
export const getAllUsers = () => client.get("/admin/users").then(r => r.data);
export const getAllOrders = () => client.get("/admin/orders").then(r => r.data);
export const createMedicine = (payload) => client.post("/medicines", payload).then(r => r.data);
export const updateMedicine = (id, payload) => client.put(`/medicines/${id}`, payload).then(r => r.data);
export const deleteMedicine = (id) => client.delete(`/medicines/${id}`).then(r => r.data);
