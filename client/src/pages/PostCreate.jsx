import { useState } from "react";
import { useNavigate } from "react-router-dom";
import postService from "../services/postsService";

export default function PostCreate() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await postService.create({ title, content });
      alert("Post berhasil dibuat!");
      navigate("/posts");
    } catch {
      alert("Gagal membuat post");
    }
  };

  return (
    <div className="container py-4">
      <h2>Buat Post Baru</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Judul</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label>Isi Konten</label>
          <textarea
            className="form-control"
            rows="5"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          ></textarea>
        </div>

        <button className="btn btn-primary">Simpan</button>
      </form>
    </div>
  );
}
