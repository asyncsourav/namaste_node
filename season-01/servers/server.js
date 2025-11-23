
const http = require('http');

const server = http.createServer((req, res) => {
    
    if (req.url === '/getData') {
        res.end('There is no secret data...');
    }

    res.end('hello world!');
});

server.listen(7777)
