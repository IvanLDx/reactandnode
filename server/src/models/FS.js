const fs = require('fs');

function tryCatch(callback) {
	const result = {};
	try {
		result.file = callback();
		result.success = true;
	} catch (e) {
		result.message = e.message;
		result.error = true;
	}

	return result.success ? result.file : result;
}

class FS {
	constructor() {}

	static read(path) {
		return tryCatch(() => fs.readFileSync(path, 'utf-8'));
	}
}

module.exports = FS;
