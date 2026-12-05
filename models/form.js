const mongoose = require("mongoose");

let formModel = mongoose.Schema({

},
{
    strict: false,
    collection:"Forms"
});
module.exports=mongoose.model('Form',formModel);