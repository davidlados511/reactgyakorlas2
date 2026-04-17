import express from 'express'
import cors from 'cors'
import mysql from 'mysql2/promise'

const app = express()
const PORT = 3000;

app.use(cors())
app.use(express.json())

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'diaknyilvantartas',
    port: 3307
}

app.get('/diakok', async (req, res) => {
    try {
        const con = await mysql.createConnection(dbConfig)
        const [sorok] = await con.execute('SELECT * FROM diakok')
        await con.end()
        res.json(sorok)
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Hiba történt a diákok lekérése során.' })
    }
})

app.post('/diakok', async (req, res) => {
    const { nev, szuletesi_ev, osztaly, telepules, kep } = req.body
    try {
        const con = await mysql.createConnection(dbConfig)
        const [eredmeny] = await con.execute('INSERT INTO diakok (nev, szuletesi_ev, osztaly, telepules, kep) VALUES (?, ?, ?, ?, ?)', [nev, szuletesi_ev, osztaly, telepules, kep])
        await con.end()
        res.status(201).json({ id: eredmeny.insertId, nev, szuletesi_ev, osztaly, telepules, kep })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Hiba történt a diákok hozzáadása során.' })
    }
})

app.put('/diakok/:id', async (req, res) => {
    const { id } = req.params
    const { osztaly } = req.body
    try {
        const con = await mysql.createConnection(dbConfig)
        await con.execute('UPDATE diakok SET osztaly = ? WHERE id = ?', [osztaly, id])
        await con.end()
        res.json({ message: 'Diák osztálya sikeresen módosítva.' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Hiba történt a diák osztályának módosítása során.' })
    }
})

app.delete('/diakok/:id', async (req, res) => {
    const { id } = req.params
    try {
        const con = await mysql.createConnection(dbConfig)
        await con.execute('DELETE FROM diakok WHERE id = ?', [id])
        await con.end()
        res.json({ message: 'Diák sikeresen törölve.' })
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Hiba történt a diák törlése során.' })
    }
})

app.listen(PORT, () => {
    console.log(`Szerver elindult a ${PORT} porton.`)
})