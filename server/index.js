import express from "express"
import dotenv from "dotenv"
import { connectDb } from "./lib/db.js"
import authRouter from "./routes/auth.route.js"
import contentRouter from "./routes/content.route.js"
dotenv.config()
import cookieParser from "cookie-parser"
import cors from "cors"

const app = express()
app.use(
    cors({
        origin:process.env.CLIENT_URL,
        credentials:true
    })
)

app.use(express.json())
app.use(cookieParser())

const PORT = process.env.PORT || 3000

app.get("/health",(req,res)=>{
    res.json("Hello from server");
});

app.use("/api/auth",authRouter)
app.use("/api/content",contentRouter)

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
    connectDb();
});