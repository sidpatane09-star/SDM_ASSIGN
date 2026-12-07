const express = require('express')

const pool = require('../db/pool')
const result = require('../utils/result')

const router = express.Router()

// place a new order
router.post('/', async (req, res) => {
    const { total_amount, cartItems } = req.body
    const sql1 = 'INSERT INTO orders(uid, total_amount) VALUES(?,?)'
    const sql2 = 'INSERT INTO orderdetails(oid,fid,quantity) VALUES(?,?,?)'
    try {
        const data = await pool.query(sql1, [req.headers.uid, total_amount])
        const oid = data[0].insertId
        for (food of cartItems)
            await pool.query(sql2, [oid, food.fid, food.qty])
        res.send(result.successResult(data[0]))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

// get the order history of user
router.get('/', async (req, res) => {
    const sql = 'SELECT oid,odate,deldate,total_amount FROM orders WHERE uid = ?'
    try {
        const data = await pool.query(sql, [req.headers.uid])
        res.send(result.successResult(data[0]))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

// update the order status
router.put('/', (req, res) => {

})


module.exports = router
