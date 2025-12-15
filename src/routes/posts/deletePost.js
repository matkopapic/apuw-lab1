const db = require("../../database/database");

/**
 * @openapi
 * /api/posts/{id}:
 *   delete:
 *     summary: Delete a post
 *     description: Deletes a post owned by the authenticated user.
 *     tags:
 *       - Posts
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Post deleted successfully
 *       401:
 *         description: User is not authenticated
 *       403:
 *         description: User does not own the post
 *       404:
 *         description: Post not found
 */
async function deletePost(req, res) {
    db.run(
        "DELETE FROM posts WHERE id = ?",
        [req.params.id],
        function (err) {
            if (err) { return res.status(404).json({ error: "Post not found" }) }
            if (this.changes === 0)
                return res.status(403).json({error: "Not allowed"});
            res.json({success: true});
        }
    );
}

module.exports = deletePost;