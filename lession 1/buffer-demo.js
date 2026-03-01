// buffer are object that normally help you to handle binary data e.g  images data.
// they have fixed length. (once created, the size you cannot change)
// it is more efficeient for represneting binary data and normal strings

// some use cases are:- 
// file system oparation, cryptography, image-processing

// simple way to create a buffer
const buffOne = Buffer.alloc(10) // allocate a buffer of 10 bytes -> zeros
console.log(buffOne);


// How to create a buffer from a string: create buffer base on the string you have provided
const bufferFromString = Buffer.from('Hello')
console.log(bufferFromString);


// how to create buffer from array of integers
const bufferFromArrayInt = Buffer.from([1,2,3,4,5,0])
console.log(bufferFromArrayInt);


// write a string to a buffer

buffOne.write('node js')

console.log('after writing node js to bufferOne', buffOne.toString());



// read a single byte from a buffer
console.log(bufferFromString[0]);

// slice a buffer from a certain position
console.log(bufferFromString.slice(0, 3));

const concatBuffer = Buffer.concat([buffOne, bufferFromString])
console.log(concatBuffer);

console.log(concatBuffer.toJSON());




