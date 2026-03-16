const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')
const auth = require('../middleware/auth')

const router = express.Router()

// REGISTER
router.post('/register', async (req, res) => {
    try {
        const user = new User(req.body)
        user.password = await bcrypt.hash(user.password, 10)
        await user.save()
        res.json(user)
    } catch (err) {
        res.status(400).json(err)
    }
})

// LOGIN
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) return res.status(400).json({ error: 'Invalid email' })

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) return res.status(400).json({ error: 'Invalid password' })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

        user.tokens.push(token)
        await user.save()

        res.json({ token })

    } catch (err) {
        res.status(400).json(err)
    }
})

// ACCOUNT
router.get('/account', auth, (req, res) => {
    res.json(req.user)
})

// LOGOUT
router.delete('/logout', auth, async (req, res) => {
    req.user.tokens = req.user.tokens.filter(t => t !== req.token)
    await req.user.save()
    res.json({ message: 'Logged out successfully' })
})

module.exports = router