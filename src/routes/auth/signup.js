const bcrypt = require("bcrypt");
const db = require("../../database/database")

/**
 * @openapi
 * /api/signup:
 *   post:
 *     summary: Sign up a new user
 *     description: Creates a new user account using email and password and starts a session.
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
 *         description: Signup successful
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
 *         description: Invalid input or email already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 */
async function signup(req, res) {
    const {email, password} = req.body;

    if (!email || !password)
        return res.status(400).json({error: "Missing fields"});

    const hash = await bcrypt.hash(password, 10);

    db.run(
        "INSERT INTO users (email, password) VALUES (?, ?)",
        [email, hash],
        function (err) {
            if (err) return res.status(400).json({error: "Email already exists"});
            req.session.userId = this.lastID;
            res.json({id: this.lastID, email});
        }
    );
}

module.exports = signup;