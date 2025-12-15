const db = require("../../database/database")

/**
 * @openapi
 * /api/posts:
 *   get:
 *     summary: Get all posts
 *     description: Returns a list of all posts with their authors.
 *     tags:
 *       - Posts
 *     responses:
 *       200:
 *         description: List of posts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   title:
 *                     type: string
 *                   content:
 *                     type: string
 *                   author:
 *                     type: string
 */
async function getPosts(req, res) {
    db.all(
        `
            SELECT posts.*, users.email AS author
            FROM posts
                     JOIN users ON posts.user_id = users.id
            ORDER BY created_at DESC
        `,
        (err, rows) => {
            res.json(rows);
        }
    );
}

module.exports = getPosts;