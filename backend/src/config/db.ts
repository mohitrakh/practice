import mongoose from "mongoose"
import { config } from "./env.ts"


const connectToDB = async () => {
    try {

        if (!config.mongoUri) {
            throw new Error("MONGOD_URI is not present")
        }

        await mongoose.connect(config.mongoUri);

        console.log("Connected to database")

    } catch (error) {
        console.log("Error:", error);
        throw new Error("Something went wrong!")
    }
}

export default connectToDB