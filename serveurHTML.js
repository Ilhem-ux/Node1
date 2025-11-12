const http = require('http');
const fs = require('fs');
const port = process.argv[2] || 3000;
const serveur = http.createServer((req, res) => {
  fs.readFile('index.html', (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Erreur : fichier introuvable');
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(data);
    }
  });
});
serveur.listen(port, () => {
  console.log(`Serveur HTML en marche sur le port ${port}`);
});
