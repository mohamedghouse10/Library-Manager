//db.jsx
require('dotenv').config();
const mongodb=require('mongodb');
//mongoClient is a class
const MongoClient=mongodb.MongoClient;
const ObjectID=mongodb.ObjectId;
let database;



//code for database connection
async function getDatabase() {
    //connecting
    const client= await MongoClient.connect(process.env.MONGO_URI);
    //Creating a database called "library"
    database=client.db(process.env.DB_NAME);

        if(!database){
            console.log('Database not connected'); 
        }
        return database;
}

module.exports={
    getDatabase,
    ObjectID
}