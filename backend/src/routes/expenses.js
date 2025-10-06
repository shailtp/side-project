const express = require('express');
const router = express.Router();
const db = require('../models/db');

// Get all expenses
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM expenses ORDER BY date DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching expenses' });
  }
});

// Add new expense
router.post('/', async (req, res) => {
  const { description, amount, category, date } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO expenses (description, amount, category, date) VALUES (?, ?, ?, ?)',
      [description, amount, category, date]
    );
    res.status(201).json({ id: result.insertId, description, amount, category, date });
  } catch (error) {
    res.status(500).json({ message: 'Error adding expense' });
  }
});

// Update expense
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { description, amount, category, date } = req.body;
  try {
    await db.query(
      'UPDATE expenses SET description = ?, amount = ?, category = ?, date = ? WHERE id = ?',
      [description, amount, category, date, id]
    );
    res.json({ id, description, amount, category, date });
  } catch (error) {
    res.status(500).json({ message: 'Error updating expense' });
  }
});

// Delete expense
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM expenses WHERE id = ?', [id]);
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting expense' });
  }
});

module.exports = router;
