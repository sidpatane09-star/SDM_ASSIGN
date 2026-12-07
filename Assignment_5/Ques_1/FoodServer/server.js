// import built in modules
const express = require('express')
const cors = require('cors')

// import user defined modules
const authUser = require('./utils/authuser')

//import the routers
const userRouter = require('./routes/user')
const foodRouter = require('./routes/food')
const orderRouter = require('./routes/order')

const app = express()

// middlewares
// app.use((req, res, next) => {
//     // for cors
//     res.setHeader('Access-Control-Allow-Origin', '*')
//     res.setHeader('Access-Control-Allow-Headers', '*')
//     next()
// })
app.use(cors())
app.use('/foodimage', express.static('FoodImages'))
app.use(express.json())
app.use(authUser)
app.use('/user', userRouter)
app.use('/food', foodRouter)
app.use('/order', orderRouter)

app.listen(4001, '0.0.0.0', () => {
    console.log('server started on port 4001')
})
