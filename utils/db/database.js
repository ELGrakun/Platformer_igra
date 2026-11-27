import { MongoClient, ObjectId } from 'mongodb'

const url = process.env.MONGO_URL               // <--- Atlas iz .env
const dbName = 'platformerGame'

let client
let db

export const connectDB = async () => {
  if (db) return db
  client = new MongoClient(url)                  // v6: bez useNewUrlParser/useUnifiedTopology
  await client.connect()
  db = client.db(dbName)
  console.log('Connected to MongoDB Atlas:', dbName)
  return db
}

export const disconnectDB = async () => {
  if (client) {
    await client.close()
    console.log('Disconnected from MongoDB')
  }
}

export const createPlayer = async (playerData) => {
  const database = await connectDB()
  const players = database.collection('players')
  const result = await players.insertOne(playerData)
  return result.insertedId
}

export const getPlayer = async (playerId) => {
  const database = await connectDB()
  const players = database.collection('players')
  return await players.findOne({ _id: new ObjectId(playerId) })
}

export const updatePlayer = async (playerId, updateData) => {
  const database = await connectDB()
  const players = database.collection('players')
  await players.updateOne({ _id: new ObjectId(playerId) }, { $set: updateData })
}

export const deletePlayer = async (playerId) => {
  const database = await connectDB()
  const players = database.collection('players')
  await players.deleteOne({ _id: new ObjectId(playerId) })
}

// sort -1 = veći score prvi (leaderboard)
export const getTopHighscores = async (limit = 10) => {
  const database = await connectDB()
  const players = database.collection('players')
  return await players.find().sort({ score: -1 }).limit(limit).toArray()
}
