// streams are objects that let you to read data from the source and also help you to write data to a destination

// type of sreams 
// Readable: used for read operation
// writetable: write to a file
// duplex: used for both read and write(similar to TCP socket)
// transform:(zlips streams)  it's like a duplex stream, you output will be computer based and that will be base on oyur inpu

// advantages of streams: time efficiency and memory efficiency

const fs = require('fs')
const zlib = require('zlib') // for compression
const crypto = require('crypto') //used for encryption
const {Transform} = require('stream')

class EncryptStream extends Transform{
    constructor(key, vector) {
        super()
        this.key = key
        this.vector = vector
    }
    _transform(chunk, encoding, callback){
        const cipher = crypto.createCipheriv('aes-256-cbc', this.key, this.vector); // create a ciper object with the algorithm that we have created
        const encrypted = Buffer.concat([cipher.update(chunk), cipher.final()]) // encrypts the chunck(each chunk of data) you are going to pass
        this.push(encrypted)
        callback();
    }
}

const key = crypto.randomBytes(32); //create a 32 bytes key for encryption
const vector = crypto.randomBytes(16)

const ReadableStream = fs.createReadStream('input.txt')

// create a new gzip objects to compress stream of data
const gzipStream = zlib.createGzip(); 

// create encyption object to encrypt the data
const encryptSream = new EncryptStream(key, vector);

const writetableSteam = fs.createWriteStream('output.txt.gz.enc');


// read, compress, encrpyt, write

ReadableStream.pipe(gzipStream).pipe(encryptSream).pipe(writetableSteam)
console.log('streaming->compressing->writting data');
