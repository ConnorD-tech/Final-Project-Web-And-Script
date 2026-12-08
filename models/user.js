//new/////////////////////////////////////////////////
let mongoose = require('mongoose');
const { transformAuthInfo } = require('passport');
let passportLocalMongoose = require('passport-local-mongoose').default;
const { MissingPasswordError } = require('passport-local-mongoose/dist/lib/errors');

let User = mongoose.Schema({
    username:
    {
        type:String,
        default:'',
        trim:true,
        required:'username is required'
    },
    // password:
    // {
    //     type:String,
    //     default:'',
    //     trim:true,
    //     required:'password is required'
    // },
    email:
    {
        type:String,
        default:'',
        trim:true,
        required:'email is required'
    },
    displayName:
    {
        type:String,
        default:'',
        trim:true,
        required:'display name is required'
    },
    created:
    {
        type:Date,
        default:Date.now
    },
    updated:
    {
        type:Date,
        default:Date.now
    }

},
{
    Collection: 'user'

})

let options = ({ missingPasswordError: 'Wrong / Missing Password' });
User.plugin(passportLocalMongoose, options);
module.exports.User=mongoose.model('User', User);
////////////////////////////////////////////////////////////////////////