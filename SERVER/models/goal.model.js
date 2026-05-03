// ---------------------------------------------
// goal.model.js
// ניהול יעד קלוריות יומי של המשתמש
// ---------------------------------------------
import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true,
  },
  dailyGoal: {
    type: Number,
    required: true,
    default: 2000, // יעד ברירת מחדל
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Goal = mongoose.model('Goal', goalSchema);
export default Goal;
