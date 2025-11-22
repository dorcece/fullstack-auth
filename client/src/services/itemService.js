import axios from "axios";

const API = "http://localhost:3000/items";

export default {
  getItems: () => axios.get(API),
  getItemById: (id) => axios.get(`${API}/${id}`),
  createItem: (data) => axios.post(API, data),
  updateItem: (id, data) => axios.put(`${API}/${id}`, data),
  deleteItem: (id) => axios.delete(`${API}/${id}`)
};
