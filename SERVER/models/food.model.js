
// // ---------------------------------------------
// // food.model.js
// // מודל המאכלים – מגדיר את מבנה הנתונים במסד
// // ---------------------------------------------

// import mongoose from 'mongoose';

// const foodSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: true,     // חובה להזין שם
//     unique: true,       // כל שם חייב להיות ייחודי
//     trim: true,         // הסרת רווחים מיותרים
//   },
//   calories: {            // תוקן מ-"callories" ל-"calories"
//     type: Number,
//     required: true,     // חובה להזין ערך
//     min: 0,             // לא ניתן ערך שלילי
//   },
//   description: {
//     type: String,       // תיאור המאכל (לא חובה)
//     trim: true,
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,  // מתווסף אוטומטית עם יצירת המאכל
//   },
// });

// const Food = mongoose.model('Food', foodSchema);

// export default Food;
// 📁 models/food.model.js
import mongoose from 'mongoose';

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  calories: {
    type: Number,
    required: true,
    min: 0,
  },
  description: {
    type: String,
    trim: true,
  },
  image: {
    type: String, // קישור לתמונה (URL או Base64)
    trim: true,
    default: '',  // לא חובה
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Food = mongoose.model('Food', foodSchema);
export default Food;
