const db = require("../../database/database");

/**
 * @openapi
 * /api/posts/{id}:
 *   put:
 *     summary: Update a post
 *     description: Updates the title and content of a post owned by the authenticated user.
 *     tags:
 *       - Posts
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
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Post updated successfully
 *       401:
 *         description: User is not authenticated
 *       403:
 *         description: User does not own the post
 *       404:
 *         description: Post not found
 */
async function updatePost(req, res) {
    const {title, content} = req.body;

    db.run(
        `
            UPDATE posts
            SET title = ?,
                content = ?
            WHERE id = ?
              AND user_id = ?
        `,
        [title, content, req.params.id, req.session.userId],
        function (err) {
            if (err) { return res.status(404).json({ error: "Post not found" }) }
            if (this.changes === 0)
                return res.status(403).json({error: "Not allowed"});
            res.json({success: true});
        }
    );
}

module.exports = updatePost;