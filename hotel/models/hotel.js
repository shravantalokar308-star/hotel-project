const registeredhotels = [];
const path = require('path');
const fs = require('fs');
const rootdir=require('../utils/pathutils')
module.exports = class Hotel {
    constructor(hname, hadd, hprice, hrating, himage) {
        this.hname = hname;
        this.hadd = hadd;
        this.hprice = hprice;
        this.hrating = hrating;
        this.himage = himage;
    }

    save() {
        registeredhotels.push(this);

       const homedatapath = path.join(rootdir,'data', 'hotels.json');
        fs.writeFileSync(homedatapath, JSON.stringify(registeredhotels), error => {
                console.error("Error writing file:", error);
        });
    }

 static fetchAll() {
    const filePath = path.join(__dirname, '../data/hotels.json');
    if (fs.existsSync(filePath)) {
        const fileData = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(fileData);
    }
    return [];
}

};
