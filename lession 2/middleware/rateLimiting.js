

const rateLimit = require('express-rate-limit');

const createBasicRateLimiter = (maxRequests, time)=>{
    return rateLimit({
       max : maxRequests, //maximum number of request that is allowd in the given time
       windowMs : time,
       message : 'too many requests, please try again later',
       standardHeaders : true, //enable rateLimit header or return rate limit info in the rateLimit
       legacyHeaders : false, //disable the legagy header we dont want to pass
    })
}

module.exports = {
    createBasicRateLimiter
}