const Server = require('./src');

global.dirName = __dirname;
global.include = (url) => {
	return require(__dirname + '/src/' + url);
};

const Socket = include('Socket');

var io = require('socket.io')(Server.start(dirName), {});
io.sockets.on('connection', function (socket) {
	Socket.create(socket);

	socket.on('disconnect', function () {
		Socket.delete(socket.id);
	});
});
