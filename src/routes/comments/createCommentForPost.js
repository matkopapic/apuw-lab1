const db = require("../../database/database");

/**
 * @openapi
 * /api/posts/{id}/comments:
 *   post:
 *     summary: Create a comment
 *     description: Adds a new comment to a post by the authenticated user.
 *     tags:
 *       - Comments
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       401:
 *         description: User is not authenticated
 *       404:
 *         description: Post not found
 */
async function createCommentForPost(req, res) {
    const {content} = req.body;

    db.run(
        "INSERT INTO comments (post_id, user_id, content) VALUES (?, ?, ?)",
        [req.params.id, req.session.userId, content],
        function (err) {
            if (err) { return res.status(404).json({ error: "Post not found" }) }
            res.status(201).json({id: this.lastID, content});
        }
    );
}

module.exports = createCommentForPost;