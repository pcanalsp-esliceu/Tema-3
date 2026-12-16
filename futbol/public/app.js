const JORNADA = 1;

const llista = document.getElementById('llista');
const resum = document.getElementById('resum');

function textPartit(p) {
    if (p.golsLocal === p.golsVisitant ) {
        return `${p.local} - ${p.visitant} (pendent)`;
    }
    return `${p.local} ${p.golsLocal} - ${p.golsVisitant} ${p.visitant}`;
}

async function carrega() {
    const resposta = await fetch(`/api/jornada/${JORNADA}`);
    const partits = await resposta.json();

    for (const partit of partits) {
        const element = document.createElement('li');
        element.textContent = `${partit.local} ${partit.golsLocal} - ${partit.golsVisitant} ${partit.visitant} `;
        llista.appendChild(element);
    }
    
    const gols = partits._____(
    (suma, p) => suma + p.golsLocal + p.golsVisitant, 0);
    resum.textContent = `Jornada ${JORNADA}: ${partits.length} partits, ` +
        `${gols} gols`;
}

carrega();