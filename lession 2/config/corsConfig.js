const cors = require('cors')


const configureCors = () =>{
    return cors({
        // origin -> tell which origin should be allowed to access/use your api 
        origin : (origin, callback)=>{
            const allowedOrigins = [
                'http://localhost:3000', //local dev
                'https://yourproductdomain' //production domain
            ]

            if(!origin || allowedOrigins.indexOf(origin !== -1)){
                callback(null, true) //giving permission so that request can be allowed
            } else {
                callback(new Error('Not allowed by cors'))
            }
        },
        methods:['GET', 'POST', 'PUT','DELETE'],
        allowedHeaders : [
            'Content-Type',
            'Áuthorization',
            'Áccept-Version'
        ],
        exposedHeaders : ['X-Total-Count', 'Content-Range'], //epxpose all headers that can be exposed to the client in the response
        credentials : true, // this will enable support for cookies and authorization headers
        preflightContinue : false, // if you pass this as fales, it means the cors middleware will handle your preflight request authomatically to the next handler
        maxAge : 600, // this will simply catch your preflight response for 10 minutes(600 secs). the reason is because it will help you to avoid sending options, request multiple times
        optionsSuccessStatus : 204,  //used for no content: successfull opion request. it provides success code to use for successfull option request
    })
}

module.exports = {configureCors};