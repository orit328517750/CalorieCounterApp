// // import jwt from 'jsonwebtoken';
// // import Users from '../models/user.model.js';

// // const SECRET = 'mysecretkey'; // מפתח להצפנה של ה-token, אפשר לשים בקובץ .env מאובטח

// // // ----------------------------------------
// // // פונקציה ליצירת טוקן עבור המשתמש לאחר התחברות
// // export const generateToken = (user) => {
// //     return jwt.sign(
// //         { id: user._id, username: user.username, role: user.role }, // מידע שנשמר בתוך הטוקן
// //         SECRET, // המפתח הסודי
// //         { expiresIn: '1h' } // תוקף הטוקן: שעה אחת
// //     );
// // };

// // // ----------------------------------------
// // // מידלוואר שמזהה משתמש לא מחובר ומגדיר לו role 'new'
// // export const assignGuestRole = (req, res, next) => {
// //     const authHeader = req.headers['authorization'];
// //     const token = authHeader && authHeader.split(' ')[1];

// //     if (!token) {
// //         // אין טוקן? נניח שזה משתמש לא רשום (new)
// //         req.user = { role: 'new' };
// //         return next();
// //     }

// //     // אם יש טוקן — נבדוק אותו
// //     jwt.verify(token, SECRET, (err, user) => {
// //         if (err) {
// //             // טוקן לא חוקי → נחשב כמשתמש חדש (לא מחובר)
// //             req.user = { role: 'new' };
// //             return next();
// //         }
// //         req.user = user;
// //         next();
// //     });
// // };


// // // ----------------------------------------
// // // מידלוואר שבודק אם יש טוקן חוקי
// // export const authenticateToken = (req, res, next) => {
// //     const authHeader = req.headers['authorization']; // קריאת ההדר Authorization
// //     const token = authHeader && authHeader.split(' ')[1]; // שולפים את החלק השני אחרי "Bearer"

// //     if (!token) {
// //         return res.status(401).json({ message: 'Access denied. No token provided.' }); // אין טוקן
// //     }

// //     // מוודאים שהטוקן חוקי
// //     jwt.verify(token, SECRET, (err, user) => {
// //         if (err) {
// //             return res.status(403).json({ message: 'Invalid token.' }); // טוקן לא חוקי
// //         }
// //         req.user = user; // שמירה של פרטי המשתמש בבקשה כדי שהרוטרים יוכלו להשתמש בהם
// //         next(); // ממשיכים לבקשה הבאה
// //     });
// // };

// // // ----------------------------------------
// // // מידלוואר שמוודא שהמשתמש הוא מנהל בלבד
// // export const authorizeAdmin = (req, res, next) => {
// //     if (req.user.role !== 'admin') { // אם לא מנהל
// //         return res.status(403).json({ message: 'Access denied. Admins only.' });
// //     }
// //     next(); // מנהל? ממשיכים
// // };

// // // ----------------------------------------
// // // מידלוואר שבודק אם המשתמש הוא רשום (לא חדש)
// // export const authorizeRegistered = (req, res, next) => {
// //     // שימוש בערך role עקבי מהמסד
// //     if (req.user.role === 'new') { // אם המשתמש הוא חדש
// //         return res.status(403).json({ message: 'Access denied. Only registered users can perform this action.' });
// //     }
// //     next(); // רשום/מנהל? ממשיכים
// // };

// // // ----------------------------------------
// // // מידלוואר גנרי לבדיקת תפקידים (יותר גמיש)
// // export const authorizeRoles = (...allowedRoles) => {
// //     return (req, res, next) => {
// //         if (!allowedRoles.includes(req.user.role)) {
// //             return res.status(403).json({ message: 'Access denied. You do not have the required role.' });
// //         }
// //         next();
// //     };
// // };

// //================================================================================

// // middlewares/user.middleware.js
// import jwt from 'jsonwebtoken';

// // לקיחת הסוד מהסביבה (.env)
// const SECRET = process.env.JWT_SECRET || 'fallback_secret'; // fallback רק לבדיקות מקומיות

