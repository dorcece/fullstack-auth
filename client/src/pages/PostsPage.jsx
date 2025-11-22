import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import postService from "../services/postsService";

export default function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  const loadPosts = async () => {
    try {
      const res = await postService.getAll();
      setPosts(res.data);
    } catch {
      setError("Gagal memuat data posts");
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="container py-4">
      <h2>Daftar Post</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <Link to="/posts/create" className="btn btn-primary mb-3">
        Buat Post Baru
      </Link>

      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Judul</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <tr>
              <td colSpan="3">Belum ada post.</td>
            </tr>
          ) : (
            posts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>
                  <Link
                    to={`/posts/edit/${p.id}`}
                    className="btn btn-warning btn-sm mx-1"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
