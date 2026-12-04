import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.js'


const app = express();
dotenv.config();


console.log("Allowed origin:", process.env.CLIENT_URL || 'http://localhost:5173')

app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
}));
app.use(express.json())
app.use(cookieParser());

const PORT =  process.env.PORT || 5000

app.use("/api/auth", authRoutes);

app.get('/news', (req, res) => {
    console.log("You have found your way to the news page.")
    res.send('I like frogs')
})

app.listen(PORT, () => {
    console.log(`Listening to port: ${PORT}`)
})