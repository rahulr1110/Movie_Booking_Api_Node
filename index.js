const express = require('express')
const bodyParser = require('body-parser')
const env = require('dotenv')
const mongose = require('mongoose')

const MovieRoutes = require('./routes/movie_routes')

env.config()
const app  = express()


app.use(bodyParser.urlencoded({extended: true}))
app.use(bodyParser.json())
MovieRoutes(app)

app.get('/home',(req,res)=>{
    console.log("hitting /home");
    return res.json({
        success : true,
        message : "Fetched home"
    })
    
})

app.listen(process.env.PORT,async ()=>{
    console.log("server started on port 3000");
    try {
        
    await mongose.connect(process.env.MONGO_DB)
    console.log("successfully connected to mongo");
    // await Movie.create({
    //     name : "Baccahn Pandey",
    //     description : "comedy",
    //     casts :["Akshay kumar", "Kirti sanon"],
    //     director : "Farhd Sanji",
    //     trailerUrl : "http://baccahnpandey/trailer/1",
    //     language : "Hindi",
    //     releaseDate : "18-06-2022",
    //     releaseStatus : "RELEASED"

    // })
    } catch (error) {
    console.log("not able to connect");
    }
    
    
})