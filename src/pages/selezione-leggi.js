export const LEGGI = [
  { id: 'D.Delegato 138/2021',  label: 'D.Delegato 138/2021',  desc: 'Autorità Garante per la protezione dei dati personali' },
  { id: 'D.Delegato 161/2024',  label: 'D.Delegato 161/2024',  desc: 'Disposizioni in materia di organizzazione' },
  { id: 'D.Delegato 171/2024',  label: 'D.Delegato 171/2024',  desc: 'Nuove disposizioni istituzionali' },
  { id: 'Legge 141/2014',       label: 'Legge 141/2014',        desc: 'Riforma del sistema elettorale e istituzionale' },
  { id: 'Legge 158/2022',       label: 'Legge 158/2022',        desc: 'Disposizioni normative 2022' },
  { id: 'Legge 159/2011',       label: 'Legge 159/2011',        desc: 'Norme in materia di procedura e organizzazione' },
  { id: 'Legge 160/2011',       label: 'Legge 160/2011',        desc: 'Disposizioni normative complementari' },
  { id: 'Legge 165/2004',       label: 'Legge 165/2004',        desc: 'Normativa in materia di ordinamento' },
  { id: 'Legge 171/2018',       label: 'Legge 171/2018',        desc: 'Disposizioni in materia istituzionale' },
  { id: 'Legge 69/2004',        label: 'Legge 69/2004',         desc: 'Disposizioni in materia di procedimento' },
  { id: 'Legge 78/2023',        label: 'Legge 78/2023',         desc: 'Disposizioni normative 2023' },
]

/**
 * Renderizza la schermata di selezione leggi.
 * @param {string} tipo - 'quiz-mc' | 'quiz-aperto'
 * @param {Function} onAvvia - callback(leggiSelezionate: string[])
 */
export function renderSelezione(tipo, onAvvia) {
  const titolo = tipo === 'quiz-mc' ? 'Quiz a risposta multipla' : 'Domande aperte'
  const badgeClass = tipo === 'quiz-mc' ? 'badge-teal' : 'badge-amber'
  const btnClass = tipo === 'quiz-mc' ? 'btn-primary' : 'btn-amber'

  const container = document.getElementById(
    tipo === 'quiz-mc' ? 'quiz-content' : 'aperto-content'
  )
  if (!container) return

  container.innerHTML = `
    <div class="card" style="padding:1.5rem">

      <div style="margin-bottom:1.25rem">
        <p style="font-size:.75rem;font-weight:700;color:var(--text-3);text-transform:uppercase;letter-spacing:.06em;margin:0 0 .25rem">Seleziona le leggi</p>
        <p style="font-size:.875rem;color:var(--text-3);margin:0">Scegli su quali normative vuoi essere interrogato.</p>
      </div>

      <!-- Seleziona tutto -->
      <div style="display:flex;gap:.5rem;margin-bottom:1rem">
        <button id="sel-all" class="btn btn-ghost" style="font-size:.8rem;min-height:2rem;padding:.35rem .75rem">&#10003; Seleziona tutte</button>
      </div>

      <!-- Lista leggi -->
      <div id="leggi-list" style="display:flex;flex-direction:column;gap:.5rem;margin-bottom:1.5rem">
        ${LEGGI.map(l => `
          <label id="label-${l.id.replace(/[^a-z0-9]/gi,'_')}"
            style="display:flex;align-items:center;gap:.875rem;padding:.875rem 1rem;border:1.5px solid var(--border);border-radius:.75rem;cursor:pointer;background:var(--surface);transition:border-color .15s,background .15s;user-select:none"
            data-id="${l.id}"
          >
            <span style="display:flex;align-items:center;justify-content:center;width:1.375rem;height:1.375rem;border:2px solid var(--border);border-radius:.35rem;flex-shrink:0;transition:background .15s,border-color .15s" class="chk-box" data-id="${l.id}">
              <svg class="chk-icon" style="display:none;width:.8rem;height:.8rem;fill:none;stroke:#fff;stroke-width:2.5" viewBox="0 0 12 12"><polyline points="1.5,6 5,9.5 10.5,2.5"/></svg>
            </span>
            <span style="flex:1;min-width:0">
              <span style="font-size:.9375rem;font-weight:600;color:var(--text);display:block">${l.label}</span>
              <span style="font-size:.8rem;color:var(--text-3)">${l.desc}</span>
            </span>
          </label>
        `).join('')}
      </div>

      <!-- Contatore + bottone avvia -->
      <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap">
        <span id="sel-count" style="font-size:.875rem;color:var(--text-3)">0 leggi selezionate</span>
        <button id="avvia-btn" class="btn ${btnClass}" disabled>Inizia &rarr;</button>
      </div>

    </div>
  `

  // Stato selezione
  const selected = new Set()

  function updateLabel(id, checked) {
    const safeId = id.replace(/[^a-z0-9]/gi, '_')
    const label = document.getElementById(`label-${safeId}`)
    const box = label?.querySelector('.chk-box')
    const icon = label?.querySelector('.chk-icon')
    if (!label) return
    if (checked) {
      label.style.borderColor = tipo === 'quiz-mc' ? 'var(--accent)' : 'var(--amber)'
      label.style.background = tipo === 'quiz-mc' ? 'var(--accent-light)' : 'var(--amber-light)'
      if (box) { box.style.background = tipo === 'quiz-mc' ? 'var(--accent)' : 'var(--amber)'; box.style.borderColor = tipo === 'quiz-mc' ? 'var(--accent)' : 'var(--amber)' }
      if (icon) icon.style.display = 'block'
    } else {
      label.style.borderColor = 'var(--border)'
      label.style.background = 'var(--surface)'
      if (box) { box.style.background = ''; box.style.borderColor = 'var(--border)' }
      if (icon) icon.style.display = 'none'
    }
  }

  function updateCounter() {
    const n = selected.size
    const count = document.getElementById('sel-count')
    const avvia = document.getElementById('avvia-btn')
    if (count) count.textContent = n === 0 ? 'Nessuna legge selezionata' : n === 1 ? '1 legge selezionata' : `${n} leggi selezionate`
    if (avvia) avvia.disabled = n === 0
  }

  function toggle(id) {
    if (selected.has(id)) { selected.delete(id); updateLabel(id, false) }
    else { selected.add(id); updateLabel(id, true) }
    updateCounter()
  }

  // Click su ogni label
  document.querySelectorAll('#leggi-list label').forEach(label => {
    label.addEventListener('click', () => toggle(label.dataset.id))
  })

  // Seleziona tutte
  document.getElementById('sel-all')?.addEventListener('click', () => {
    LEGGI.forEach(l => { selected.add(l.id); updateLabel(l.id, true) })
    updateCounter()
  })

  // Avvia
  document.getElementById('avvia-btn')?.addEventListener('click', () => {
    onAvvia([...selected])
  })
}
