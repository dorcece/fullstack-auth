import React, { useEffect, useState } from "react";
import postsService from "../services/postsService";
import { Link } from "react-router-dom";

const PostsList = () => {
    const [posts, setPosts] = useState([]);

    const fetchPosts = async () => {
        const res = await postsService.getAll();
        setPosts(res.data);
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Yakin hapus post ini?")) return;

        try {
            await postsService.remove(id);
            fetchPosts(); // refresh list
        } catch (error) {
            alert("Gagal menghapus post");
        }
    };

    return (
        <div className="container mt-4">
            <h3>Posts</h3>
            <Link className="btn btn-primary mb-3" to="/posts/create">+ Create Post</Link>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Judul</th>
                        <th>Konten</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((post, i) => (
                        <tr key={post.id}>
                            <td>{i+1}</td>
                            <td>{post.title}</td>
                            <td>{post.content}</td>
                            <td>
                                <Link 
                                    to={`/posts/edit/${post.id}`} 
                                    className="btn btn-warning btn-sm me-2"
                                >
                                    Edit
                                </Link>

                                <button 
                                    onClick={() => handleDelete(post.id)}
                                    className="btn btn-danger btn-sm"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PostsList;
