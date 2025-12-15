const bcrypt = require("bcrypt");
const db = require("../../database/database")

/**
 * @openapi
 * /api/login:
 *   post:
 *     summary: Log in a user
 *     description: Authenticates a user using email and password and creates a session.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: user@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: secret123
 *     responses:
 *       200:
 *         description: Login successful
 *         headers:
 *           Set-Cookie:
 *             description: Session cookie
 *             schema:
 *               type: string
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
 *       400:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
async function login(req, res) {
    const {email, password} = req.body;

    db.get(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async (err, user) => {
            if (!user) return res.status(400).json({error: "Invalid credentials"});

            const match = await bcrypt.compare(password, user.password);
            if (!match) return res.status(400).json({error: "Invalid credentials"});

            req.session.userId = user.id;
            res.json({id: user.id, email: user.email, role: user.role});
        }
    );
}

module.exports = login;