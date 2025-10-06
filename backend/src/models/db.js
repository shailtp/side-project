// In-memory storage
let expenses = [];
let nextId = 1;

const db = {
  async query(action, params = []) {
    switch (action) {
      case 'SELECT * FROM expenses ORDER BY date DESC':
        return [expenses];
      
      case 'INSERT INTO expenses (description, amount, category, date) VALUES (?, ?, ?, ?)':
        const [description, amount, category, date] = params;
        const newExpense = {
          id: nextId++,
          description,
          amount,
          category,
          date,
          created_at: new Date().toISOString()
        };
        expenses.push(newExpense);
        return [{ insertId: newExpense.id }];
      
      case 'UPDATE expenses SET description = ?, amount = ?, category = ?, date = ? WHERE id = ?':
        const [updateDesc, updateAmount, updateCat, updateDate, updateId] = params;
        const index = expenses.findIndex(e => e.id === parseInt(updateId));
        if (index !== -1) {
          expenses[index] = {
            ...expenses[index],
            description: updateDesc,
            amount: updateAmount,
            category: updateCat,
            date: updateDate
          };
        }
        return [{ affectedRows: index !== -1 ? 1 : 0 }];
      
      case 'DELETE FROM expenses WHERE id = ?':
        const [deleteId] = params;
        const lengthBefore = expenses.length;
        expenses = expenses.filter(e => e.id !== parseInt(deleteId));
        return [{ affectedRows: lengthBefore - expenses.length }];
    }
  }
};

module.exports = db;