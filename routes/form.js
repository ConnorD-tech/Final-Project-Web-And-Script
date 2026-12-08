let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../db');
// connect my router with my model
let Form = require('../models/form');
function requireAuth(req,res,next)
{
    if(!req.isAuthenticated())
    {
        return res.redirect('/login');
    }
    next();
}


/* Read Operation */
router.get('/',async(req,res,next) => {
    try{
        const FormList = await Form.find();
        res.render('Forms/list',{
            title:'Forms',
            displayName:req.user ? req.user.displayName : '',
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
            title:'Add Form',
            displayName:req.user ? req.user.displayName : ''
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

        if (!formToEdit) {
            return res.status(404).render('Forms/edit',{
                title:'Edit Form',
                displayName:req.user ? req.user.displayName : '',
                form:null
            });
        }

        res.render('Forms/edit',{
            title:'Edit Form',
            form:formToEdit
        })
    }
    catch(err){
        next(err);
    } 
})
router.post('/edit/:id',async(req,res,next) => {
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

        const updatedForm = await Form.findByIdAndUpdate(req.params.id, {
            nameOfQuiz: nameOfQuiz.trim(),
            questions: savedQuestions
        });
        if (!updatedForm) {
            return res.status(404).json({ error: 'Quiz not found.' });
        }
        res.json({ redirect: '/forms' });
    }
    catch(err){
        next(err);
    } 
})
/* Delete Operation */
router.get('/delete/:id',async(req,res,next) => {
    try{
        let id = req.params.id;
        await Form.deleteOne({_id:id});
        res.redirect('/forms');
    }
    catch(err){
        console.log(err);
        res.render('Forms/list',{
            error:'Error on Server'
      })
    }
})
module.exports = router;
