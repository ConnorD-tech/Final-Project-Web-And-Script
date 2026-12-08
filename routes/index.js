var express = require('express');
var router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../db');
var Form = require('../models/form');

async function renderHome(req, res, next) {
  try {
    const FormList = await Form.find();
    res.render('index', { title: 'Home', FormList });
  } catch (err) {
    next(err);
  }
}


let userModel = require('../models/user');
let User = userModel.User; // alias


//login user
router.get('/login', (req, res, next) => {
    if(!req.user)
    {
        res.render('Auth/login', {
            title: "Login",
            message: req.flash('loginMessage'),
            displayName: req.user ? req.user.displayName : ''
        })
    }
    else
    {
        return res.redirect('/');
    }
}) 



router.get('/', async function renderHome(req, res, next) {
  try {
    const FormList = await Form.find();

    res.render('index', {
      title: 'Home',
      FormList,
      displayName: req.user ? req.user.displayName : ''
    });

  } catch (err) {
    next(err);
  }
});

router.get('/home', async function renderHome(req, res, next) {
  try {
    const FormList = await Form.find();

    res.render('index', {
      title: 'Home',
      FormList,
      displayName: req.user ? req.user.displayName : ''
    });

  } catch (err) {
    next(err);
  }
});


router.post('/login', (req,res,next) => {
  passport.authenticate('local', (err,user,info) => {
    if(err)
    {
      return next(err);
    }
    if(!user)
    {
      req.flash('loginMessage', 'Login failed. User not found.');
      return res.redirect('/login');
    }
    req.login(user, (err) => {
      if(err)
      {
        return next(err);
      }
      return res.redirect('/forms');
    });
  })(req,res,next)
})
//register user
router.get('/register', (req, res, next) => {
    if(!req.user)
    {
        res.render('Auth/register', {
            title: "Register",
            message: req.flash('registerMessage'),
            displayName: req.user ? req.user.displayName : ''
        })
    }
    else
    {
        return res.redirect('/');
    }
}) 

/* Register post opporation */
router.post('/register', async(req, res, next) => {
    try
    {
        let newUser = new User({
      username: req.body.username,
      //password: req.body.password,
      email: req.body.email,
      displayName: req.body.displayName
        });
        await User.register(newUser, req.body.password);
        req.flash('registerMessage', 'Registration successful. Please log in.');
        res.redirect('/forms');
    }
    catch(err){
      console.log('Error during registration:', err);
      if (err.name === 'UserExistsError') {
        req.flash('registerMessage', 'Registration failed. User already exists.');
      }
      else
      {
        req.flash('registerMessage', 'Registration failed. Please try again.');
      }
      return res.redirect('/register');
    }
})

/* GET logout */
router.get('/logout', (req, res, next) => {
    req.logout((err) => {
        if (err) 
        {
        return next(err);
        }

      })
      res.redirect('/');
  })         
/* GET landing page. */
//When its "/" go to landingpage.ejs
router.get('/landingpage', function(req, res, next) {
  res.render('landingpage', { title: 'Landing Page' }); 
});

/* GET maker page. */
//When its "/" go to maker.ejs
router.get('/maker', function(req, res, next) {
  res.render('maker', { title: 'Maker', 
   displayName: req.user ? req.user.displayName : '' }); 
});

module.exports = router;


