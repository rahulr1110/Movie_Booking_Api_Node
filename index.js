const express = require('express')
const bodyParser = require('body-parser')
const env = require('dotenv')
const mongose = require('mongoose')

env.config()

const app  = express()


app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())

app.get('/home',(req,res)=>{
    console.log("hitting /home");
    return res.json({
        success : true,
        message : "Fetched home"
    })
    
})

app.listen(process.env.PORT,async ()=>{
    console.log("server started on port 3000");

    await mongose.connect(process.env.MONGO_DB)
    console.log("successfully connected to mongo");
    
    
})