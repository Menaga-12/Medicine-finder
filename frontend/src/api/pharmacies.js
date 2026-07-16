import client from "./client";

export const getPharmacies = () => client.get("/pharmacies").then(r => r.data);
export const getPharmacy = (id) => client.get(`/pharmacies/${id}`).then(r => r.data);
export const getPharmacyInventory = (id) => client.get(`/pharmacies/${id}/inventory`).then(r => r.data);
export const updateInventoryItem = (pharmacyId, medicineId, data) =>
  client.put(`/pharmacies/${pharmacyId}/inventory/${medicineId}`, data).then(r => r.data);
export const getPharmacyOrders = (id) => client.get(`/pharmacies/${id}/orders`).then(r => r.data);
