
// ---------------------------------------------
// food.controllers.js
// הפונקציות שמבצעות את הפעולות בפועל על הנתונים
// ---------------------------------------------

import Food from '../models/food.model.js';

// ---------------------------------------------
// הוספת מאכל חדש
// ---------------------------------------------
export const addFood = async (req, res) => {
  try {
    const newFood = new Food(req.body);          // יוצר אובייקט חדש מסוג Food
    const savedFood = await newFood.save();      // שומר במסד הנתונים
    res.status(201).json(savedFood);             // מחזיר את המאכל החדש
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ---------------------------------------------
// קבלת כל המאכלים
// ---------------------------------------------
export const getAllFoods = async (req, res) => {
  try {
    const foods = await Food.find();             // מביא את כל המאכלים מהמסד
    res.status(200).json(foods);                 // מחזיר את התוצאה ללקוח
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------------------------------------------
// עדכון מאכל לפי ID
// ---------------------------------------------
export const updateFood = async (req, res) => {
  try {
    const { id } = req.params;                                           // מזהה המאכל
    const updatedFood = await Food.findByIdAndUpdate(id, req.body, { new: true }); // מעדכן ומחזיר את הגרסה החדשה
    if (!updatedFood) return res.status(404).json({ message: 'Food item not found' });
    res.status(200).json(updatedFood);                                   // מחזיר את המאכל המעודכן
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ---------------------------------------------
// מחיקת מאכל לפי ID
// ---------------------------------------------
export const deleteFood = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedFood = await Food.findByIdAndDelete(id);                // מוחק את המאכל
    if (!deletedFood) return res.status(404).json({ message: 'Food item not found' });
    // res.status(204).send();                                              // מחזיר תגובה ריקה (נמחק בהצלחה)
    res.status(200).json({ message: "Food deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ---------------------------------------------
// חיפוש מאכלים לפי שם (חלקי או מלא)
// ---------------------------------------------
// export const searchFood = async (req, res) => {
//   try {
//     const query = req.query.name?.trim(); // מקבל את המחרוזת מהשאילתה (query string)
//     if (!query) {
//       return res.status(400).json({ message: 'Missing search query' });
//     }

//     // חיפוש לא תלוי רישיות, כולל התאמות חלקיות
//     const results = await Food.find({ name: new RegExp(query, 'i') });

//     if (results.length === 0) {
//       return res.status(404).json({ message: 'No matching foods found' });
//     }

//     res.status(200).json(results);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
// חיפוש מאכלים לפי שם
// export const searchFoods = async (req, res) => {
//   try {
//     const { q } = req.query; // מחרוזת החיפוש
//     const foods = await Food.find({ name: { $regex: q, $options: 'i' } });
//     res.json(foods);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

export const searchFoods = async (req, res) => {
  try {
    const { q, name } = req.query; // שתי אפשרויות
    const query = (q || name || "").trim();

    // אם אין שאילתה → נחזיר מערך ריק
    if (!query) {
      return res.status(200).json([]);
    }

    const foods = await Food.find({
      name: { $regex: query, $options: "i" }
    });

    // תמיד מחזיר 200 עם מערך, גם אם ריק
    return res.status(200).json(foods);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
