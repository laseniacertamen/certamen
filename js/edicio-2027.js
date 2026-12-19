// Informació de l'edició 2027 compartida per la portada i participació.
// La data de tancament és el 20/01/2027 a les 12:00, hora local (prorrogada; inicialment, 31/12/2026).
const edition2027Texts = {
  "ca": [
    "XIX CERTAMEN · 2027",
    "10 i 11 d’abril de 2027 · Casa de la Cultura de la Sénia",
    "Termini prorrogat: inscripcions fins al 20 de gener de 2027 (12.00 h)",
    "Descarrega les bases del Certamen ↓"
  ],
  "es": [
    "XIX CERTAMEN · 2027",
    "10 y 11 de abril de 2027 · Casa de la Cultura de la Sénia",
    "Plazo ampliado: inscripciones hasta el 20 de enero de 2027 (12:00 h)",
    "Descargar las bases del Certamen ↓"
  ],
  "gl": [
    "XIX CERTAME · 2027",
    "10 e 11 de abril de 2027 · Casa da Cultura de la Sénia",
    "Prazo ampliado: inscricións ata o 20 de xaneiro de 2027 (12:00 h)",
    "Descargar as bases do Certame ↓"
  ],
  "pt": [
    "XIX CERTAME · 2027",
    "10 e 11 de abril de 2027 · Casa da Cultura de la Sénia",
    "Prazo prorrogado: inscrições até 20 de janeiro de 2027 (12h00)",
    "Descarregar o regulamento do Certame ↓"
  ],
  "en": [
    "19TH COMPETITION · 2027",
    "10–11 April 2027 · Casa de la Cultura, La Sénia",
    "Deadline extended: registration open until 20 January 2027 (12:00 noon)",
    "Download the Competition Rules ↓"
  ]
};
function updateEdition2027(lang) {
  const labels = edition2027Texts[lang] || edition2027Texts.ca;
  document.querySelectorAll('[data-edition-2027]').forEach(element => {
    const index = Number(element.getAttribute('data-edition-2027'));
    if (labels[index]) element.textContent = labels[index];
  });
}

// Els enllaços de les bases apunten al PDF de la llengua activa.
function updateRulesPDF(lang) {
  const valid = ['ca', 'es', 'gl', 'pt', 'en'];
  const selected = valid.includes(lang) ? lang : 'ca';
  document.querySelectorAll('a.edition-2027-download, a[data-faq="basesDownload"]').forEach(link => {
    link.href = Certamen.url('doc/Bases-XIX-Certamen-2027-' + selected + '.pdf');
    link.setAttribute('download', 'Bases-XIX-Certamen-2027-' + selected + '.pdf');
  });
}

// L'idioma el gestiona js/comu.js.
Certamen.onLang(lang => {
  updateEdition2027(lang);
  updateRulesPDF(lang);
});
