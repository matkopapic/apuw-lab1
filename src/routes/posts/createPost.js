const db = require("../../database/database");

/**
 * @openapi
 * /api/posts:
 *   post:
 *     summary: Create a new post
 *     description: Creates a new post for the authenticated user.
 *     tags:
 *       - Posts
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Post created successfully
 *       401:
 *         description: User is not authenticated
 */
async function createPost(req, res) {
    const {title, content} = req.body;

    db.run(
        "INSERT INTO posts (user_id, title, content) VALUES (?, ?, ?)",
        [req.session.userId, title, content],
        function () {
            res.status(201).json({id: this.lastID, title, content});
        }
    );
}

module.exports = createPost