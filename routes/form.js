let express = require('express');
let router = express.Router();

// connect my router with my model
let Form = require('../models/form');

/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const FormList = await Form.find();
        res.render('Forms/list',{
            title:'Forms',
            FormList:FormList
        })
    }
    catch(err){
        next(err);
    }
})
/* Create Operation */
router.get('/add',async(req,res,next) => {
    try{
        res.render('Forms/add',{
            title:'Add Form'
        });
    }
    catch(err){
        next(err);
    }
});
router.post('/add',async(req,res,next) => {
    try{
        const { nameOfQuiz, questions } = req.body || {};
        if (typeof nameOfQuiz !== 'string' || !nameOfQuiz.trim() ||
            !Array.isArray(questions) || questions.length === 0) {
            return res.status(400).json({
                error: 'Enter a quiz name and add at least one question.'
            });
        }

        const savedQuestions = [];
        for (const question of questions) {
            if (!question || typeof question.prompt !== 'string' ||
                !question.prompt.trim()) {
                return res.status(400).json({
                    error: 'Every question must have a prompt.'
                });
            }

            if (question.type === 'shortAnswer') {
                savedQuestions.push({
                    type: question.type,
                    prompt: question.prompt.trim()
                });
                continue;
            }

            if (question.type !== 'multipleChoice' ||
                !Array.isArray(question.options) ||
                question.options.length < 2 ||
                question.options.some(option =>
                    typeof option !== 'string' || !option.trim()
                )) {
                return res.status(400).json({
                    error: 'Multiple-choice questions need at least two non-empty options.'
                });
            }

            savedQuestions.push({
                type: question.type,
                prompt: question.prompt.trim(),
                options: question.options.map(option => option.trim())
            });
        }

        await Form.create({
            nameOfQuiz: nameOfQuiz.trim(),
            questions: savedQuestions
        });
        res.status(201).json({ redirect: '/forms' });
    }
    catch(err){
        console.error(err);
        res.status(500).json({ error: 'Could not save the quiz. Check the server logs.' });
    } 
});

/* Update Operation */
router.get('/edit/:id',async(req,res,next) => {
    try{
        const id = req.params.id;
        const formToEdit = await Form.findById(id);
        res.render('Forms/edit',{
            title:'Edit Form',
            Form:formToEdit
        })
    }
    catch(err){
        console.log(err);
        res.render('Forms/list',{
            error:'Error on Server'
      })
    } 
})
router.post('/edit/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        let updatedForm = Form({
            "_id":id,
            "name":req.body.name,
            "author":req.body.author,
            "published":req.body.published,
            "description":req.body.description,
            "timeToComplete":req.body.timeToComplete,
            "price":req.body.price
        });
        Form.findByIdAndUpdate(id,updatedForm).then(() => {
            res.redirect('/forms');
        })
    }
    catch(err){
        console.log(err);
        res.render('Forms/list',{
            error:'Error on Server'
      })
    } 
})
/* Delete Operation */
/*
router.get('/delete/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        Form.deleteOne({_id:id}).then(() => {
            res.redirect('/forms');
        })
    }
    catch(err){
        console.log(err);
        res.render('Forms/list',{
            error:'Error on Server'
      })
    }
})
*/
module.exports = router;