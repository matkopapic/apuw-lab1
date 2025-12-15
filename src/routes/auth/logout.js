/**
 * @openapi
 * /api/logout:
 *   post:
 *     summary: Log out the current user
 *     description: Destroys the current user session.
 *     tags:
 *       - Auth
 *     responses:
 *       200:
 *         description: Logout successful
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
async function logout(req, res) {
    req.session.destroy((err) => {
        if (err) {
            res.status(401).json({ error: err })
        } else {
            res.sendStatus(200)
        }
    });
}

module.exports = logout