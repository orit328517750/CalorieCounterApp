



// // 📁 router/user.router.js
// import express from 'express';
// import {
//     addUser,
//     loginUser,
//     updateUserRole
// } from '../controllers/user.controllers.js';

// import {
//     authenticateToken,
//     authorizeAdmin,
//     authorizeRegistered,
//     authorizeRoles
// } from '../middlewares/user.middleware.js';

// const router = express.Router();
// // ב-user.router.js
// import { searchUsers } from '../controllers/user.controllers.js';
// router.get('/search', searchUsers);
// // 🟢 ראוטים ציבוריים
// router.post('/register', addUser);
// router.post('/login', loginUser);

// // 🟡 למשתמשים רשומים
// router.get('/profile', authenticateToken, (req, res) => {
//     res.json({ message: 'User profile', user: req.user });
// });

// router.get('/my-area', authenticateToken, authorizeRegistered, (req, res) => {
//     res.json({ message: `Welcome ${req.user.username}!` });
// });

// // 🔴 למנהלים בלבד
// router.get('/admin/users', authenticateToken, authorizeAdmin, async (req, res) => {
//     const Users = (await import('../models/user.model.js')).default;
//     const users = await Users.find();
//     res.json(users);
// });

// router.put('/admin/role/:id', authenticateToken, authorizeAdmin, updateUserRole);

// // ⚙️ דוגמה ל-role גמיש
// router.get('/special', authenticateToken, authorizeRoles('admin', 'user'), (req, res) => {
//     res.json({ message: 'Special access granted!' });
// });

// export default router;
import express from 'express';
import {
  addUser,
  loginUser,
  updateUserRole,
  searchUsers,
  deleteUser
} from '../controllers/user.controllers.js';

import {
  authenticateToken,
  authorizeAdmin,
  authorizeRegistered,
  authorizeRoles
} from '../middlewares/user.middleware.js';

const router = express.Router();

// 🟢 ראוטים ציבוריים
router.post('/register', addUser);
router.post('/login', loginUser);

// 🟡 למשתמשים רשומים
router.get('/profile', authenticateToken, (req, res) => {
  res.json({ message: 'User profile', user: req.user });
});

router.get('/my-area', authenticateToken, authorizeRegistered, (req, res) => {
  res.json({ message: `Welcome ${req.user.username}!` });
});

// 🔴 למנהלים בלבד
router.get('/admin/users', authenticateToken, authorizeAdmin, async (req, res) => {
  const Users = (await import('../models/user.model.js')).default;
  const users = await Users.find();
  res.json(users);
});

router.put('/admin/role/:id', authenticateToken, authorizeAdmin, updateUserRole);
router.delete('/admin/delete/:id', authenticateToken, authorizeAdmin, deleteUser);
router.get('/admin/search', authenticateToken, authorizeAdmin, searchUsers);

// ⚙️ גישה לפי role גמיש
router.get('/special', authenticateToken, authorizeRoles('admin', 'user'), (req, res) => {
  res.json({ message: 'Special access granted!' });
});

export default router;
