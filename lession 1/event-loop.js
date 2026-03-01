// Event loop is a code mechanism in a node js that will help you to perform your none blocking I/O opreations.

// it goes through the following proceess :- timers(i.e it executes the callback), pending, idle, prepare, poll(retries new input and output events and execute I/o callback), check(execute set immediate calls), close(execute close event callbacks)


// microtask: exexcute immediatly after the current operation and  complete. e.g process.next, promises

// macrotask will be executed in the next iteration of the event loop. e.g setTimeout, setInterval, setImmediate, I/O

//    Call Stack
// → process.nextTick
// → Promises
// → Timers
// → Poll (I/O)
// → Check (setImmediate)
// → Close

const fs = require('fs');

const crypto = require('crypto');



console.log('1 script start');


setTimeout(()=> {
  console.log('2. setTimeout 0s callback(macrotask)');
  
}, 0);

setTimeout(()=> {
  console.log('3. setTimeout 0s callback (macrotask)');
  
}, 0);

setImmediate(()=> {
  console.log('4. setImmedaite  callback() check');
  
});

Promise.resolve().then(()=> {
  console.log('5. promise resolve (macrotask)');
  
})

process.nextTick(()=> {
    console.log('6. process.nexttick callback (microtask)');
    
})


fs.readFile(__filename, ()=>{
  console.log('7. file read operation (I/O) callback');
  
})

crypto.pbkdf2('secret', 'salt', 10000, 64, 'sha512', (err, key)=> {
  if(err) throw err
  console.log('8 pbkdf2 operation completed (CPU intensive task)');
  
})

console.log('9 script ends');
