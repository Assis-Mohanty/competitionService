// This file contains all the basic configuration logic for the app server to work
import dotenv from 'dotenv';

type ServerConfig = {
    PORT: number,
    MONGO_DB_URL:string
    SUBMISSION_SERVICE_URL:string
}

function loadEnv() {
    dotenv.config();
    console.log(`Environment variables loaded`);
}

loadEnv();

export const serverConfig: ServerConfig = {
    PORT: Number(process.env.PORT) || 3001,
    MONGO_DB_URL:process.env.MONGO_DB_URL || "",
    SUBMISSION_SERVICE_URL:process.env.SUBMISSION_SERVICE_URL || ""
};