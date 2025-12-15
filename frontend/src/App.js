import {useEffect, useState} from "react";
import Post from "./components/Post";

const API = process.env.REACT_APP_API_PATH;

function App() {
    const [posts, setPosts] = useState([]);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [user, setUser] = useState(null);

    const [newTitle, setNewTitle] = useState("");
    const [newContent, setNewContent] = useState("");


    useEffect(() => {
        fetchPosts()
    }, []);

    function fetchPosts() {
        fetch(`${API}/posts`, {credentials: "include"})
            .then(res => res.json())
            .then(setPosts);
    }

    useEffect(() => {
        fetch(`${API}/me`, {
            credentials: "include"
        })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(user => {
                setUser(user);
            })
            .catch(() => {
                setUser(null);
            });
    }, []);

    function login() {
        fetch(`${API}/login`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({email, password})
        })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            }).then(user => {
            setUser(user);
        }).catch(() => alert("Login failed"));
    }

    function signup() {
        fetch(`${API}/signup`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({email, password})
        })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            }).then(user => {
            setUser(user);
        }).catch(() => alert("Login failed"));
    }

    function logout() {
        fetch(`${API}/logout`, {
            method: "POST",
            credentials: "include"
        }).then(() => {
            setUser(null);
        });
    }

    function createPost() {
        if (!newTitle || !newContent) return;

        fetch(`${API}/posts`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify({
                title: newTitle,
                content: newContent
            })
        })
            .then(res => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then(post => {
                post["author"] = user.email;
                setPosts([post, ...posts]);
                setNewTitle("");
                setNewContent("");
            })
            .catch(() => alert("Failed to create post"));
    }

    return (
        <div style={{padding: 20, maxWidth: 800, margin: "auto"}}>
            <h1>Posts</h1>

            {!user ? (
                <div>
                    <input
                        placeholder="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                    <button onClick={login}>Login</button>
                    <button onClick={signup}>Signup</button>
                </div>
            ) : (
                <button onClick={logout}>Logout</button>
            )}

            <hr/>

            {user && (
                <div style={{marginBottom: 20}}>
                    <h3>Create new post</h3>
                    <input
                        placeholder="Title"
                        value={newTitle}
                        onChange={e => setNewTitle(e.target.value)}
                        style={{width: "100%", marginBottom: 5}}
                    />
                    <textarea
                        placeholder="Content"
                        value={newContent}
                        onChange={e => setNewContent(e.target.value)}
                        style={{width: "100%", height: 80}}
                    />
                    <button onClick={createPost}>Post</button>
                    <hr/>
                </div>
            )}

            {posts.map(post => (
                <Post
                    key={post.id}
                    post={post}
                    user={user}
                    onUpdatePosts={() => fetchPosts()}
                />
            ))}

        </div>
    );
}

export default App;