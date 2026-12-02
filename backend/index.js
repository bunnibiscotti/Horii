import express from 'express'
import cors from 'cors'

const app = express();

app.use(cors());
app.use(express.json())

app.get('/news', (req, res) => {
    console.log("You have found your way to the news page.")
    res.send('Test to the page!')
})

app.listen(3000, () => {
    console.log(`Listening to port: ${3000}`)
})