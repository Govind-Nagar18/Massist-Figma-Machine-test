import express, { Router } from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import adminrouter from './Router/adminrouter.js'

dotenv.config();
const app = express();
app.use(express.json())

app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))

mongoose.connect(process.env.DATABASE_URI)
.then(() => {console.log("Database has connected...")})
.catch(() => console.log('Database Error...'))

// Router
app.use('/register', adminrouter)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}`)
})