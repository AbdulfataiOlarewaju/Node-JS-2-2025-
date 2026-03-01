require('dotenv').config()
const express = require('express')
const {configureCors} = require('./config/corsConfig');
const { requestLogger, addTimeStamp } = require('./middleware/custom-middleware');
const  {globalErrorHandler} = require('./middleware/errorHandler')
const {urlVersioning} = require('./middleware/apiVersioning')
const {createBasicRateLimiter} = require('./middleware/rateLimiting')
const app = express()
const itemsRoutes = require('./routes/items-routes')



const PORT = process.env.PORT || 3000;

// express json middleware

app.use(requestLogger)
app.use(addTimeStamp)
app.use(configureCors());

app.use(express());
app.use(createBasicRateLimiter(100, 15*60*1000)) //means make 100 request per 15 minites

app.use(urlVersioning('v1'));
app.use('/api/vi', itemsRoutes)

app.use(globalErrorHandler);


app.listen(PORT, ()=>{ 
    console.log(`server is now running on port ${PORT}`);   
    
})