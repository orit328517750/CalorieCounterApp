
// ---------------------------------------------
// basket.model.js


import mongoose from 'mongoose';

const basketItemSchema = new mongoose.Schema({
  foodId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Food',
    required: false,//כרגע העדכון והמחיקה לא עובדים ,אם משנים ל טרו אז ההוספה לא עובדת ושאר עובדים צריך לשנןת את המחיקה והעדכון בבסקט קונטולר כדי שיעבוד
  },
  name: String,
  grams: Number,
  calories: Number,
  image: String,
});

const basketSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true,
  },
  date: {
    type: Date,
    required: true,
    default: () => new Date().setHours(0, 0, 0, 0),
  },
  items: [basketItemSchema],
  totalCalories: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

const Basket = mongoose.model('Basket', basketSchema);
export default Basket;
