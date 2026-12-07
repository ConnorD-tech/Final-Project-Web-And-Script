var express = require('express');
var router = express.Router();
var Form = require('../models/form');

async function renderHome(req, res, next) {
  try {
    const FormList = await Form.find();
    res.render('index', { title: 'Home', FormList });
  } catch (err) {
    next(err);
  }
}

router.get('/', renderHome);
router.get('/home', renderHome);

/* GET landing page. */
//When its "/" go to landingpage.ejs
router.get('/landingpage', function(req, res, next) {
  res.render('landingpage', { title: 'Landing Page' }); 
});

/* GET maker page. */
//When its "/" go to maker.ejs
router.get('/maker', function(req, res, next) {
  res.render('maker', { title: 'Maker' }); 
});

module.exports = router;


