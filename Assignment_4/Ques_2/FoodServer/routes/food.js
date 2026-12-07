const fs = require('fs/promises')

const express = require('express')
const multer = require('multer')

const pool = require('../db/pool')
const result = require('../utils/result')

const router = express.Router()
const upload = multer({
    dest: 'FoodImages'
})

// get all the food items
router.get('/menu', async (req, res) => {
    const sql = 'SELECT * FROM food'
    try {
        const data = await pool.query(sql)
        res.send(result.successResult(data[0]))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})

// adding the food Item 
router.post('/add', upload.single('image'), async (req, res) => {
    const { name, description, price } = req.body
    const { originalname, path, destination } = req.file
    await fs.rename(path, `${destination}/${originalname}`)
    const sql = 'INSERT INTO food(name,description,price,image) VALUES (?,?,?,?)'
    try {
        const data = await pool.query(sql, [name, description, price, originalname])
        res.send(result.successResult(data[0]))
    } catch (error) {
        res.send(result.errorResult(error))
    }
})



module.exports = router