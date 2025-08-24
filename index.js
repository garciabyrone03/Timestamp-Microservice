// index.js
// where your node app starts

var express = require('express');
var app = express();
var cors = require('cors');

// Enable CORS
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Basic routing
app.get("/", function (req, res) {
res.sendFile(__dirname + '/views/index.html');
});

// First API endpoint
app.get("/api/hello", function (req, res) {
res.json({ greeting: 'hello API' });
});

// ✅ Timestamp Microservice Endpoint
app.get("/api/:date?", function (req, res) {
const dateParam = req.params.date;
let date;

if (!dateParam) {
date = new Date();
} else {
if (/^\d+$/.test(dateParam)) {
date = new Date(Number(dateParam));
} else {
date = new Date(dateParam);
}
}

if (date.toString() === "Invalid Date") {
return res.json({ error: "Invalid Date" });
}

res.json({
unix: date.getTime(),
utc: date.toUTCString(),
});
});

// Start the server
var listener = app.listen(process.env.PORT || 3000, function () {
console.log('Your app is listening on port ' + listener.address().port);
});