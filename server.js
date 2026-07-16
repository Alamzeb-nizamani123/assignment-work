const express = require("express")
    const {MongoClient} = require("mongodb");
    const app = express();
    app.use(express.json());

    const URL = "mongodb://127.0.0.1:27017";
    const DB_NAME = "mydatabase";
    const PORT = 3000;

    async function connectDB() {
    const client = await MongoClient.connect(URL);
    return client.db(DB_NAME);
    }

    app.get("/", (req, res) => {
    res.send("Welcome to Books API");
});

    //create book
    app.post("/books", async (req,res) =>{

        try{
            const db = await connectDB();
            
            const result = await db.collection("books").insertOne({
                name : req.body.name,
                price : req.body.price
            });
            
            res.status(201).json({
                message: "Book created successfully",
                result
            });
            
        } catch (err){
            res.status(500).json({error:err.message});
        }
    });
      //fetch all books
      app.get("/books", async (req,res) =>{
        try {
        
            const db = await connectDB();

            
            const books = await db.collection("books").find().toArray();

            res.json(books);
        } catch (err) {
            res.status(500).json({error: err.message });
        }
      });

      //delete book
      app.delete("/books/:name", async(req,res)=> {
        try {
             
            const db =await connectDB();
            const result = await db.collection("books").deleteOne({
                name : req.params.name
            });

            res.json({
                message: "book deleted successfully",
                result
            });
        }catch (err) {
            res.status(500).json({ error: err.message});
        }

    });

    app.listen(PORT, () =>{
        console.log(`server is running on port ${PORT}`);
    });