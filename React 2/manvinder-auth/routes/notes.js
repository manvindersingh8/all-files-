const express = require('express')
const router = express.Router()
const Note = require('../node_modules')
const auth = require('../middleware/auth')

// List all notes
router.get('/', auth, async (req, res) => {
    try {
        const notes = await Note.find({ user: req.user._id })
        res.json(notes)
    } catch (err) {
        res.status(500).json({ error: 'Something went wrong' })
    }
})

// Add new note
router.post('/', auth, async (req, res) => {
    try {
        const note = new Note({
            ...req.body,
            user: req.user._id
        })

        await note.save()
        res.status(201).json(note)
    } catch (err) {
        res.status(400).json({ error: 'Unable to create note' })
    }
})

// Show single note
router.get('/:id', auth, async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user._id
        })

        if (!note) {
            return res.status(404).json({ error: 'Note not found' })
        }

        res.json(note)
    } catch (err) {
        res.status(400).json({ error: 'Invalid ID' })
    }
})

// Update note
router.put('/:id', auth, async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, user: req.user._id },
            req.body,
            { new: true }
        )

        if (!note) {
            return res.status(404).json({ error: 'Note not found' })
        }

        res.json(note)
    } catch (err) {
        res.status(400).json({ error: 'Unable to update' })
    }
})

// Delete note
router.delete('/:id', auth, async (req, res) => {
    try {
        const note = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        })

        if (!note) {
            return res.status(404).json({ error: 'Note not found' })
        }

        res.json(note)
    } catch (err) {
        res.status(400).json({ error: 'Unable to delete' })
    }
})

module.exports = router