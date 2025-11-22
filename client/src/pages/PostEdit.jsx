import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import postService from "../services/postsService";

const PostsEdit = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            const res = await postsService.getById(id);
            setTitle(res.data.title);
            setContent(res.data.content);
        };
        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await postsService.update(id, { title, content });
            navigate("/posts");
        } catch (error) {
            alert("Gagal update post");
        }
    };

    return (
        <div className="container mt-4">
            <h3>Edit Post</h3>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label>Title</label>
                    <input 
                        type="text" 
                        className="form-control"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label>Content</label>
                    <textarea 
                        className="form-control"
                        value={content}
                        onChange={e => setContent(e.target.value)}
                    ></textarea>
                </div>

                <button className="btn btn-primary">Update</button>
            </form>
        </div>
    );
};

export default PostsEdit;
