import mongoose from "mongoose";
import dotenv from 'dotenv'


dotenv.config();
const MongoUri = process.env.Mongo_Uri;
export const connectDb = async()=>
{
    try{
      if(!MongoUri)
      {
throw new Error("mongo not found");
      }
  await  mongoose.connect(MongoUri);
  console.log("Connection to database has been successful");

}
catch(error)
{
    console.log("Error connecting database :" , error);
    process.exit(1);
}
}