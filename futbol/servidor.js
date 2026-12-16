const express = require('express');

const app = express();
const CLAU = process.env.FOOTBALL_KEY;
const API = 'https://api.football-data.org/v4';

app.use(express.static(__dirname + '/public'));

async function demana(adreca) {
    const resposta = await fetch(API + adreca, {
        headers: { 'X-Auth-Token': CLAU },
    });
    console.log('football-data:', adreca, resposta.status);
    return await resposta.json();
}
app.get('/api/jornada/:n', async (req, res) => {
    const n = req.params.n;
    const dades = await demana(`/competitions/PD/matches?matchday=${n}`);
    const partits = dades.matches.map((p) => ({
        local: p.homeTeam.shortName,
        visitant: p.awayTeam.shortName,
        golsLocal: p.score.fullTime.home,
        golsVisitant: p.score.fullTime.away,
    }));
    res.json(partits);
});

app.listen(3000, () => {
    console.log('Servidor escoltant al port 3000');
});