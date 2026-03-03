import { domandeAperte } from '../data/domande.js'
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
let stato = { corrente: 0, viste: 0, saltate: 0 }

function reset(leggiSelezionate) {
  const filtrate = leggiSelezionate
    ? domandeAperte.filter(d => leggiSelezionate.includes(d.legge))
    : domandeAperte
  mazzo = shuffle(filtrate)
  stato = { corrente: 0, viste: 0, saltate: 0 }
}

export function renderQuizAperto() {
  return `
    <div id="aperto-container">
      <div style="margin-bottom:1.5rem">
        <div style="display:flex;align-items:center;gap:.75rem">
          <h1 class="page-title">Domande aperte</h1>
        </div>
        <p class="page-subtitle" id="aperto-subtitle"></p>
      </div>
      <div id="aperto-content"></div>
    </div>
  `
}

export function bindQuizAperto() {
  renderSelezione('quiz-aperto', (leggi) => {
    const sub = document.getElementById('aperto-subtitle')
    if (sub) sub.textContent = 'Rifletti sulla risposta, poi confronta con il modello.'
    reset(leggi)
    renderDomandaAperta(leggi)
  })
}


function renderDomandaAperta(leggiSelezionate) {
  const container = document.getElementById('aperto-content')
  if (!container) return

  if (stato.corrente >= mazzo.length) {
    mostraFine(leggiSelezionate)
    return
  }

  const d = mazzo[stato.corrente]

  container.innerHTML = `
    <div class="card" style="padding:0;overflow:hidden">
      <div style="padding:1.25rem 1.5rem 1rem">
        <div style="display:flex;align-items:center;margin-bottom:1rem">
          <span class="badge badge-amber">${d.legge}</span>
        </div>
        <p style="font-size:1rem;font-weight:500;color:var(--text-primary);line-height:1.65;margin:0 0 1.25rem">${d.domanda}</p>
        <div class="btn-row">
          <button id="mostra-btn" class="btn btn-amber">Mostra risposta</button>
          <button id="salta-aperto-btn" class="btn btn-ghost">Salta &rarr;</button>
        </div>
      </div>
      <div id="risposta-box" style="display:none;border-top:1px solid var(--amber-100);background:var(--amber-50);padding:1.25rem 1.5rem">
        <p style="font-size:.7rem;font-weight:700;color:var(--amber-600);text-transform:uppercase;letter-spacing:.06em;margin:0 0 .625rem">Risposta modello</p>
        <p style="font-size:.9375rem;color:var(--text-secondary);line-height:1.7;margin:0 0 1rem">${d.risposta}</p>
        <button id="prossima-btn" class="btn btn-primary" style="font-size:.8rem">
          ${stato.corrente + 1 < mazzo.length ? 'Prossima &rarr;' : 'Fine &rarr;'}
        </button>
      </div>
    </div>
  `

  document.getElementById('mostra-btn').addEventListener('click', () => {
    const box = document.getElementById('risposta-box')
    const btn = document.getElementById('mostra-btn')
    const visible = box.style.display !== 'none'
    box.style.display = visible ? 'none' : 'block'
    btn.textContent = visible ? 'Mostra risposta' : 'Nascondi risposta'
    if (!visible) stato.viste++
  })

  document.getElementById('salta-aperto-btn').addEventListener('click', () => {
    stato.saltate++
    stato.corrente++
    renderDomandaAperta(leggiSelezionate)
  })

  document.getElementById('prossima-btn').addEventListener('click', () => {
    stato.corrente++
    renderDomandaAperta(leggiSelezionate)
  })
}

function mostraFine(leggiSelezionate) {
  const container = document.getElementById('aperto-content')
  container.innerHTML = `
    <div class="card" style="text-align:center;padding:2.5rem 1.5rem">
      <div style="font-size:3rem;margin-bottom:1rem">&#9997;</div>
      <h2 style="font-size:1.5rem;font-weight:700;color:var(--amber-600);margin:0 0 .5rem">Sessione completata!</h2>
      <p style="color:var(--text-secondary);margin:0 0 1.5rem;font-size:.9375rem">
        Risposte viste: <strong>${stato.viste}</strong>
        <span style="color:var(--text-muted)">&nbsp;&middot;&nbsp;</span>
        Saltate: <strong>${stato.saltate}</strong>
      </p>
      <button id="riavvia-aperto-btn" class="btn btn-amber">&#8635;&nbsp;Ricomincia</button>
    </div>
  `
  document.getElementById('riavvia-aperto-btn').addEventListener('click', () => {
    renderSelezione('quiz-aperto', (leggi) => {
      reset(leggi)
      renderDomandaAperta(leggi)
    })
  })
}
