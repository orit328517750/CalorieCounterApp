
// // ---------------------------------------------
// // basket.controllers.js



import Basket from '../models/basket.model.js';
import Food from '../models/food.model.js';

// ---------------------------------------------
// הוספת מאכל לסל היומי
// ---------------------------------------------
// export const addFoodToBasket = async (req, res) => {
//   try {
//     const { foodId, grams } = req.body;

//     // בדיקת תקינות הקלט
//     if (!foodId || !grams) {
//       return res.status(400).json({ message: 'foodId and grams are required' });
//     }

//     const food = await Food.findById(foodId);
//     if (!food) return res.status(404).json({ message: 'Food not found' });

//     // חישוב קלוריות לפי 100 גרם
//     const calories = (food.calories / 100) * grams;
    

//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     let basket = await Basket.findOne({
//       userId: req.user.id,
//       date: { $gte: today },
//     });

//     // יצירת סל חדש אם אין אחד להיום
//     if (!basket) {
//       basket = await Basket.create({
//         userId: req.user.id,
//         items: [],
//         totalCalories: 0,
//         date: new Date(),
//       });
//     }

//     // הוספת מאכל לסל
//     basket.items.push({
//       foodId: food._id,
//       name: food.name,
//       grams,
//       calories,
//     });

//     basket.totalCalories += calories;
//     await basket.save();

//     res.status(200).json(basket);
//   } catch (err) {
//     res.status(500).json({ message: 'Error adding food', error: err.message });
//   }
// };
export const addFoodToBasket = async (req, res) => {
  try {
    const { foodId, grams, name, calories, image } = req.body;

    // ✅ אם זה מאכל מותאם אישית (בלי foodId)
    if (!foodId && name && calories && grams) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let basket = await Basket.findOne({
        userId: req.user.id,
        date: { $gte: today },
      });

      // יצירת סל חדש אם אין אחד להיום
      if (!basket) {
        basket = await Basket.create({
          userId: req.user.id,
          items: [],
          totalCalories: 0,
          date: new Date(),
        });
      }

      // הוספת המאכל לסל
      basket.items.push({
        foodId: null,
        name,
        grams,
        calories,
        image: image || "https://via.placeholder.com/80?text=Food",
      });

      basket.totalCalories += calories;
      await basket.save();
      return res.status(200).json(basket);
    }

    // 🔸 אחרת – מאכל רגיל מהמאגר
    if (!foodId || !grams) {
      return res.status(400).json({ message: 'foodId and grams are required' });
    }

    const food = await Food.findById(foodId);
    if (!food) return res.status(404).json({ message: 'Food not found' });

    const calcCalories = (food.calories / 100) * grams;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let basket = await Basket.findOne({
      userId: req.user.id,
      date: { $gte: today },
    });

    if (!basket) {
      basket = await Basket.create({
        userId: req.user.id,
        items: [],
        totalCalories: 0,
        date: new Date(),
      });
    }

    basket.items.push({
      foodId: food._id,
      name: food.name,
      grams,
      calories: calcCalories,
      image: food.image,
    });

    basket.totalCalories += calcCalories;
    await basket.save();

    res.status(200).json(basket);
  } catch (err) {
    res.status(500).json({ message: 'Error adding food', error: err.message });
  }
};


// ---------------------------------------------
// שליפת סל יומי
// ---------------------------------------------
export const getTodayBasket = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const basket = await Basket.findOne({
      userId: req.user.id,
      date: { $gte: today },
    });

    res.status(200).json(basket || { items: [], totalCalories: 0 });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving basket', error: err.message });
  }
};

// ---------------------------------------------
// מחיקת מאכל מהסל
// ---------------------------------------------
// export const deleteFoodFromBasket = async (req, res) => {
//   try {
//     const { foodId } = req.params;

//     const today = new Date();
//     today.setHours(0, 0, 0, 0);

//     const basket = await Basket.findOne({
//       userId: req.user.id,
//       date: { $gte: today },
//     });

//     if (!basket) return res.status(404).json({ message: 'Basket not found' });

//     const food = basket.items.find((f) => f.foodId.toString() === foodId);
//     if (!food) return res.status(404).json({ message: 'Food not in basket' });

//     basket.totalCalories -= food.calories;
//     basket.items = basket.items.filter((f) => f.foodId.toString() !== foodId);

//     await basket.save();
//     res.status(200).json(basket);
//   } catch (err) {
//     res.status(500).json({ message: 'Error deleting food', error: err.message });
//   }
// };

////////////////עובד!!!!!!!!!/////////
// ---------------------------------------------
// מחיקת מאכל מהסל (תומך גם במאכל מותאם אישית)
// ---------------------------------------------
export const deleteFoodFromBasket = async (req, res) => {
  try {
    const { foodId } = req.params;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const basket = await Basket.findOne({
      userId: req.user.id,
      date: { $gte: today },
    });

    if (!basket) return res.status(404).json({ message: 'Basket not found' });

    // מחפש לפי foodId אם יש, אחרת לפי _id של האייטם בתוך הסל
    const food = basket.items.find(
      (f) =>
        (f.foodId && f.foodId.toString() === foodId) ||
        f._id.toString() === foodId
    );

    if (!food) return res.status(404).json({ message: 'Food not in basket' });

    basket.totalCalories -= food.calories;

    // מסנן את המאכל שנמחק לפי אותו לוגיקת זיהוי
    basket.items = basket.items.filter(
      (f) =>
        !(
          (f.foodId && f.foodId.toString() === foodId) ||
          f._id.toString() === foodId
        )
    );

    await basket.save();
    res.status(200).json(basket);
  } catch (err) {
    res.status(500).json({ message: 'Error deleting food', error: err.message });
  }
};

//////////////////






// ---------------------------------------------
// דוח שבועי
// ---------------------------------------------
export const getWeeklyReport = async (req, res) => {
  try {
    const userId = req.user.id;
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const baskets = await Basket.find({
      userId,
      date: { $gte: weekAgo },
    }).sort({ date: 1 });

    res.status(200).json(baskets);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving weekly report', error: err.message });
  }
};
