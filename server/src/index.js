var express = require('express');
const path = require('path');
const cors = require('cors');
const fs = require('fs');
var app = express();
var serv = require('http').Server(app);

const Server = {
	start(dir) {
		console.info(dir);
		app.use(cors());
		app.use(express.json());
		app.use('/client', express.static(dir + '/client'));

		app.post('/api/dishes', (req, res) => {
			const dish = req.body;
			const filePath = path.join(__dirname, '../data/dishes.json');
			let dishes = [];
			if (fs.existsSync(filePath)) {
				const data = fs.readFileSync(filePath);
				dishes = JSON.parse(data);
			}
			dishes.push(dish);
			fs.writeFileSync(filePath, JSON.stringify(dishes, null, 2));
			res.status(201).json({ message: 'Dish saved!' });
		});

		app.get('/api/dishes', (req, res) => {
			const filePath = path.join(__dirname, '../data/dishes.json');
			let dishes = [];
			if (fs.existsSync(filePath)) {
				const data = fs.readFileSync(filePath);
				dishes = JSON.parse(data);
			}
			res.json(dishes);
		});

		serv.listen(5000);
		return serv;
	},
	sockets: [],
	FPS: 60
};

module.exports = Server;
