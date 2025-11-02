const http = require('http');

const server = http.createServer((req, res) => {
    console.log(`Request received for URL: ${req.url}`);

    res.setHeader('Content-Type', 'text/html');

    if (req.url === '/home') {
        //When url = /home , return response as 'Welcome home'
        res.statusCode = 200;
        res.end('<h1>Welcome home</h1>');
    } else if (req.url === '/about') {
        //When url = /about, return response as 'Welcome to About Us'
        res.statusCode = 200;
        res.end('<h1>Welcome to About Us</h1>');
    } else if (req.url === '/node') {
        //When url =/node, return response as 'Welcome to my Node Js project'
        res.statusCode = 200;
        res.end('<h1>Welcome to my Node Js project</h1>');
    } else {
        //When url is anything else expect '/home,/about,/node' return 'Page Not Found' .﻿
        res.statusCode = 404;
        res.end('<h1>Page Not Found</h1>');
    }
});

const port = 3000;
server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
