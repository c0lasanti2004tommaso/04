'use strict';
// All project routes share the original editable project page.
fetch('/files/progetto.html', {cache:'no-cache'})
 .then(response => {if(!response.ok) throw new Error('Project unavailable'); return response.text();})
 .then(html => {document.open();document.write(html);document.close();})
 .catch(() => {document.getElementById('route-status').textContent='Impossibile caricare il progetto. Ricarica la pagina oppure torna al portfolio.';});
