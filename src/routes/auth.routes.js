const express = require('express')
const { res, verify } = require('../controllers/auth.controller')
const router = express.Router()

router.post('/res',res)
router.post('/verify',verify)

module.exports = router