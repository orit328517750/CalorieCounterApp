
// food.middleware.js
// פונקציות ביניים (middlewares) לבדיקות וולידציה ולוגים
// ---------------------------------------------

import Food from '../models/food.model.js';

// ---------------------------------------------
// בדיקה אם המאכל קיים לפי ID (לפני עדכון/מחיקה)
// ---------------------------------------------
export const checkFoodExists = async (req, res, next) => {
  try {
    const { id } = req.params;
    const food = await Food.findById(id);
    if (!food) return res.status(404).json({ message: 'Food item not found' });
    req.food = food; // שמירה לשימוש בהמשך
    next();
  } catch (error) {
    res.status(400).json({ message: 'Invalid ID format' });
  }
};

// ---------------------------------------------
// בדיקת תקינות של הנתונים שנשלחים בבקשה
// ---------------------------------------------
export const validateFoodData = (req, res, next) => {
  const { name, calories } = req.body;

  if (!name || !calories) {
    return res.status(400).json({ message: 'Name and calories are required' });
  }

  if (typeof calories !== 'number' || calories <= 0) {
    return res.status(400).json({ message: 'Calories must be a positive number' });
  }

  next();
};

// ---------------------------------------------
// Middleware ללוגים – עוזר לעקוב אחר פעולות
// ---------------------------------------------
export const logFoodActions = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
};

// ---------------------------------------------
// בדיקה אם מאכל עם אותו שם כבר קיים במסד הנתונים
// ---------------------------------------------
export const checkDuplicateFood = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Food name is required' });

    const existingFood = await Food.findOne({ name: name.trim() });
    if (existingFood) {
      return res.status(409).json({ message: 'Food item already exists' });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
