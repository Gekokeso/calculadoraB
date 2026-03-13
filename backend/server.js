const express = require('express')
const colors = require('colors')
const dotenv = require('dotenv').config()
const connectDB = require('./config/db')
const port = process.env.PORT || 5000
const {errorHandler} = require('./middleware/errorMiddleware')
const cors = require('cors')

connectDB()

const app = express()

app.use(cors())
//option realista
/*const corsOptions = {
    origin: 'https//midominio.com',
    optionsSuccessStatus: 200
}

app.use(corsOptions)*/

app.use(express.json())

app.use('/api/gastos', require('./routes/gastosRoutes'))

app.use(errorHandler)

app.listen(port, ()=> console.log(`Servidor inciado en ${port}`))