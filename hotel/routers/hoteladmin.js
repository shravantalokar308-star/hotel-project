const express = require('express');
const path = require('path');
const Hotel = require('../models/hotel');

const hoteladmin = express.Router();

// ✅ Show the "Add Hotel" form page (GET request)
hoteladmin.get('/admin/addhotel', (req, res) => {
    res.sendFile(path.join(__dirname, '../views', 'addhotel.html'));
});

// ✅ Handle form submission (POST request)
hoteladmin.post('/admin/hotelsuccess', (req, res) => {
    const { hname, hadd, hprice, hrating, himage } = req.body;

    // Create a new hotel object using your class
    const newHotel = new Hotel(hname, hadd, hprice, hrating, himage);
    newHotel.save();

    console.log("Hotel saved:", newHotel);

    // Redirect or send confirmation
    res.sendFile(path.join(__dirname, '../views', 'hotelsuccess.html'));
});

module.exports = { hoteladmin };
