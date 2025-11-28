const http = require('http');

const data = [
    { id: 1, sensor: "Inversor Central", estado: "Activo", potencia: "4500W" },
    { id: 2, sensor: "Panel Norte A1", estado: "Mantenimiento", potencia: "0W" },
    { id: 3, sensor: "Panel Sur B3", estado: "Activo", potencia: "3200W" },
    { id: 4, sensor: "Batería Respaldo", estado: "Cargando", potencia: "98%" }
];

const server = http.createServer((req, res) => {
    // Habilitar CORS para que el Frontend pueda consumir esto
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    if (req.url === '/api/sensores') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
    } else {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ mensaje: "API Solar v1.0 - Estado: Online" }));
    }
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`Backend API corriendo en puerto ${PORT}`);
});