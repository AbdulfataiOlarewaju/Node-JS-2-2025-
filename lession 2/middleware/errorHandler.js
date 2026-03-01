


// custom error class
class ApiError extends Error{
    constructor(message, statusCode){
        super(message)
        this.statusCode = statusCode;
        this.name = 'ApiError' // set error type to API Error
    }
}


const asyncHandler = (fn) => (req, res, next)=>{
    Promise.resolve(fn(req, res, next)).catch(next) //it will make sure that this async function is properly awaited, so if there is any error, we are going to catch it and pass the error to the next middleware
} // what this async hanlde is doing is that it's helping us to wrap a function which will be async route handler and it will help us to catch error

const globalErrorHandler = (err, res, req, next) => {
    console.error(err.stack); // log the error stack

    if(err instanceof ApiError) {
        res.status(Error.statusCode).json({
            status : 'Error',
            message : err.message
        })
    }
    //if you also want to hanlde some mongoose related validation
    else if(err.name === 'ValidationError'){
        res.status(400).json({
            status : 'error',
            message : 'Validation Error'
        })
    }
    else {
        res.status(500).json({
            status : 'Error',
            message : 'An unexpected error occured'
        })
    }
}

module.exports = {
     ApiError,
     asyncHandler,
     globalErrorHandler
}