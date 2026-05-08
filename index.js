const Express = require('express');
const CORS = require('cors');
const DOT_ENV = require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb')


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

        // get all user (cURD ->R)
        app.get("/users", async(req, res) => {
            const cursor = await users.find();
            const result = await cursor.toArray();
            res.send(result);
        });
        // get single user (FURD ->R)
        app.get("/users/:id", async(req, res) => {
            const id = req.params.id
            const singleuser = await users.findOne({ _id: new ObjectId(id) });
            console.log(singleuser)
            res.send({ singleuser: singleuser });
        });
        // delete single user (CURD ->D)
        app.delete("/users/:id", async(req, res) => {
            const id = req.params.id;
            const singledelete = await users.deleteOne({ _id: new ObjectId(id) });
            res.send(singledelete)
        });

        // add new user(CRUD->C)
        app.post("/users", async(req, res) => {
            const newuser = req.body
            const ressult = await users.insertOne(newuser)
            res.send(ressult);
        });

        // update single user(CRUD->U)
        app.patch("/users/:id", async(req, res) => {
            const userId = req.params.id;
            const updateInfo = req.body;
            const filter = {
                _id: new ObjectId(userId)
            };
            const updateDoc = {
                $set: {
                    name: updateInfo.name,
                    email: updateInfo.email,
                    role: updateInfo.role,
                }
            };
            const result = await users.updateOne(filter, updateDoc);
            console.log(result);
            res.send(result);



        })


        await client.db("admin").command({ ping: 1 });
        console.log("pinged to the deyployment your successfully connected the mongodb");
    } finally {
        // await client.close();
    }
};
run().catch(console.dir);


const app = Express();
app.use(CORS());
app.use(Express.json());


const port = process.env.PORT || 4000;
app.get("/", (req, res) => {
    res.send("hello welcome operation");
});



app.listen(port, () => {
    console.log(`server is running with http://localhost:${port}`);
});