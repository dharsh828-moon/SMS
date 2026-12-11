import mongoose from "mongoose";


//connect to test database
export const connectTestDB= async()=>{
    const mongoURL= process.env.MONGO_URL;
    if(!mongoURL){
        throw new Error("MONGO_URL is missing");
    }

    await mongoose.connect(mongoURL,{
        serverSelectionTimeoutMS: 10000
    });
    console.log("Test database connected");
};

//clear test data
export const clearTestDB= async()=>{
    await mongoose.connection.dropDatabase();

};


//disconnect after testing
export const closeTestDB = async()=>{
    await mongoose.disconnect();

    console.log("Test database disconnected");

};