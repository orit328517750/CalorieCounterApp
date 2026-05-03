
// // ---------------------------------------------
// // basket.router.js

import express from 'express';
import {
  addFoodToBasket,
  getTodayBasket,
  deleteFoodFromBasket,
  getWeeklyReport,
  
} from '../controllers/basket.controllers.js';
import { authenticateToken } from '../middlewares/user.middleware.js';



const router = express.Router();

// הוספת מאכל לסל
router.post('/add', authenticateToken, addFoodToBasket);

// שליפת סל יומי
router.get('/today', authenticateToken, getTodayBasket);

// מחיקת מאכל
router.delete('/:foodId', authenticateToken, deleteFoodFromBasket);


// דוח שבועי
router.get('/week', authenticateToken, getWeeklyReport);



export default router;
