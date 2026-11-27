import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import 'dotenv/config'                       // <-- dodano
import { connectDB, createPlayer, getTopHighscores } from './database.js' // <-- putanja

const app = express()
app.use(cors())
app.use(bodyParser.json())

await connectDB()

app.post('/api/highscore', async (req, res) => {
  const { name, score } = req.body
  const id = await createPlayer({ name, score })
  res.json({ id })
})

app.get('/api/highscores', async (req, res) => {
  try {
    const highscores = await getTopHighscores(10)
    res.json(highscores)
  } catch (err) {
    console.error('Greška kod dohvaćanja highscoreova:', err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log('Highscore backend running on port ' + PORT))
