require("dotenv").config();
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public")); // serves static HTML/JS files from public/

const client = new MongoClient(process.env.MONGO_URI);

async function startServer() {
    await client.connect();
    console.log("Connected to MongoDB!");

    const db = client.db("movie-lab");
    const movies = db.collection("movies");

    app.get("/api/movies", async (req, res) => {
        const result = await movies.find({}).toArray();
        res.json(result);
    }); // READ

    app.post("/api/movies", async (req, res) => {
        const { title, director, year, genre } = req.body;
        if (!title || !director || year === undefined || !genre) {
            return res.status(400).json({ error: "Title, director, year, and genre are required." });
        }
        const newMovie = {
            title,
            director,
            year: Number(year),
            genre
        };
        const result = await movies.insertOne(newMovie);
        res.status(201).json(result);
    }); // CREATE

    app.put("/api/movies/:id", async (req, res) => {
        const { title, director, year, genre } = req.body;
        const updatedMovie = {
            title,
            director,
            year: Number(year),
            genre
        };
        const result = await movies.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: updatedMovie }
        );
        res.json(result);
    }); // UPDATE

    app.delete("/api/movies/:id", async (req, res) => {
        const result = await movies.deleteOne({
            _id: new ObjectId(req.params.id)
        });
        res.json(result);
    }); // DELETE

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

startServer().catch(console.error);
