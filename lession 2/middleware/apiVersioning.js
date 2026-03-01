

const urlVersioning =(version) =>(req, res, next) =>{
    if(req.path.startWith(`/api/${version}`)){
        next()
    } else {
        res.status(400).json({
            success : false,
            error : 'Api version is not supported'
        })
    }
}

// Another way
const headerVersioning =(version) => (req, res, next) =>{
    if(req.get('Accept-version' === version)){
        next()
    } else {
        res.status(400).json({
            success : false,
            error : 'Api version is not supported'
        })
    }
}


// Another way
const contentTypeVersioning =(version)=>(req, res, next)=>{
    const contentType = req.get('Content-Type')
    if(contentType && contentType.includes(`application/vnd.api.${version} + json`)){
        next()
    } else {
        res.status(400).json({
            success : false,
            error : 'Api version is not supported'
        })
    }
}


module.exports = {
    urlVersioning,
    headerVersioning,
     contentTypeVersioning
}