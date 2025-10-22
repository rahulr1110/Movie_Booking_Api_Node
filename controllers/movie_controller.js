const Movie = require('../models/movie_model')
const createMovie =async (req,res)=>{
try {
    const movie = await Movie.create(req.body)
    return res.status(201).json({
        success : true,
        error : {},
        data : movie,
        message : "Successfully created a new movie"
    })
} catch (error) {
    return res.status(500).json({
        success : true,
        error : error,
        data : {},
        message : "something went wrong"
    })
}
}

module.exports = {
    createMovie
}