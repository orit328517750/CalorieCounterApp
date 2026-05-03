// // 📁 controllers/user.controllers.js
// import Users from '../models/user.model.js';
// import { generateToken } from '../middlewares/user.middleware.js';
// import bcrypt from 'bcryptjs'; // ספרייה להצפנת סיסמאות

// // =======================================================
// // 🟢 רישום משתמש חדש (כולל יצירת טוקן מיידית)
// // =======================================================
// export const addUser = async (req, res) => {
//     try {
//         const { username, email, password, role } = req.body;

//         // בדיקה שחובה למלא שם משתמש וסיסמה
//         if (!username || !password) {
//             return res.status(400).json({ message: 'שם משתמש וסיסמה חובה' });
//         }

//         // בדיקה אם המשתמש כבר קיים (ע"י שם משתמש או מייל)
//         const existingUser = await Users.findOne({ $or: [{ username }, { email }] });
//         if (existingUser) {
//             return res.status(400).json({ message: 'שם משתמש או מייל כבר קיימים במערכת' });
//         }

//         // יצירת משתמש חדש (bcrypt מצפין אוטומטית במודל)
//         const newUser = await Users.create({
//             username,
//             email: email || null,
//             password,
//             role: role || 'user', // ברירת מחדל – user
//         });

//         // ✅ הפקת טוקן מיידית למשתמש החדש
//         const token = generateToken(newUser);

//         // החזרת פרטי המשתמש והטוקן
//         return res.status(201).json({
//             message: 'המשתמש נרשם בהצלחה!',
//             user: {
//                 id: newUser._id,
//                 username: newUser.username,
//                 email: newUser.email,
//                 role: newUser.role,
//             },
//             token, // נשלח ישירות ללקוח
//         });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ message: 'שגיאת שרת', error: error.message });
//     }
// };

// // =======================================================
// // 🟡 התחברות משתמש קיים
// // =======================================================
// export const loginUser = async (req, res) => {
//     try {
//         const { username, password } = req.body;

//         // חיפוש המשתמש לפי שם משתמש
//         const user = await Users.findOne({ username });
//         if (!user) return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

//         // בדיקת התאמת הסיסמה עם bcrypt
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

//         // יצירת JWT Token
//         const token = generateToken(user);

//         return res.status(200).json({
//             message: 'התחברת בהצלחה!',
//             user: { username: user.username, role: user.role },
//             token, // מחזירים את הטוקן ללקוח
//         });
//     } catch (err) {
//         console.error(err);
//         return res.status(500).json({ message: 'שגיאת שרת פנימית', error: err.message });
//     }
// };

// // =======================================================
// // 🔴 עדכון role של משתמש (מותר רק למנהלים)
// // =======================================================
// export const updateUserRole = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { role } = req.body;

//         // חובה לספק role חדש
//         if (!role) return res.status(400).json({ message: 'יש לספק role חדש' });

//         const updatedUser = await Users.findByIdAndUpdate(id, { role }, { new: true });

//         if (!updatedUser) return res.status(404).json({ message: 'משתמש לא נמצא' });

//         return res.status(200).json({
//             message: 'תפקיד המשתמש עודכן בהצלחה!',
//             user: {
//                 id: updatedUser._id,
//                 username: updatedUser.username,
//                 role: updatedUser.role,
//             },
//         });
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({ message: 'שגיאת שרת', error: error.message });
//     }
// };
// // חיפוש משתמשים לפי שם או מייל
// export const searchUsers = async (req, res) => {
//   try {
//     const { q } = req.query; // מחרוזת החיפוש
//     const users = await User.find({
//       $or: [
//         { username: { $regex: q, $options: 'i' } },
//         { email: { $regex: q, $options: 'i' } },
//         { role: { $regex: q, $options: 'i' } }
//       ]
//     });
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };


// 📁 controllers/user.controllers.js
import Users from '../models/user.model.js';
import { generateToken } from '../middlewares/user.middleware.js';
import bcrypt from 'bcryptjs';

// 🟢 רישום משתמש חדש
export const addUser = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: 'שם משתמש וסיסמה חובה' });

    const existingUser = await Users.findOne({ $or: [{ username }, { email }] });
    if (existingUser)
      return res.status(400).json({ message: 'שם משתמש או מייל כבר קיימים במערכת' });

    const newUser = await Users.create({
      username,
      email: email || null,
      password,
      role: role || 'user',
    });

    const token = generateToken(newUser);
    return res.status(201).json({
      message: 'המשתמש נרשם בהצלחה!',
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
      token,
    });
  } catch (error) {
    return res.status(500).json({ message: 'שגיאת שרת', error: error.message });
  }
};

// 🟡 התחברות משתמש
export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Users.findOne({ username });
    if (!user) return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'שם משתמש או סיסמה שגויים' });

    const token = generateToken(user);
    return res.status(200).json({
      message: 'התחברת בהצלחה!',
      user: { id: user._id, username: user.username, role: user.role },
      token,
    });
  } catch (err) {
    return res.status(500).json({ message: 'שגיאת שרת', error: err.message });
  }
};

// 🔴 עדכון תפקיד (role) למנהל בלבד
export const updateUserRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;
    if (!role) return res.status(400).json({ message: 'יש לספק role חדש' });

    const updatedUser = await Users.findByIdAndUpdate(id, { role }, { new: true });
    if (!updatedUser) return res.status(404).json({ message: 'משתמש לא נמצא' });

    return res.status(200).json({
      message: 'תפקיד המשתמש עודכן בהצלחה!',
      user: {
        id: updatedUser._id,
        username: updatedUser.username,
        role: updatedUser.role,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: 'שגיאת שרת', error: error.message });
  }
};

// 🔍 חיפוש משתמשים לפי שם, מייל או תפקיד
export const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;
    const users = await Users.find({
      $or: [
        { username: { $regex: q, $options: 'i' } },
        { email: { $regex: q, $options: 'i' } },
        { role: { $regex: q, $options: 'i' } },
      ],
    });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ מחיקת משתמש (למנהל בלבד)
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await Users.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ message: 'משתמש לא נמצא' });
    res.json({ message: 'המשתמש נמחק בהצלחה' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
