// // ---------------------------------------------
// // goal.router.js

import express from 'express';
import { getDailyGoal, setDailyGoal, suggestGoal } from '../controllers/goal.controllers.js';
import { authenticateToken } from '../middlewares/user.middleware.js';

const router = express.Router();

// קבלת יעד יומי (כולל קלוריות נצרכות)
router.get('/', authenticateToken, getDailyGoal);

// קביעת יעד חדש או עדכון קיים
router.post('/', authenticateToken, setDailyGoal);

// הצעת יעד לפי ממוצע שבועי
router.get('/suggest', authenticateToken, suggestGoal);

export default router;
