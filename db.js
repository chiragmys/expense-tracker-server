import mongoose from 'mongoose';
// const MONGO_URI="mongodb://localhost:27017/expenseCrud";
const MONGO_URI="mongodb+srv://chiragnmys:chiragnmys@cluster0.7go2ofh.mongodb.net/expenseCrud";

const connectDb=async()=>{
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDb Connected ")
    } catch (error) {
        console.log(error);
    }
};

export default connectDb;