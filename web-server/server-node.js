const http = require("http");

const hostname = "127.0.0.1";
const port = 3001

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.statusCode = 200
        res.setHeader('Content-Type','text/plain')
        res.end("Hello, how are you")
    }else if(req.url === "/ice-tea"){
        res.statusCode = 200
        res.setHeader('Content-Type','text/plain')
        res.end("Thanks for ordering ice tea, its really hot")
    }else{
        res.statusCode = 404
        res.setHeader('Content-Type','text/plain')
        res.end("Page not found")
    }
})

server.listen(port, hostname, () => {
    console.log(`Server i listening at http://${hostname}:${port}`)
})