import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import itemService from "../services/itemService";

const ItemCreate = () => {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await itemService.createItem({
        name,
        stock: Number(stock)   // ← wajib biar aman
      });

      navigate("/items");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Tambah Item</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Nama Item</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Stock</label>
          <input
            type="number"
            className="form-control"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary">Simpan</button>
      </form>
    </div>
  );
};

export default ItemCreate;
