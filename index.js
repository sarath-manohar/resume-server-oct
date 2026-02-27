//import json server
const jsonServer = require('json-server')
// create resume-server
const rbServer = jsonServer.create()
// router
const router = jsonServer.router('db.json')
// middileware
const middileware = jsonServer.defaults()


// PORT
const PORT = 4000

// create a middileware for rb-server
rbServer.use(middileware)

// router for rb-server

rbServer.use(router)

rbServer.listen(PORT,()=>{
    console.log(`RB-Server started running at PORT:${PORT}....waiting for the client request..`);
    
})