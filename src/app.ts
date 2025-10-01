//Ce fichier sert a crée le serveur web, a configurer les outils quon a besoin, 
//a ramener les routes et a lancer le serveur.

import express from 'express'
import cors from 'cors'
import mediasRouter from './routes/mediaRoutes'
import { logRequest, logError } from './middlewares/logging'

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use(logRequest)

app.use('/api/medias', mediasRouter)

app.use(logError)

app.listen(port, () => {
    console.log(`Serveur démarré sur http://localhost:${port}`)
})