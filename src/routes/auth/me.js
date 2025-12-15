const db = require("../../database/database");

/**
 * @openapi
 * /api/me:
 *   get:
 *     summary: Get currently logged in user
 *     description: Returns info for user associated with the given session id
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: User object
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   example: 1
 *                 email:
 *                   type: string
 *                   example: user@example.com
 *                 role:
 *                   type: string
 *                   example: user
 *       401:
 *         description: User is not logged in
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
async function me(req, res) {
    db.get(
        "SELECT * FROM users WHERE id = ?",
        [req.session.userId],
        async (err, user) => {
            if (!user) return res.status(401).json({error: "Not logged in"});

            res.json({id: user.id, email: user.email, role: user.role});
        }
    );
}

module.exports = me;