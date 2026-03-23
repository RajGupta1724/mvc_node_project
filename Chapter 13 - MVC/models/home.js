const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'homes.json'); // JSON file to store homes

class Home {
  constructor(houseName, location, price, rating, photoUrl) {
    this.houseName = houseName;
    this.location = location;
    this.price = price;
    this.rating = rating;
    this.photoUrl = photoUrl;
  }

  save(cb) {
    fs.readFile(dataPath, (err, fileContent) => {
      const homes = !err ? JSON.parse(fileContent) : [];
      homes.push(this);
      fs.writeFile(dataPath, JSON.stringify(homes), (err) => {
        cb();
      });
    });
  }

  static fetchAll(cb) {
    fs.readFile(dataPath, (err, fileContent) => {
      const homes = !err ? JSON.parse(fileContent) : [];
      cb(homes);
    });
  }
}

module.exports = Home;