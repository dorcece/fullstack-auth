import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import itemService from "../services/itemService";

const ItemEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [stock, setStock] = useState("");

  const fetchItem = async () => {
    try {
      const res = await itemService.getItemById(id);
      setName(res.data.name);
      setStock(res.data.stock);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchItem();
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await itemService.updateItem(id, { name, stock });
      navigate("/items");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Item</h2>

      <form onSubmit={handleUpdate}>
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

        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
};

export default ItemEdit;
