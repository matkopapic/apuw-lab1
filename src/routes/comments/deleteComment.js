const db = require("../../database/database");

/**
 * @openapi
 * /api/comments/{id}:
 *   delete:
 *     summary: Delete a comment
 *     description: Deletes a comment owned by the authenticated user.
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
 *         description: Comment deleted successfully
 *       401:
 *         description: User is not authenticated
 *       403:
 *         description: User does not own the comment
 *       404:
 *         description: Comment not found
 */
async function deleteComment(req, res) {
    db.run(
        "DELETE FROM comments WHERE id = ?",
        [req.params.id],
        function (err) {
            if (err) { return res.status(404).json({ error: "Comment not found" }) }
            if (this.changes === 0)
                return res.status(403).json({error: "Not allowed"});
            res.json({success: true});
        }
    );
}

module.exports = deleteComment;