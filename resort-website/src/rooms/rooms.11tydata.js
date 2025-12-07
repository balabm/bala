const rooms = require('../data/rooms.js');

module.exports = rooms.map(room => ({
  ...room
}));
