const mogoose = require('mongoose');

const urlSchema = new mogoose.Schema({
    shortId:{
        type: String,
        required: true,
        unique: true
    },
    redirectURL:{
        type: String,
        required: true
    },
    visitHistory:[{timestamp:{type: Number}}]
},{timestamps: true});

const URL = mogoose.model('URL', urlSchema);
module.exports = URL;