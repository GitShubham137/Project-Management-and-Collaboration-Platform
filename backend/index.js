import cors from "cors";
import express from "express";
// import { router } from "./routes.js";
// import { PORT } from "./env";
import mongoose from "mongoose";
import morgan from "morgan";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(cors({
    origin: process.env.FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(morgan("dev"));

//db connection
mongoose
    .connect(process.env.MONGODB_URL )
    .then(() => {console.log("Connected to MongoDB")})
    .catch((err) => {console.log("Error connecting to MongoDB: ",err)});

app.use(express.json());
// app.use(router);

app.get('/', async(req,res) => {
    res.status(200).json({message: "Hello world!"});
}); 


//error middleware
app.use((err, req, res, next) => {
    console.log(err.stack)
    res.status(500).json({message: "Internal server error"});
})

// not found middleware
app.use((req, res, next) => {
    res.status(404).json({message: "Not found"});
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});