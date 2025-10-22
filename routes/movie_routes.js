
const MovieController = require('../controllers/movie_controller')
const routes = (app) =>{
    app.post('/mba/api/v1/movies', MovieController.createMovie)
}

module.exports = routes