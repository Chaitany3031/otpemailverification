require('dotenv').config()
const app = require('./src/app')
const connectDb = require('./src/libs/db.js')

connectDb()


const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log('running '+PORT)
})