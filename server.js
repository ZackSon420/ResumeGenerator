const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;

const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile(path.join(__dirname, 'enhancv_style_resume.html'), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading resume');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else if (req.url === '/old') {
        fs.readFile(path.join(__dirname, 'resume_preview.html'), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading resume');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    } else if (req.url === '/resume.md') {
        fs.readFile(path.join(__dirname, 'ATS_Friendly_Resume.md'), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading resume');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/markdown' });
            res.end(data);
        });
    } else if (req.url === '/summary.md') {
        fs.readFile(path.join(__dirname, 'ATS_Optimization_Summary.md'), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error loading summary');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/markdown' });
            res.end(data);
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Resume preview server running at http://localhost:${PORT}`);
    console.log('Available routes:');
    console.log('  / or /index.html - Enhancv-style ATS resume');
    console.log('  /old - Previous single-column resume');
    console.log('  /resume.md - Markdown resume');
    console.log('  /summary.md - ATS optimization summary');
});
