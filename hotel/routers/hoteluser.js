const express = require('express');
const Hotel = require('../models/hotel');
const router = express.Router();

router.get('/', (req, res) => {
    const hotels = Hotel.fetchAll(); // fetch all registered hotels
    res.render('hotel', { registeredhotels: hotels }); // ⚠️ pass it to EJS
});

module.exports = router;
