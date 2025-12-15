const db = require("../../database/database");

/**
 * @openapi
 * /api/posts/{id}/comments:
 *   get:
 *     summary: Get comments for a post
 *     description: Returns all comments for a specific post.
 *     tags:
 *       - Comments
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of comments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   content:
 *                     type: string
 *                   author:
 *                     type: string
 */
async function getCommentsForPost(req, res) {
    db.all(
        `
            SELECT comments.*, users.email AS author
            FROM comments
                     JOIN users ON comments.user_id = users.id
            WHERE post_id = ?
        `,
        [req.params.id],
        (err, rows) => res.json(rows)
    );
}

module.exports = getCommentsForPost;