require("dotenv").config(); // loads MONGO_URI from .env into process.env
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

async function main() {
    try {
        await client.connect();
        console.log("Connected to MongoDB!");

        const db = client.db("movie-lab");
        const collection = db.collection("movies");
        const movies = await collection.find({}).toArray();
        console.log(movies);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await client.close(); // closes the one-time test connection
    }
}

main();
