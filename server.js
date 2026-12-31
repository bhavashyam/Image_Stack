const path = require('path');

//server creation 
const express=require('express')
const app=express()

// Serve frontend files
app.use(express.static(path.join(__dirname, 'frontend')));

// Display index.html at the root URL
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});
//data base creation
const mongoose=require('mongoose')
const uploadFile=require('./storage_service')
async function connectDB(){
    await mongoose.connect(process.env.Mongo_URI) //can get from copy string in mongodb compass if cluster already existing
    console.log("DB connected");
}
app.use(express.json()) // must middleware for image it cant do any thing so
const cors=require('cors')
app.use(cors())
//install multer middleware
const multer=require('multer')
const upload=multer({storage: multer.memoryStorage()}) //if upload is used then multer forces server to store image send by frontend to store in server's RAM, multer stores the file in file section of request, multer stores actual image in buffer property of file

//creating schema
const dataSchema=new mongoose.Schema({
    "image": String,
    "caption": String
})

const dataModel=mongoose.model("post",dataSchema) // here post is collection name inside firstbase database, dataschema is the type of data stored

// post API from frontend to database
app.post("/create-post",upload.single("image"),async (req,res)=>{  // from body "single"->only one file, with property name "image" see line 21
        console.log(req.body)
        console.log(req.file)
        const result=await uploadFile(req.file.buffer)//get into file section of request then get buffer property details that is actual image
        console.log(result) // imagekit deploys file and that details are returned to result,below result.url is deployed of file

        const post= await dataModel.create({  //posting into database
            image:result.url,                       // if you have image online URL directly write here if want from local machine first
            caption: req.body.caption               //above continuation: deploy in imagekit get deployed url from imagekit
        })
        return res.status(201).json({
            "msg":"posted successfully",
            "post":post
        })
})

app.get("/posts",async (req,res)=>{

    const posts=await dataModel.find() // returns all records in database
    res.status(200).json({
        "msg":"successfully got details",
        "posts": posts
    })
})

//deploy in render start server
async function startServer(){
    try{

    await connectDB()

    const PORT=process.env.PORT

    app.listen(PORT,"0.0.0.0",()=>{
          
        console.log(`server is running on PORT ${PORT}`) 
    })

    }catch(err){
        console.error(err)
    }

} 
startServer()