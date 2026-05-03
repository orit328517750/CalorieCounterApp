
// // food.router.js
// // ניתובים (routes) לכל הפעולות שקשורות למאכלים
// // ---------------------------------------------

// import express from 'express';
// import { addFood, getAllFoods, updateFood, deleteFood, searchFood } from '../controllers/food.controllers.js';
// import { authenticateToken, authorizeRegistered, authorizeAdmin } from '../middlewares/user.middleware.js';
// import { checkFoodExists, validateFoodData, checkDuplicateFood, logFoodActions } from '../middlewares/food.middleware.js';

// const router = express.Router();

// // ---------------------------------------------
// // ✅ צפייה בכל המאכלים – כולם (גם אורח)
// // ---------------------------------------------
// router.get('/', logFoodActions, getAllFoods);
// // ---------------------------------------------
// // ✅ חיפוש מאכלים לפי שם (חלקי או מלא)
// // ---------------------------------------------
// router.get('/search', logFoodActions, searchFood);


// // ---------------------------------------------
// // ✅ הוספת מאכל חדש – רק משתמש רשום או מנהל
// // ---------------------------------------------
// router.post(
//   '/add',
//   authenticateToken,       // מאמת שיש טוקן תקין
//   authorizeRegistered,     // מוודא שהתפקיד הוא משתמש רשום או מנהל
//   validateFoodData,        // בודק תקינות נתונים
//   checkDuplicateFood,      // מונע כפילויות של שם מאכל
//   logFoodActions,          // מדפיס לוג
//   addFood                  // קורא לפונקציית הבקרה
// );

// // ---------------------------------------------
// // ✅ עדכון מאכל קיים – רק מנהל
// // ---------------------------------------------
// router.put(
//   '/update/:id',
//   authenticateToken,       // מאמת טוקן
//   authorizeAdmin,          // רק מנהל
//   checkFoodExists,         // בודק שהמאכל קיים
//   validateFoodData,        // בודק תקינות נתונים
//   logFoodActions,          // רושם לוג
//   updateFood               // קורא לפונקציה לעדכון
// );

// // ---------------------------------------------
// // ✅ מחיקת מאכל – רק מנהל
// // ---------------------------------------------
// router.delete(
//   '/delete/:id',
//   authenticateToken,       // מאמת טוקן
//   authorizeAdmin,          // רק מנהל
//   checkFoodExists,         // בודק שהמאכל קיים לפני המחיקה
//   logFoodActions,          // לוג
//   deleteFood               // קורא לפונקציה למחיקה
// );
// import { searchFoods } from '../controllers/food.controllers.js';
// router.get('/search', searchFoods);

// export default router;
// food.router.js

import express from 'express';
import { 
  addFood, 
  getAllFoods, 
  updateFood, 
  deleteFood, 
  searchFoods   // ← רק זו קיימת
} from '../controllers/food.controllers.js';

import { 
  authenticateToken, 
  authorizeRegistered, 
  authorizeAdmin 
} from '../middlewares/user.middleware.js';

import { 
  checkFoodExists, 
  validateFoodData, 
  checkDuplicateFood, 
  logFoodActions 
} from '../middlewares/food.middleware.js';

const router = express.Router();

// ---------------------------------------------
// צפייה בכל המאכלים – כולם
// ---------------------------------------------
router.get('/', logFoodActions, getAllFoods);

// ---------------------------------------------
// חיפוש מאכלים לפי שם
// ---------------------------------------------
router.get('/search', logFoodActions, searchFoods);

// ---------------------------------------------
// הוספת מאכל חדש – משתמש רשום או מנהל
// ---------------------------------------------
router.post(
  '/add',
  authenticateToken,
  authorizeRegistered,
  validateFoodData,
  checkDuplicateFood,
  logFoodActions,
  addFood
);

// ---------------------------------------------
// עדכון מאכל קיים – רק מנהל
// ---------------------------------------------
router.put(
  '/update/:id',
  authenticateToken,
  authorizeAdmin,
  checkFoodExists,
  validateFoodData,
  logFoodActions,
  updateFood
);

// ---------------------------------------------
// מחיקת מאכל – רק מנהל
// ---------------------------------------------
router.delete(
  '/delete/:id',
  authenticateToken,
  authorizeAdmin,
  checkFoodExists,
  logFoodActions,
  deleteFood
);

export default router;
