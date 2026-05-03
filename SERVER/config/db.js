// import mongoose from "mongoose";

// export async function connectDB() {
// try{
// //const d='mongodb+srv://username:password@cluster.mongodb.net/caloriesDB?retryWrites=true&w=majority'
// const d= 'mongodb+srv://syshilatsy_db_user:OsoS0ZkLOEsrnf9v@oritandshilat.io2u09j.mongodb.net/?retryWrites=true&w=majority&appName=OritAndShilat'
// await mongoose.connect(d, { useNewUrlParser: true, useUnifiedTopology: true })
// console.log('הצלחנוווווווווווווווווווווווווווו')
// }
// catch(error)
// {
//     console.log('not succes.....')
// }
// }

//=========================================================================

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config(); // טוען את הנתונים מהקובץ .env

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ חיבור למונגו הצליח!');
    } catch (error) {
        console.error('❌ חיבור למונגו נכשל:', error.message);
    }
}
