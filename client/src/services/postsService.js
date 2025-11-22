import axios from "axios";

const API_URL = "http://localhost:3000/posts";

const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token || "";
};

const getAll = () => axios.get(API_URL);

const getById = (id) => axios.get(`${API_URL}/${id}`);

const create = (data) =>
  axios.post(API_URL, data, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

const update = (id, data) =>
  axios.put(`${API_URL}/${id}`, data, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

const remove = (id) =>
  axios.delete(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });

export default {
  getAll,
  getById,
  create,
  update,
  remove,
};
