const Express = require('express');
const CORS = require('cors');
const DOT_ENV = require("dotenv").config();
const { MongoClient, ServerApiVersion } = require('mongodb')


const uri = process.env.DB_URL;
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});


const run = async() => {
    try {
        await client.connect();
        const db = client.db("simpleCRUD");
        const users = db.collection("users");

        app.get("/users", async(req, res) => {
            const cursor = await users.find();
            const result = await cursor.toArray();
            res.send(result);
        });


        await client.db("admin").command({ ping: 1 });
        console.log("pinged to the deyployment your successfully connected the mongodb");
    } finally {
        // await client.close();
    }
};
run().catch(console.dir);


const app = Express();
app.use(CORS());


const port = process.env.PORT || 4000;
app.get("/", (req, res) => {
    res.send("hello welcome operation");
});



app.listen(port, () => {
    console.log(`server is running with http://localhost:${port}`);
});