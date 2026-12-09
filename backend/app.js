import express from "express"
import helmet from "helmet"
import cors from "cors"
import cookieParser from "cookie-parser"
import errorHandler from "./middleware/errorHandler.js"
import studentRouter from "./route/studentRouter.js"
import aiRouter from "./route/aiRouter.js"

const app = express()

// CORS configuration - keep this first
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

// Middlewares
app.use(express.json())
app.use("/api/ai",aiRouter)
//Read cooki-Parser
app.use(cookieParser())


app.use(helmet({ crossOriginResourcePolicy: false }))

// Student routes
app.use("/api/students", studentRouter)

// Simple API route
app.get("/api/student", (req, res) => {
    res.json({
        message: "Student API Routes"
    })
})

app.get("/health", (req, res )=>{
    res.status(200).json({
        success: true,
        mesaage: "Backend is running"
    });
})

app.use(errorHandler)

export default app