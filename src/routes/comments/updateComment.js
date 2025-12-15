const db = require("../../database/database");

/**
 * @openapi
 * /api/comments/{id}:
 *   put:
 *     summary: Update a comment
 *     description: Updates a comment owned by the authenticated user.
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
 *             properties:
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *       401:
 *         description: User is not authenticated
 *       403:
 *         description: User does not own the comment
 *       404:
 *         description: Comment not found
 */
async function updateComment(req, res) {
    db.run(
        `
            UPDATE comments
            SET content = ?
            WHERE id = ?
              AND user_id = ?
        `,
        [req.body.content, req.params.id, req.session.userId],
        function (err) {
            if (err) { return res.status(404).json({ error: "Comment not found" }) }
            if (this.changes === 0)
                return res.status(403).json({error: "Not allowed"});
            res.json({success: true});
        }
    );
}

module.exports = updateComment;