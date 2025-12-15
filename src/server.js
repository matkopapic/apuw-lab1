const express = require("express");
const session = require("express-session");
const cors = require("cors");
require('dotenv').config()

const db = require("./database/database")

const app = express();
const port = process.env.PORT || 5000;

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const adminEmails = require("./config/adminConfig");

const options = {
    failOnErrors: false,
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API Documentation",
            version: "1.0.0",
        },
    },
    apis: ["./src/routes/**/*.js"],
};

const openapiSpecification = swaggerJsdoc(options);

app.use(express.json());
app.use(cors({ origin: "http://localhost:3000", credentials: true }));

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false
    })
);

function requireAuth(req, res, next) {
    if (!req.session.userId) {
        return res.status(401).json({error: "Unauthorized"});
    }
    next();
}

function requireAdmin(req, res, next) {
    if (!req.session.userId) return res.status(401).json({ error: "Not logged in" });

    db.get("SELECT * FROM users WHERE id = ?", [req.session.userId], (err, user) => {
        if (err || !user) return res.status(401).json({ error: "User not found" });
        if (!adminEmails.includes(user.email)) return res.status(403).json({ error: "Admin only" });
        if (user.role !== "admin") db.run("UPDATE users SET role = 'admin' WHERE id = ?", [req.session.userId], {})

        next();
    });
}


app.post("/api/signup", require("./routes/auth/signup"));
app.post("/api/login", require("./routes/auth/login"));
app.post("/api/logout", require("./routes/auth/logout"));
app.get("/api/me", require("./routes/auth/me"));

app.get("/api/posts", require("./routes/posts/getPosts"));
app.post("/api/posts", requireAuth, require("./routes/posts/createPost"));
app.put("/api/posts/:id", requireAuth, require("./routes/posts/updatePost"));
app.delete("/api/posts/:id", requireAuth, requireAdmin, require("./routes/posts/deletePost"));

app.get("/api/posts/:id/comments", require("./routes/comments/getCommentsForPost"));
app.post("/api/posts/:id/comments", requireAuth, require("./routes/comments/createCommentForPost"));
app.put("/api/comments/:id", requireAuth, require("./routes/comments/updateComment"));
app.delete("/api/comments/:id", requireAuth, requireAdmin, require("./routes/comments/deleteComment"));

app.use("/", swaggerUi.serve, swaggerUi.setup(openapiSpecification));

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

module.exports = app;
