import React, { useEffect, useState } from 'react';
import './Comments.css'; // Bach n-zowqo l-comments

export default function Comments() {
    const [comments, setComments] = useState([]); // Bedelha l-array [] machi string khawi ""
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Zdna [] f l-lakher bach may-b9ach i-renderi dima
        fetch('https://jsonplaceholder.typicode.com/comments?_limit=10') // Zdna limit bach may-jibhch 500 comment
            .then(res => res.json())
            .then(data => {
                setComments(data);
                setLoading(false);
            })
            .catch(err => console.error("Error fetching comments:", err));
    }, []);

    if (loading) {
        return <div className="loading">Chargement des avis...</div>;
    }

    return (
        <div className="comments-section">
            <h2 className="section-title">Avis de nos clients</h2>
            <div className="comments-grid">
                {comments.map((comment) => (
                    <div key={comment.id} className="comment-card">
                        <div className="user-info">
                            <div className="user-avatar">
                                {comment.email[0].toUpperCase()}
                            </div>
                            <div>
                                <h4>{comment.name.substring(0, 20)}...</h4>
                                <p className="user-email">{comment.email}</p>
                            </div>
                        </div>
                        <p className="comment-text">"{comment.body}"</p>
                        <div className="rating">
                            ⭐⭐⭐⭐⭐
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}