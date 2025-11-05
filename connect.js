const mogoose = require('mongoose');

async function connectDB(url){
    return mogoose.connect(url);
};

module.exports = {
    connectDB

};