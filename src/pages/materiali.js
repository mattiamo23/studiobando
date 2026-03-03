import { leggi } from '../data/leggi.js'

export function renderMateriali() {
  return `
    <div class="space-y">

      <div style="margin-bottom:1.5rem">
        <div style="display:flex;align-items:center;gap:.75rem">
          <h1 class="page-title">Riassunti</h1>
          <span class="badge badge-navy">${leggi.length} doc</span>
        </div>
        <p class="page-subtitle">Clicca su una legge per consultare o scaricare il riassunto PDF.</p>
      </div>

      <div class="space-y-sm">
        ${leggi.map(l => `
          <div style="background:var(--surface);border:1px solid var(--border);border-radius:.875rem;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,.05)">
            <div style="padding:1rem 1.25rem">
              <div style="display:flex;align-items:flex-start;gap:.875rem">
                <div style="width:2rem;height:2rem;border-radius:.5rem;background:var(--navy-100);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:.875rem;margin-top:.1rem">📘</div>
                <div style="flex:1;min-width:0">
                  <p style="font-weight:600;font-size:.9375rem;color:var(--text-primary);margin:0 0 .2rem;line-height:1.4">${l.titolo}</p>
                  <p style="font-size:.8rem;color:var(--text-muted);margin:0 0 .75rem">${l.descrizione}</p>
                  <div style="display:flex;align-items:center;gap:.5rem;flex-wrap:wrap">
                    <a
                      href="${import.meta.env.BASE_URL}viewer.html?file=${import.meta.env.BASE_URL}pdf/${l.file}"
                      target="_blank"
                      rel="noopener"
                      class="btn btn-outline"
                      style="font-size:.75rem;padding:.3rem .75rem"
                    >&#128065; Consulta</a>
                    <a
                      href="${import.meta.env.BASE_URL}pdf/${l.file}"
                      download
                      class="btn btn-outline"
                      style="font-size:.75rem;padding:.3rem .75rem"
                    >&#8595; Scarica</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `
}

export function bindMateriali() {}
