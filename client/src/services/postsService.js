import axios from "axios";

const API_URL = "http://localhost:3001/posts";

// FIX: Token diambil dari localStorage.user
const getToken = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.token || "";
};

// GET semua post
const getAll = () => axios.get(API_URL);

// GET by ID
const getById = (id) => axios.get(`${API_URL}/${id}`);

// CREATE post
const create = (data) =>
  axios.post(API_URL, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

// UPDATE
const update = (id, data) =>
  axios.put(`${API_URL}/${id}`, data, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

// DELETE
const remove = (id) =>
  axios.delete(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

export default {
  getAll,
  getById,
  create,
  update,
  remove,
};
