// // ---------------------------------------------
// // goal.controllers.js
// // פעולות על היעדים של המשתמש
// // ---------------------------------------------
// import Goal from '../models/goal.model.js';
// import Basket from '../models/basket.model.js';

// // יצירת יעד חדש או עדכון יעד קיים
// export const setDailyGoal = async (req, res) => {
//   try {
//     const { dailyGoal } = req.body;
//     if (!dailyGoal || dailyGoal < 1000)
//       return res.status(400).json({ message: 'Invalid goal value' });

//     const existing = await Goal.findOne({ userId: req.user.id });
//     if (existing) {
//       existing.dailyGoal = dailyGoal;
//       existing.updatedAt = Date.now();
//       await existing.save();
//       return res.status(200).json({ message: 'Goal updated', goal: existing });
//     }

//     const newGoal = await Goal.create({ userId: req.user.id, dailyGoal });
//     res.status(201).json({ message: 'Goal created', goal: newGoal });
//   } catch (err) {
//     res.status(500).json({ message: 'Error setting goal', error: err.message });
//   }
// };

// // צפייה ביעד הנוכחי
// export const getDailyGoal = async (req, res) => {
//   try {
//     const goal = await Goal.findOne({ userId: req.user.id });
//     if (!goal) return res.status(404).json({ message: 'Goal not set yet' });
//     res.status(200).json(goal);
//   } catch (err) {
//     res.status(500).json({ message: 'Error retrieving goal', error: err.message });
//   }
// };

// // חישוב ממוצע שבועי והצעת יעד חדש
// export const suggestGoal = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const currentGoal = await Goal.findOne({ userId });
//     const weekAgo = new Date();
//     weekAgo.setDate(weekAgo.getDate() - 7);

//     const baskets = await Basket.find({ userId, date: { $gte: weekAgo } });

//     const avgCalories =
//       baskets.reduce((sum, b) => sum + b.totalCalories, 0) / (baskets.length || 1);

//     let suggestion = currentGoal.dailyGoal;

//     if (avgCalories > currentGoal.dailyGoal + 200) {
//       suggestion = currentGoal.dailyGoal + 100;
//     } else if (avgCalories < currentGoal.dailyGoal - 300) {
//       suggestion = currentGoal.dailyGoal - 100;
//     }

//     res.status(200).json({
//       avgCalories,
//       currentGoal: currentGoal.dailyGoal,
//       suggestedGoal: suggestion,
//       message:
//         suggestion === currentGoal.dailyGoal
//           ? 'Your current goal is perfect 👌'
//           : 'We recommend updating your goal for better balance 🥦',
//     });
//   } catch (err) {
//     res.status(500).json({ message: 'Error generating suggestion', error: err.message });
//   }
// };
import Goal from '../models/goal.model.js';
import Basket from '../models/basket.model.js';

// ---------------------------------------------
// קבלת יעד יומי + קלוריות נצרכות והתקדמות
// ---------------------------------------------
export const getDailyGoal = async (req, res) => {
  try {
    const goal = await Goal.findOne({ userId: req.user.id });
    if (!goal) return res.status(404).json({ message: 'Goal not set yet' });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const basket = await Basket.findOne({
      userId: req.user.id,
      date: { $gte: today },
    });

    const consumed = basket ? basket.totalCalories : 0;
    const remaining = goal.dailyGoal - consumed;
    const percent = Math.min((consumed / goal.dailyGoal) * 100, 100);

    res.status(200).json({
      goal: goal.dailyGoal,
      consumed,
      remaining,
      percent,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving goal', error: err.message });
  }
};

// ---------------------------------------------
// יצירת יעד חדש או עדכון קיים
// ---------------------------------------------
export const setDailyGoal = async (req, res) => {
  try {
    const { dailyGoal } = req.body;
    let goal = await Goal.findOne({ userId: req.user.id });

    if (goal) {
      goal.dailyGoal = dailyGoal;
      await goal.save();
    } else {
      goal = await Goal.create({ userId: req.user.id, dailyGoal });
    }

    res.status(200).json(goal);
  } catch (err) {
    res.status(500).json({ message: 'Error setting goal', error: err.message });
  }
};

// ---------------------------------------------
// הצעת יעד חדש לפי ממוצע שבועי
// ---------------------------------------------
export const suggestGoal = async (req, res) => {
  try {
    const userId = req.user.id;
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const baskets = await Basket.find({ userId, date: { $gte: weekAgo } });
    const avgCalories = baskets.length
      ? baskets.reduce((sum, b) => sum + b.totalCalories, 0) / baskets.length
      : 2000;

    const suggestion = Math.round(avgCalories * 0.9);

    res.status(200).json({
      message: 'Suggested new goal',
      suggestedGoal: suggestion,
    });
  } catch (err) {
    res.status(500).json({ message: 'Error suggesting goal', error: err.message });
  }
};
