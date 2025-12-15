import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faComment, faCircleXmark, faEdit} from '@fortawesome/free-regular-svg-icons'
import {useState} from "react";
import Comment from "./Comment";

const API = process.env.REACT_APP_API_PATH;

function Post({post, user, onUpdatePosts}) {
    const [comments, setComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState("");
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(post.title);
    const [content, setContent] = useState(post.content);
    return (
        <div
            key={post.id}
            style={{
                border: "1px solid #ccc",
                padding: 10,
                marginBottom: 10
            }}
        >
            {user && user.id === post.user_id && (
                <FontAwesomeIcon
                    icon={faEdit}
                    style={{cursor: "pointer", marginRight: 8}}
                    onClick={() => setEditing(true)}
                />
            )}

            {user && user.role === "admin" && (
                    <FontAwesomeIcon
                        icon={faCircleXmark}
                        style={{cursor: "pointer"}}
                        onClick={() => deletePost()}
                    />
            )}

            {editing ? (
                <>
                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        style={{width: "100%", marginBottom: 6}}
                    />
                    <textarea
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        style={{width: "100%", height: 80}}
                    />
                    <button onClick={save}>Save</button>
                    <button onClick={cancel}>Cancel</button>
                </>
            ) : (
                <>
                    <h3>{post.title}</h3>
                    <p>{post.content}</p>
                    <small>by {post.author}</small>
                </>
            )}
            {showComments ? (
                <FontAwesomeIcon icon={faCircleXmark} onClick={() => setShowComments(false)}/>
            ) : <FontAwesomeIcon icon={faComment} onClick={() => loadComments(post)}/>
            }
            {showComments && (
                <>
                    <h2>Comments</h2>

                    {comments.map(comment => (
                        <Comment
                            comment={comment}
                            key={comment.id}
                            user={user}
                            onUpdateComments={() => loadComments(post)}
                        />
                    ))}

                    {user && (
                        <div>
                            <input
                                placeholder="Write a comment..."
                                value={commentText}
                                onChange={e => setCommentText(e.target.value)}
                            />
                            <button onClick={addComment}>Post</button>
                        </div>
                    )}
                </>
            )}
        </div>
    );

    function save() {
        fetch(`${API}/posts/${post.id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({content: content, title: title}),
        })
            .then(res => {
                if (!res.ok) throw new Error();
                onUpdatePosts();
                setEditing(false);
            })
            .catch(() => alert("Failed to update comment"));
        setEditing(false);
        onUpdatePosts();
    }

    function cancel() {
        setTitle(post.title);
        setContent(post.content);
        setEditing(false);
    }

    function deletePost() {
        if (!post) return;
        fetch(`${API}/posts/${post.id}`, {
            method: "DELETE",
            credentials: "include",
        })
            .then(res => res.json())
            .then(() => {
                onUpdatePosts()
            });
    }

    function loadComments(post) {
        setShowComments(true);
        fetch(`${API}/posts/${post.id}/comments`, {credentials: "include"})
            .then(res => res.json())
            .then(setComments);
    }

    function addComment() {
        if (!commentText) return;

        fetch(`${API}/posts/${post.id}/comments`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({content: commentText})
        })
            .then(res => res.json())
            .then(comment => {
                comment["author"] = user.email;
                comment["user_id"] = user.id;
                setComments([...comments, comment]);
                setCommentText("");
            });
    }
}

export default Post;