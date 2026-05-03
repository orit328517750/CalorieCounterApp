// // 📁 app.js
// import express, { json, urlencoded } from 'express';
// import cors from 'cors';
// import basketRouter from './router/basket.router.js';
// import usersRouter from './router/user.router.js';
// import foodRouter from './router/food.router.js';
// import goalRouter from './router/goal.router.js';
// import { connectDB } from './config/db.js';
// import dotenv from 'dotenv';

// dotenv.config(); // טוען משתני סביבה

// const app = express();

// // ✅ הגדרת CORS גמישה – מאפשרת חיבור מכל כתובת מקומית
// app.use(
//   cors({
//     origin: (origin, callback) => {
//       if (!origin || origin.startsWith('http://localhost') || origin.startsWith('http://127.0.0.1')) {
//         callback(null, true);
//       } else {
//         callback(new Error('Not allowed by CORS'));
//       }
//     },
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     credentials: true
//   })
// );

// // ✅ מאפשר לשרת לקבל בקשות JSON
// app.use(json());
// app.use(urlencoded({ extended: true }));

// // ✅ התחברות למסד הנתונים
// connectDB();

// // ✅ ניתובים
// app.use('/basket', basketRouter);
// app.use('/user', usersRouter);
// app.use('/food', foodRouter);
// app.use('/goal', goalRouter);

// // ✅ הפעלת השרת
// const port = process.env.PORT || 3000;
// app.listen(port, () => {
//   console.log(`✅ Server running on http://localhost:${port}`);
// });

// 📁 app.js
import express, { json, urlencoded } from 'express';
import cors from 'cors';
import basketRouter from './router/basket.router.js';
import usersRouter from './router/user.router.js';
import foodRouter from './router/food.router.js';
import goalRouter from './router/goal.router.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// ✅ מאפשר ל־CLIENT מכל פורט לגשת (גם אם משתנה בכל פעם)
app.use(
  cors({
    origin: '*', // מאפשר לכל מקור לגשת — לשלב פיתוח זה הכי פשוט
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(json());
app.use(urlencoded({ extended: true }));

// ✅ חיבור למסד הנתונים
connectDB();

// ✅ ראוטים
app.use('/basket', basketRouter);
app.use('/user', usersRouter);
app.use('/food', foodRouter);
app.use('/goal', goalRouter);


// ✅ הרצת השרת
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});
