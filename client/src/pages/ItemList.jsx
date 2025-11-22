import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import itemService from "../services/itemService";

const ItemList = () => {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    try {
      const res = await itemService.getItems();
      setItems(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus item?")) return;
    try {
      await itemService.deleteItem(id);
      fetchItems();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Daftar Item</h2>
      <Link to="/items/create" className="btn btn-primary mb-3">Tambah Item</Link>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Nama Item</th>
            <th>Stock</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center">Belum ada item</td>
            </tr>
          )}

          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.stock}</td>
              <td>
                <Link className="btn btn-warning btn-sm me-2" to={`/items/edit/${item.id}`}>
                  Edit
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(item.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ItemList;
