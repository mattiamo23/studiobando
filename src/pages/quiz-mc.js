import { domandeMultipla } from '../data/domande.js'
import { renderSelezione } from './selezione-leggi.js'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

let mazzo = []
let stato = { corrente: 0, risposte: [] }

function reset(leggiSelezionate) {
  const filtrate = leggiSelezionate
    ? domandeMultipla.filter(d => leggiSelezionate.includes(d.legge))
    : domandeMultipla
  mazzo = shuffle(filtrate)
  stato = { corrente: 0, risposte: [] }
}

export function renderQuizMC() {
  return `
    <div id="quiz-mc-container">
      <div style="margin-bottom:1.5rem">
        <div style="display:flex;align-items:center;gap:.75rem">
          <h1 class="page-title">Quiz a risposta multipla</h1>
        </div>
        <p class="page-subtitle" id="quiz-mc-subtitle"></p>
      </div>
      <div id="quiz-content"></div>
    </div>
  `
}

export function bindQuizMC() {
  renderSelezione('quiz-mc', (leggi) => {
    const sub = document.getElementById('quiz-mc-subtitle')
    if (sub) sub.textContent = 'Scegli la risposta corretta. Puoi saltare e tornare dopo.'
    reset(leggi)
    renderDomanda(leggi)
  })
}

function renderDomanda(leggiSelezionate) {
  const container = document.getElementById('quiz-content')
  if (!container) return

  if (stato.corrente >= mazzo.length) {
    mostraRisultato(leggiSelezionate)
    return
  }

  const d = mazzo[stato.corrente]
  container.innerHTML = `
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem">
        <span class="badge badge-teal">${d.legge}</span>
      </div>
      <p style="font-size:1rem;font-weight:500;color:var(--text-primary);line-height:1.65;margin:0 0 1.25rem">${d.domanda}</p>
      <div id="opzioni">
        ${d.opzioni.map((op, i) => `
          <button class="opzione-btn" data-idx="${i}" style="display:block;width:100%;margin-bottom:.5rem">
            <span style="font-weight:700;color:var(--navy-700);margin-right:.5rem">${String.fromCharCode(65 + i)}.</span>${op}
          </button>
        `).join('')}
      </div>
      <div id="feedback" style="display:none;margin-top:1.25rem"></div>
      <div style="margin-top:1rem;text-align:right">
        <button id="salta-btn" class="btn btn-ghost">Salta &rarr;</button>
      </div>
    </div>
  `

  document.querySelectorAll('.opzione-btn').forEach(btn => {
    btn.addEventListener('click', () => scegliRisposta(parseInt(btn.dataset.idx), d, leggiSelezionate))
  })

  document.getElementById('salta-btn').addEventListener('click', () => {
    stato.risposte.push(null)
    stato.corrente++
    renderDomanda(leggiSelezionate)
  })
}

function scegliRisposta(idx, d, leggiSelezionate) {
  const buttons = document.querySelectorAll('.opzione-btn')
  const corretta = d.corretta
  const esito = idx === corretta

  stato.risposte.push(esito)

  buttons.forEach(btn => {
    btn.disabled = true
    const i = parseInt(btn.dataset.idx)
    if (i === corretta) btn.classList.add('correct')
    else if (i === idx && i !== corretta) btn.classList.add('wrong')
  })

  const saltaBtn = document.getElementById('salta-btn')
  if (saltaBtn) saltaBtn.disabled = true

  const feedback = document.getElementById('feedback')
  feedback.style.display = 'block'
  feedback.innerHTML = `
    <div class="feedback-box ${esito ? 'feedback-correct' : 'feedback-wrong'}">
      <p style="font-weight:600;margin:0 0 .35rem">${esito ? '&#10003;&nbsp;Risposta corretta' : '&#10007;&nbsp;Risposta errata'}</p>
      <p style="margin:0 0 .875rem;font-size:.875rem">${d.spiegazione}</p>
      <button id="next-btn" class="btn btn-primary" style="font-size:.8rem">
        ${stato.corrente + 1 < mazzo.length ? 'Prossima &rarr;' : 'Vedi risultato &rarr;'}
      </button>
    </div>
  `
  document.getElementById('next-btn').addEventListener('click', () => {
    stato.corrente++
    renderDomanda(leggiSelezionate)
  })
}

function mostraRisultato(leggiSelezionate) {
  const container = document.getElementById('quiz-content')
  const corrette = stato.risposte.filter(r => r === true).length
  const saltate = stato.risposte.filter(r => r === null).length
  const risposte = stato.risposte.filter(r => r !== null).length
  const perc = risposte > 0 ? Math.round((corrette / risposte) * 100) : 0

  let coloreLabel, emoji
  if (perc >= 80)      { coloreLabel = 'var(--teal-700)'; emoji = '&#127942;' }
  else if (perc >= 60) { coloreLabel = 'var(--amber-600)'; emoji = '&#128077;' }
  else                 { coloreLabel = 'var(--red-700)'; emoji = '&#128214;' }

  container.innerHTML = `
    <div class="card" style="text-align:center;padding:2.5rem 1.5rem">
      <div style="font-size:3rem;margin-bottom:1rem">${emoji}</div>
      <h2 style="font-size:1.75rem;font-weight:700;color:${coloreLabel};margin:0 0 .5rem">${corrette} / ${risposte}</h2>
      <p style="color:var(--text-secondary);margin:0 0 1.25rem;font-size:.9375rem">
        ${perc}% di risposte esatte
        ${saltate > 0 ? `<span style="color:var(--text-muted)">&nbsp;&middot;&nbsp;${saltate} saltate</span>` : ''}
      </p>
      <button id="riavvia-btn" class="btn btn-primary">&#8635;&nbsp;Ricomincia</button>
    </div>
  `
  document.getElementById('riavvia-btn').addEventListener('click', () => {
    renderSelezione('quiz-mc', (leggi) => {
      reset(leggi)
      renderDomanda(leggi)
    })
  })
}
