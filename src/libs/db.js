const mongoose = require('mongoose')

async function connectDb() {
    try {
        mongoose.connect(process.env.MONGODB_URL)
        console.log('connected db')
    } catch (error) {
        console.error('failed '+error)
    }
}

module.exports = connectDb