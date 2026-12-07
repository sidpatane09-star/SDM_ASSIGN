const jwt = require('jsonwebtoken')

const config = require('./config')
const result = require('./result')

function authUser(req, res, next) {
    const path = req.path
    if (path == '/user/signin' || path == '/user/signup' || path == '/food/menu')
        next()
    else {
        const token = req.headers.token
        if (token) {
            try {
                const payload = jwt.verify(token, config.SECRET)
                req.headers.uid = payload.uid
                next()
            } catch (error) {
                res.send(result.errorResult('Invalid token'))
            }
        }
        else
            res.send(result.errorResult('Token is missing'))
    }
}

module.exports = authUser