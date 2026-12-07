// import built in modules 
const express = require('express')
const cryptojs = require('crypto-js')
const jwt = require('jsonwebtoken')

// import user defined modules 
const pool = require('../db/pool')
const result = require('../utils/result')
const config = require('../utils/config')

const router = express.Router()

// user registration
router.post('/signup', async (req, res) => {
    const { name, email, password, mobile } = req.body
    const hashedPassword = cryptojs.SHA256(password)
    const sql = 'INSERT INTO user(name,email,password,mobile) VALUES (?,?,?,?)'
    try {
        const data = await pool.query(sql, [name, email, hashedPassword, mobile])
        res.send(result.successResult(data[0]))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

// user login
router.post('/signin', async (req, res) => {
    const { email, password } = req.body
    const hashedPassword = cryptojs.SHA256(password)
    const sql = 'SELECT * FROM user WHERE email = ? AND password = ?'
    try {
        const data = await pool.query(sql, [email, hashedPassword])
        if (data[0].length == 0)
            res.send(result.errorResult('Invalid email or password'))
        else {
            const dbUser = data[0][0]
            const payload = { uid: dbUser.uid }
            const token = jwt.sign(payload, config.SECRET)
            const user = {
                name: dbUser.name,
                email: dbUser.email,
                mobile: dbUser.mobile,
                token
            }
            res.send(result.successResult(user))
        }
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

// get user profile
router.get('/', async (req, res) => {
    const sql = 'SELECT * FROM user WHERE uid = ?'
    try {
        const data = await pool.query(sql, [req.headers.uid])
        const user = data[0][0];
        delete user.uid
        delete user.password
        res.send(result.successResult(user))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

// update user mobile
router.put('/', async (req, res) => {
    const sql = 'UPDATE user SET mobile = ? WHERE uid = ?'
    try {
        const data = await pool.query(sql, [req.body.mobile, req.headers.uid])
        res.send(result.successResult(data[0]))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

module.exports = router