// /**
//  * generateToken(user)
//  * יוצר JWT שמכיל id, username ו-role
//  * חוזר מחרוזת הטוקן.
//  */
// export const generateToken = (user) => {
//     return jwt.sign(
//         { id: user._id, username: user.username, role: user.role },
//         SECRET,
//         { expiresIn: '1h' } // הטוקן תקף לשעה
//     );
// };

// /**
//  * assignGuestRole
//  * אם אין טוקן בבקשה נכנס כ־guest (role: 'new')
//  * אחרת מנסה לפענח את הטוקן ומכניס req.user
//  */
// export const assignGuestRole = (req, res, next) => {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1];

//     if (!token) {
//         req.user = { role: 'new' }; // מבקר/לא מחובר
//         return next();
//     }

//     jwt.verify(token, SECRET, (err, user) => {
//         if (err) {
//             req.user = { role: 'new' }; // טוקן לא חוקי נחשב כ־guest
//             return next();
//         }
//         req.user = user; // user = payload מהטוקן
//         next();
//     });
// };

// /**
//  * authenticateToken
//  * מחייב טוקן חוקי, אחרת מחזיר 401/403
//  */
// export const authenticateToken = (req, res, next) => {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1];

//     if (!token) {
//         return res.status(401).json({ message: 'Access denied. No token provided.' });
//     }

//     jwt.verify(token, SECRET, (err, user) => {
//         if (err) {
//             return res.status(403).json({ message: 'Invalid token.' });
//         }
//         req.user = user;
//         next();
//     });
// };

// /**
//  * authorizeAdmin
//  * בודק אם req.user.role === 'admin'
//  */
// export const authorizeAdmin = (req, res, next) => {
//     if (!req.user || req.user.role !== 'admin') {
//         return res.status(403).json({ message: 'Access denied. Admins only.' });
//     }
//     next();
// };

// /**
//  * authorizeRegistered
//  * בודק שמשתמש **לא חדש** (כלומר role !== 'new')
//  */
// export const authorizeRegistered = (req, res, next) => {
//     if (!req.user || req.user.role === 'new') {
//         return res.status(403).json({ message: 'Access denied. Only registered users can perform this action.' });
//     }
//     next();
// };

// /**
//  * authorizeRoles(...allowedRoles)
//  * גמיש — מאפשר רק אם req.user.role נמצא ברשימת allowedRoles
//  */
// export const authorizeRoles = (...allowedRoles) => {
//     return (req, res, next) => {
//         if (!req.user || !allowedRoles.includes(req.user.role)) {
//             return res.status(403).json({ message: 'Access denied. You do not have the required role.' });
//         }
//         next();
//     };
// };




// 📁 middlewares/user.middleware.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const SECRET = process.env.JWT_SECRET;

// -------------------------
// יצירת טוקן JWT למשתמש
export const generateToken = (user) => {
    return jwt.sign(
        { id: user._id, username: user.username, role: user.role },
        SECRET,
        { expiresIn: '1h' } // תוקף של שעה
    );
};

// -------------------------
// אימות טוקן מהלקוח
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token)
        return res.status(401).json({ message: 'Access denied. No token provided.' });

    jwt.verify(token, SECRET, (err, user) => {
        if (err)
            return res.status(403).json({ message: 'Invalid token.' });
        req.user = user;
        next();
    });
};

// -------------------------
// הרשאה למנהל בלבד
export const authorizeAdmin = (req, res, next) => {
    if (req.user.role !== 'admin')
        return res.status(403).json({ message: 'Admins only.' });
    next();
};

// -------------------------
// הרשאה למשתמשים רשומים בלבד
export const authorizeRegistered = (req, res, next) => {
    if (req.user.role === 'new')
        return res.status(403).json({ message: 'Only registered users allowed.' });
    next();
};

// -------------------------
// הרשאה גמישה לפי role
export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'You do not have permission.' });
        }
        next();
    };
};


