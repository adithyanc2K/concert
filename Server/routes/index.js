
var apiRouter = require('express').Router();
const v1Router = require('../routes/v1/index')
/* GET home page. */
apiRouter.use('/v1',v1Router);

module.exports = apiRouter;
