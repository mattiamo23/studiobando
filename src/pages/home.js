export function renderHome() {
  return `
    <div style="display:flex;flex-direction:column;gap:.625rem;min-height:calc(100svh - 10.5rem);max-height:700px;box-sizing:border-box">

      <!-- Hero -->
      <div style="background:var(--navy-800);border-radius:1rem;padding:1.125rem 1.375rem;color:#fff;box-shadow:0 4px 16px rgba(28,54,87,.2);flex-shrink:0">
        <p style="font-size:.75rem;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:rgba(255,255,255,.85);margin:0 0 .4rem">Gruppo di studio</p>
        <p style="color:rgba(255,255,255,.7);margin:0;font-size:.875rem;line-height:1.55">Consulta riassunti, allenati con i quiz e le domande aperte.</p>
        <p style="color:rgba(255,255,255,.45);margin:.35rem 0 0;font-size:.75rem;line-height:1.5">Manca qualcosa? Chiedi a Bea di aggiungerlo.</p>
      </div>

      <!-- Card Riassunti -->
      <div class="card" style="flex:1;display:flex;align-items:center;gap:1rem;cursor:pointer;min-height:0;padding:1rem 1.25rem" data-goto="materiali"
        onmouseenter="this.style.boxShadow='0 4px 16px rgba(0,0,0,.1)';this.style.transform='translateY(-2px)'"
        onmouseleave="this.style.boxShadow='';this.style.transform=''">
        <div style="flex:1;min-width:0">
          <div style="font-size:.9375rem;font-weight:700;color:var(--primary)">Riassunti</div>
          <div style="font-size:.8rem;color:var(--text-3);margin-top:.2rem">PDF delle 11 leggi e decreti</div>
        </div>
        <span style="color:var(--primary-mid);font-size:1.5rem;line-height:1;flex-shrink:0;font-weight:300">›</span>
      </div>

      <!-- Card Quiz MC -->
      <div class="card" style="flex:1;display:flex;align-items:center;gap:1rem;cursor:pointer;min-height:0;padding:1rem 1.25rem" data-goto="quiz-mc"
        onmouseenter="this.style.boxShadow='0 4px 16px rgba(0,0,0,.1)';this.style.transform='translateY(-2px)'"
        onmouseleave="this.style.boxShadow='';this.style.transform=''">
        <div style="flex:1;min-width:0">
          <div style="font-size:.9375rem;font-weight:700;color:var(--teal-dark)">Quiz a risposta multipla</div>
          <div style="font-size:.8rem;color:var(--text-3);margin-top:.2rem">Scelta multipla con feedback immediato</div>
        </div>
        <span style="color:var(--teal-dark);font-size:1.5rem;line-height:1;flex-shrink:0;font-weight:300">›</span>
      </div>

      <!-- Card Domande aperte -->
      <div class="card" style="flex:1;display:flex;align-items:center;gap:1rem;cursor:pointer;min-height:0;padding:1rem 1.25rem" data-goto="quiz-aperto"
        onmouseenter="this.style.boxShadow='0 4px 16px rgba(0,0,0,.1)';this.style.transform='translateY(-2px)'"
        onmouseleave="this.style.boxShadow='';this.style.transform=''">
        <div style="flex:1;min-width:0">
          <div style="font-size:.9375rem;font-weight:700;color:var(--amber-dark)">Domande aperte</div>
          <div style="font-size:.8rem;color:var(--text-3);margin-top:.2rem">Risposta libera con confronto al modello</div>
        </div>
        <span style="color:var(--amber-dark);font-size:1.5rem;line-height:1;flex-shrink:0;font-weight:300">›</span>
      </div>

    </div>
  `
}
