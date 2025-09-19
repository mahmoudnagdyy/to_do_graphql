import express from 'express'
import dotenv from 'dotenv'
import { bootstrap } from './src/index.router.js'
import { sendEmail } from './src/utils/emailService.js'

dotenv.config()
const app = express()



bootstrap(app, express)



app.listen(process.env.PORT, () =>
    console.log(`Server is running on port .... ${process.env.PORT}`)
);