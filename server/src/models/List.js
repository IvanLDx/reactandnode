class List {
	static forEach(callback) {
		this.list.forEach((instance, i) => {
			callback(instance, i);
		});
	}

	static find(callback) {
		return this.list.find((instance) => {
			return callback(instance);
		});
	}

	static findByID(id) {
		return this.list.find((instance) => {
			return instance.id === id;
		});
	}

	static delete(id) {
		this.list.forEach((element, i) => {
			if (element.id === id) {
				this.list.splice(i, 1);
			}
		});
	}

	static create(config) {
		const instance = new this(config);
		this.list.push(instance);
		return instance;
	}

	static list = [];
}

module.exports = List;
