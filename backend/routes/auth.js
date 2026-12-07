import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js"
import { protect } from "../middleware/auth.js";

const router = express.Router();

const cookieOption = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
    maxAge: 30 * 24 * 60 * 60 * 1000 // expires in about 30 days...
}

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });
}

router.post('/register', async (req, res) => {
    const { name, email, password} = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields.' } );
    }

    const userExists = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (userExists.rows.length > 0) {
        return res.status(400).json({ message: 'User already exists.'});
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = await pool.query(
        'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email',
        [name, email, hashPassword]
    )

    const token = generateToken(newUser.rows[0].id);

    res.cookie('token', token, cookieOption);
    return res.status(201).json({ user: newUser.rows[0] });
})


router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    const user = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (user.rows.length === 0) {
        return res.status(400).json({ message: 'Invalid credantials.' });
    }

    const userData = user.rows[0];

    const isMatch = await bcrypt.compare(password, userData.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials." })
    }

    const token = generateToken(userData.id);
    res.cookie('token', token, cookieOption);

    res.json({ user: {id: userData.id, name: userData.name, email: userData.email }});
})


// profile

router.get('/profile', protect, (req, res) => {
    res.json(req.user);
    // return info of the logged in user form protected middleware
})

//logout
router.post('/logout', (req, res) => {
    res.cookie('token', '', { ...cookieOption, maxAge: 1});
    res.json({ message: 'Logged out successfully!' });
})



router.post('/library', protect, async (req, res) => {
    try {
        const { mal_id, title, synopsis, image_url_jpg } = req.body;
        // const image_url_webp = images.webp.image_url; keeping for potential backup/secondary images.

        if (!mal_id || !title || !image_url_jpg) {
            return res.status(400).json({
                message: "MAL ID is missing"
            });
        }

        const result = await pool.query(
            "INSERT INTO library (user_id, mal_id, title, synopsis, image_url_jpg) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [req.user.id, mal_id, title, synopsis, image_url_jpg]
        );

        return res.status(201).json({
            message: "Successfully added to library.",
            data: result.rows[0]
        });

    } catch (err) {
        console.error("DATABASE ERROR:", err);
        return res.status(500).json({ message: err.message });
    }
});

router.get("/library", protect, async (req, res) => {
    try {
        const response = await pool.query(
            "SELECT * FROM library WHERE user_id = $1",
            [req.user.id]
        )
    
        res.json(response.rows);
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: `${err.message}`})
    }
})

router.delete("/library/:mal_id", protect, async (req, res) => {
    try {
        const { mal_id } = req.params;

        await pool.query(
            "DELETE FROM library WHERE mal_id = $1 AND user_id = $2 RETURNING *",
            [mal_id, req.user.id]
        );

        res.status(200).json({ message: `Successfully removed from library!`});
    } catch (err) {
        res.status(500).json({ message: `Unable to delete, ${err}`});
    }
})

export default router;