import client from "./client";

export const getMedicines = (q = "") => client.get("/medicines", { params: { q } }).then(r => r.data);
export const getMedicine = (id) => client.get(`/medicines/${id}`).then(r => r.data);
export const getPharmaciesForMedicine = (id) => client.get(`/medicines/${id}/pharmacies`).then(r => r.data);
