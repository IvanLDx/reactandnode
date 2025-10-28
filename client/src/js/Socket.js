import { stage } from './Stage.js';

let socket = null;

export class Socket {
	constructor() {
		this.init();
	}
	init() {
		socket = Socket.getLibrary();

		socket.on('disconnect', (reason) => {
			stage.change('login');
			stage.sendDisconnectedMsg();
		});
	}

	static start() {
		return this.get();
	}

	static get() {
		if (!this.instance) {
			this.instance = new Socket();
		}

		return this.instance;
	}

	static instance = null;

	static getLibrary() {
		if (!this.io) {
			this.io = io();
		}

		return this.io;
	}

	static io = null;
}
