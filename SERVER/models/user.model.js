// import mongoose from 'mongoose';
// import bcrypt from 'bcrypt';

// const userSchema = new mongoose.Schema({
//     username: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     email: {
//         type: String,
//          unique: true, // אם רוצים לוודא שאין שני משתמשים עם אותו email
//          sparse: true // מאפשר null
//     },
//     password: {
//         type: String,
//         required: true,
//     },
//     role: {
//         type: String,
//         enum: ['admin', 'newUser', 'registeredUser'],
//         default: 'newUser',
//     },
//     createdAt: {
//         type: Date,
//         default: Date.now,
//     },
// });

// // הצפנת סיסמה לפני שמירה במסד נתונים
// userSchema.pre('save', async function (next) {
//     if (!this.isModified('password')) return next(); // אם הסיסמה לא שונתה – לא נצפין שוב
//     this.password = await bcrypt.hash(this.password, 10); // מצפינים עם 10 סיבובי הצפנה
//     next();
// });

// // פונקציה לבדוק אם סיסמה מתאימה
// userSchema.methods.comparePassword = async function (enteredPassword) {
//     return bcrypt.compare(enteredPassword, this.password);
// };

// const Users = mongoose.model('Users', userSchema);
// export default Users;


//=========================================================================================

// // models/user.model.js
// import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs'; // השתמש ב־bcryptjs בשביל תאימות בקוד שלנו

// const userSchema = new mongoose.Schema({
//     username: {
//         type: String,
//         required: true,
//         unique: true,
//     },
//     email: {
//         type: String,
//         unique: true,
//         sparse: true, // מאפשר null בלי להפריע לאינדקס ייחודי
//     },
//     password: {
//         type: String,
//         required: true,
//     },
//     role: {
//         type: String,
//         enum: ['admin', 'user', 'new'], // אחידות: admin / user / new
//         default: 'new',
//     },
//     createdAt: {
//         type: Date,
//         default: Date.now,
//     },
// });

// // שיטה להשוואת סיסמאות
// userSchema.methods.comparePassword = async function (enteredPassword) {
//     return bcrypt.compare(enteredPassword, this.password);
// };

// const Users = mongoose.model('Users', userSchema);
// export default Users;


// 📁 models/user.model.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; // ספרייה להצפנת סיסמאות

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, unique: true, sparse: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ['admin', 'user', 'new'],
        default: 'new',
    },
    createdAt: { type: Date, default: Date.now },
});

// הצפנת סיסמה לפני שמירה
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// בדיקת סיסמה בהתחברות
userSchema.methods.comparePassword = async function (enteredPassword) {
    return bcrypt.compare(enteredPassword, this.password);
};

const Users = mongoose.model('Users', userSchema);
export default Users;
