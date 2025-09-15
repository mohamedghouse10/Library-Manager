//app.jsx
require('dotenv').config();

const express=require('express');
const app= express();
const port=process.env.PORT || 3000;
const bodyparser= require('body-parser');
const exhb=require('express-handlebars');
const dbo=require('./db.js');//importing db file
const ObjectID=dbo.ObjectID;


//middle-ware config
app.use(bodyparser.urlencoded({extended:true}));
//Serve static files(css,img,js)
app.use(express.static(__dirname+'/public'));

//config handlebars
//registering hbs as engine.
app.engine('hbs',exhb.engine({layoutsDir:'views/', defaultLayout: 'main', extname:'hbs'}));
//setting hbs as template engine
app.set('view engine', 'hbs');
//view the folder named "view"
app.set('views','views');

app.get('/',async(req,res)=>{
    //database creation
    let database= await dbo.getDatabase();
    //collection creation
    const collection=database.collection("books");
    //storing the docs on cursor variable
    const cursor=collection.find({});
    //to get all docs
    let books=await cursor.toArray();

    //message
    let message="";  
    
    let edit_id,edit_book;

    if(req.query.edit_id){
        edit_id=req.query.edit_id;
        edit_book=await collection.findOne({_id:new ObjectID(edit_id)})
    }

    if (req.query.delete_id) {
        const delete_id=req.query.delete_id;
        await collection.deleteOne({_id:new ObjectID(delete_id)});
        res.redirect('/?status=3');
    }
    
    switch (req.query.status) {
        case '1':
            message="Inserted successfully";
            break;
        case '2':
            message="Updated successfully";
            break;
        case '3':
            message="Deleted successfully";
            break;
    
        default:
            break;
    }

    res.render("main",{message, books,edit_id,edit_book});
});

//storing a book
app.post('/store_book',async(req,res)=>{
     let database= await dbo.getDatabase();
     const collection=database.collection("books");
    let book={title: req.body.title, author: req.body.author};
    await collection.insertOne(book);
    return res.redirect('/?status=1');
});

//updating a book
app.post('/update_book/:_id',async(req,res)=>{
     let database= await dbo.getDatabase();
     const collection=database.collection("books");
    let book={title: req.body.title, author: req.body.author};

    let edit_id=req.params._id;

    await collection.updateOne({_id:new ObjectID(edit_id)},{$set:book});
    return res.redirect('/?status=2');
});




app.listen(port,(req,res)=>{
    console.log(`listing to port ${port}.`);
})