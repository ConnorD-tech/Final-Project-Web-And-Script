let express = require('express');
let router = express.Router();

// connect my router with my model
let Game = require('../models/form');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const GameList = await Game.find();
        res.render('index.ejs',{

        })
    }
    catch(err){
        console.log(err);
        res.render('index.ejs',{
            error:'Error on Server'
        })
    }
})
/* Create Operation */
router.get('/add',async(req,res,next) => {
    try{

        });
    }
    catch(err){
        console.log(err);
        res.render('index.ejs',{
            error:'Error on Server'
      })
    }
});
router.post('/add',async(req,res,next) => {
    try{
        let newGame = Game({

        });
        Game.create(newGame).then(() => {
            res.redirect('/forms');
        })
    }
    catch(err){
        console.log(err);
        res.render('index.ejs',{
            error:'Error on Server'
      })
    } 
});

/* Update Operation */
router.get('/edit/:id',async(req,res,next) => {
    try{
        const id = req.params.id;
        const formToEdit = await Game.findById(id);
        res.render('Games/edit',{
            title:'Edit Game',
            Game:formToEdit
        })
    }
    catch(err){
        console.log(err);
        res.render('Games/list',{
            error:'Error on Server'
      })
    } 
})
router.post('/edit/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        let updatedGame = Game({
            "_id":id,
            "name":req.body.name,
            "author":req.body.author,
            "published":req.body.published,
            "description":req.body.description,
            "timeToComplete":req.body.timeToComplete,
            "price":req.body.price
        });
        Game.findByIdAndUpdate(id,updatedGame).then(() => {
            res.redirect('/index.ejs');
        })
    }
    catch(err){
        console.log(err);
        res.render('index.ejs',{
            error:'Error on Server'
      })
    } 
})
/* Delete Operation */
router.get('/delete/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        Game.deleteOne({_id:id}).then(() => {
            res.redirect('/forms');
        })
    }
    catch(err){
        console.log(err);
        res.render('index.ejs',{
            error:'Error on Server'
      })
    }
})

module.exports = router;