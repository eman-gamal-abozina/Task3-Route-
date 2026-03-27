console.log("task3")
// const fs=require('fs')
// const zlib=require('zlib')
// const gzip=zlib.createGzip()
// const readstream=fs.createReadStream('test.txt','utf-8')
// const writestream=fs.createWriteStream('write.txt.gz')
// readstream.pipe(gzip).pipe(writestream)
// const http=require('http')
// const fs=require('fs')
// const path=require('path')


// const server=http.createServer((req,res)=>{
//     const{method,url}=req

//     if(method==='POST' && url==='/user'){
//         let body=''
//         req.on('data',(chunk)=>{
//         body+=chunk.toString()
//         })
//         req.on('end',()=>{
//             let newUser=JSON.parse(body)
//             let filecontent=fs.readFileSync('users.json','utf8')
//             let users=JSON.parse(filecontent || '[]')
//             let lastId=users.length>0? users[users.length-1].id : 0
//             let newId=lastId+1

//             const {email}=newUser
//             const userexist=users.find(user=>user.email===email)
//             if(userexist){
//                 res.setHeader('Content-Type', 'application/json')
//                 res.statusCode = 400;
//                 res.end(JSON.stringify({ message: "exist email!" }))
//             }
//             else{
//             newUser.id=newId
//             users.push(newUser)
//             fs.writeFileSync('users.json', JSON.stringify(users,null,2))
//             res.setHeader('Content-Type', 'application/json')
//             res.end(JSON.stringify({ message: "Success!" }))
//             }
//         })
//         }
//                 else if(method==='GET' && url==='/user'){
//             let filecontent=fs.readFileSync('users.json','utf-8')
//             let users=JSON.parse(filecontent||'[]')
//             res.setHeader('Content-Type','application/json')
//             res.end(JSON.stringify(users))
//         }

//         else if(method==='PATCH' && url.startsWith('/user/')){
//             const parts=url.split('/')
//             const id=parts[2]
//              let body=''
//              req.on('data',(chunk)=>{
//                 body+=chunk
//              })
//              req.on('end',()=>{
//              const newUser=JSON.parse(body)
//              const filecontent=fs.readFileSync('users.json','utf-8')
//              let users=JSON.parse(filecontent || '[]')
//              const user=users.find(user=>user.id==id)
//              if(!user){
//                res.setHeader('Content-Type', 'application/json')
//                res.statusCode = 404;
//                return res.end(JSON.stringify({ message: "user not found!" }))
//              }
//              else{
//                 user.age=newUser.age
//                 fs.writeFileSync('users.json',JSON.stringify(users,null,2))
//                 res.setHeader('Content-Type', 'application/json')
//                 res.statusCode = 200;
//                 res.end(JSON.stringify({ message: "user age updated!" }))
//              }
        
//         })
//     }
//     else if(method=='GET' && url.startsWith('/user/')){
//         const parts=url.split('/')
//         const id=parts[2]
//         const filecontent=fs.readFileSync('users.json','utf-8')
//         const users=JSON.parse(filecontent)
//         const user=users.find(user=>user.id==id)
//         if(!user){
//             res.setHeader('Content-Type', 'application/json')
//             res.statusCode = 404;
//             res.end(JSON.stringify({ message: "user not found" }))
//              }
//         else{
//             res.end(JSON.stringify(user,null,2))
//         }
//         }
//     else if(method==='DELETE' && url.startsWith('/user/')){
//         const parts=url.split('/')
//         const id=parts[2]
//         const filecontent=fs.readFileSync('users.json','utf-8')
//         const users=JSON.parse(filecontent)
//         const newUsers=users.filter(user=>user.id!=id)
//         if(newUsers.length===users.length){
//          //   res.setHeader('Content-Type','application/json')
//             res.statusCode=404
//             res.end(JSON.stringify({message:"User not found"}))
//         }
//         else{
//             fs.writeFileSync('users.json',JSON.stringify(newUsers,null,2))
//             res.end(JSON.stringify({message:"User deleted sussfully"}))
//         }
//     }

//         else {
//     res.statusCode = 404;
//     res.end("Not Found");
// }
// })
// server.listen(3000,()=>{
//     console.log("Server is running on http://localhost:3000")
// })















// *********************
// المقالي
// The Comprehensive Definition of Node.js Event Loop
// 
// The Event Loop 
// is a control structure implemented by the libuv library.
//  It serves as the orchestrator of Node.js’s asynchronous, non-blocking I/O model.
//  Its primary function is to offload system-level tasks (Networking, File System) to the OS Kernel or the Libuv Thread Pool, 
// and then execute their respective callbacks in a specific, prioritized order.

// the Event Loop operates in six distinct phases during each Tick:::
// Timers: Executes callbacks scheduled by setTimeout() and setInterval() whose threshold has passed.
// Pending Callbacks: Executes I/O callbacks deferred to the next loop iteration (e.g., specific TCP errors).
// Idle, Prepare: Internal phase used only by the engine for preparation.
// Poll: The most critical phase; it retrieves new I/O events (requests, file data) and executes their callbacks. The loop may "block" here if there are no timers or immediates pending.
// Check: Executes callbacks scheduled by setImmediate().
// Close Callbacks: Executes cleanup callbacks like socket.on('close').
// Between these phases, the Microtask Queue (containing process.nextTick() and Promises) is exhausted immediately to ensure high-priority logic runs as soon as possible.

/*

2. What is Libuv and What Role Does It Play in Node.js?

Libuv is a C library used by Node.js to handle asynchronous operations.

It provides:

The event loop
The thread pool
Handling of file system and network operations

Role:
Libuv allows Node.js to perform non-blocking I/O operations, which makes it efficient and scalable.

3. How Does Node.js Handle Asynchronous Operations Under the Hood?

Node.js uses Libuv and the event loop to handle asynchronous operations.

Steps:

An async task (e.g., file read) is sent to Libuv
Libuv processes it using the OS or thread pool
When finished, the callback is placed in the event queue
The event loop moves it to the call stack for execution
4. Difference Between Call Stack, Event Queue, and Event Loop
Call Stack:
Where JavaScript executes functions (LIFO order)
Event Queue:
Stores callbacks of completed async operations
Event Loop:
Continuously checks if the call stack is empty and moves tasks from the queue to the stack
5. What is the Node.js Thread Pool and How to Set Its Size?

The thread pool is a group of worker threads used by Libuv to handle heavy tasks like:

File system operations
Cryptography
DNS

Default size:

4 threads

To change it
UV_THREADPOOL_SIZE=8 node app.js
6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?

Blocking Code:
Stops execution until the task is completed
Example:

fs.readFileSync('file.txt')

Non-Blocking Code:
Does not wait; continues execution and handles result later
Example:

fs.readFile('file.txt', callback)
ل
*/