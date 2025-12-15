import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faCircleXmark, faEdit} from "@fortawesome/free-regular-svg-icons";
import {useState} from "react";

const API = process.env.REACT_APP_API_PATH;

function Comment({comment, user, onUpdateComments}) {
    const [editingCommentId, setEditingCommentId] = useState(null);
    const [editingContent, setEditingContent] = useState("");
    return (<div key={comment.id} style={{marginBottom: 8}}>
        {user && user.id === comment.user_id && (
            <FontAwesomeIcon
                icon={faEdit}
                style={{cursor: "pointer", marginRight: 6}}
                onClick={() => {
                    setEditingCommentId(comment.id);
                    setEditingContent(comment.content);
                }}
            />
        )}
        {user && user.role === "admin" && (
            <>
                <FontAwesomeIcon
                    icon={faCircleXmark}
                    style={{cursor: "pointer", marginRight: 6}}
                    onClick={() => deleteComment(comment)}
                />
            </>
        )}

        <b>{comment.author}</b>:

        {editingCommentId === comment.id ? (
            <>
                <input
                    value={editingContent}
                    onChange={e => setEditingContent(e.target.value)}
                    style={{marginLeft: 6}}
                />
                <button onClick={() => updateComment(comment)}>Save</button>
                <button onClick={() => setEditingCommentId(null)}>Cancel</button>
            </>
        ) : (
            <> {comment.content}</>
        )}
    </div>)

    function deleteComment(comment) {
        if (!comment) return;
        fetch(`${API}/comments/${comment.id}`, {
            method: "DELETE",
            credentials: "include",
        })
            .then(res => res.json())
            .then(() => {
                onUpdateComments()
            });
    }

    function updateComment(comment) {
        fetch(`${API}/comments/${comment.id}`, {
            method: "PUT",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({content: editingContent})
        })
            .then(res => {
                if (!res.ok) throw new Error();
                onUpdateComments();
                setEditingCommentId(null);
                setEditingContent("");
            })
            .catch(() => alert("Failed to update comment"));
    }
}

export default Comment;