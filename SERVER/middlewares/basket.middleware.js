// ---------------------------------------------
// basket.middleware.js
// מידלוורים לבדיקות ולוגיקה בסיסית של סל
// ---------------------------------------------

import Basket from '../models/basket.model.js';
import Food from '../models/food.model.js';

// ---------------------------------------------
// בדיקה אם יש למשתמש סל פתוח להיום
// ---------------------------------------------
export const findOrCreateDailyBasket = async (req, res, next) => {
  try {
    const userId = req.user.id; // נלקח מהטוקן
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let basket = await Basket.findOne({ userId, date: today }).populate('items.foodId');

    // אם אין – ניצור חדש
    if (!basket) {
      basket = await Basket.create({ userId, items: [], totalCalories: 0 });
    }

    req.basket = basket; // שומרים את הסל בבקשה
    next();
  } catch (err) {
    res.status(500).json({ message: 'Error finding daily basket', error: err.message });
  }
};

// חישוב סך הקלוריות מחדש אחרי כל שינוי
export const recalculateTotalCalories = async (basket) => {
  // מוודאים שכל foodId הוא ObjectId תקין ומביאים את כל המאכלים הקשורים
  const foodIds = basket.items.map(i => i.foodId);
  const foods = await Food.find({ _id: { $in: foodIds } });

  // מחשבים מחדש את סך הקלוריות המצטבר
  let total = 0;
  for (const item of basket.items) {
    const food = foods.find(f => f._id.toString() === item.foodId.toString());
    if (food) {
      total += food.calories * item.quantity; // ✅ מצטבר לפי כמות
    }
  }

  basket.totalCalories = total; // שומר את הסכום הכולל
  await basket.save();
  return basket;
};

// ---------------------------------------------
// Middleware שמוודא שהמשתמש לא עבר את היעד
// ---------------------------------------------
export const checkDailyLimit = (req, res, next) => {
  if (req.basket.totalCalories > req.basket.dailyGoal) {
    console.log(`⚠️ המשתמש עבר את היעד היומי! סך הכול: ${req.basket.totalCalories}`);
  }
  next();
};
