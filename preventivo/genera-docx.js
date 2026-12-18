const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType,
  AlignmentType, BorderStyle, ShadingType, LevelFormat, PageBreak, Footer, PageNumber,
  HighlightColor, TabStopType,
} = require('docx');

const OUT = __dirname + '/Preventivo_Sito_Airclant.docx';
const LOGO = __dirname + '/assets/logo-airclant.png';
const ACCENT = '0E6F78', MUTED = '6B6B6B', LINE = 'D9D9D9', SOFT = 'F1F5F5';
const FONT = 'Arial';
const W = 9638; // A4 content width with 2 cm margins

const t = (text, o = {}) => new TextRun({ text, font: FONT, ...o });
const ph = (text, o = {}) => t(text, { shading: { type: ShadingType.CLEAR, fill: 'FFF0A8', color: 'auto' }, ...o }); // placeholder
const p = (children, o = {}) => new Paragraph({ children: Array.isArray(children) ? children : [t(children)], spacing: { after: 100 }, ...o });
const h2 = (text, pageBreak = false) => new Paragraph({ heading: 'Heading2', pageBreakBefore: pageBreak, children: [t(text.toUpperCase())] });
const bullet = (children, ref = 'bul') => new Paragraph({
  numbering: { reference: ref, level: 0 }, spacing: { after: 40 },
  children: Array.isArray(children) ? children : [t(children)],
});
const subBullet = (text) => new Paragraph({
  numbering: { reference: 'sub', level: 0 }, spacing: { after: 20 },
  children: [t(text, { size: 18, color: '3D3D3D' })],
});

const none = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: none, bottom: none, left: none, right: none };
const rowBorders = { top: none, left: none, right: none, bottom: { style: BorderStyle.SINGLE, size: 4, color: LINE } };
const headBorders = { top: none, left: none, right: none, bottom: { style: BorderStyle.SINGLE, size: 8, color: '231F20' } };
const margins = { top: 100, bottom: 100, left: 100, right: 100 };

const cell = (children, width, o = {}) => new TableCell({
  width: { size: width, type: WidthType.DXA }, margins, borders: rowBorders, children, ...o,
});
const headCell = (text, width, align = AlignmentType.LEFT) => cell(
  [new Paragraph({ alignment: align, children: [t(text.toUpperCase(), { size: 16, color: MUTED, bold: true })] })],
  width, { borders: headBorders });
const price = (children) => new Paragraph({ alignment: AlignmentType.RIGHT, children: Array.isArray(children) ? children : [t(children)] });

// ---- Voci di progetto ----
const items = [
  ['Analisi e architettura dei contenuti', 150, [
    'Incontro di avvio, raccolta materiali, definizione sitemap e struttura delle pagine',
    'Organizzazione del catalogo per categorie e attributi tecnici']],
  ['Web design UI/UX', 400, [
    'Progettazione grafica su Figma partendo dalla bozza presentata: Home e template delle pagine interne',
    "Versioni desktop, tablet e smartphone coerenti con l'identità del marchio",
    'Fino a 2 giri di revisione inclusi']],
  ['Sviluppo WordPress e pagine istituzionali', 350, [
    'Installazione e configurazione di WordPress su hosting host.it, tema e plugin selezionati',
    'Realizzazione di Home, Chi siamo / Storia, Contatti (modulo con antispam e mappa), pagine legali',
    'Pannello di gestione semplice per aggiornare i contenuti in autonomia']],
  ['Catalogo prodotti (vetrina, no e-commerce)', 400, [
    '8 categorie prodotto con pagina dedicata e template scheda prodotto (galleria, caratteristiche, dati tecnici, scheda PDF scaricabile)',
    'Filtri per categoria e richiesta informazioni direttamente dalla scheda',
    'Caricamento fino a 40 schede prodotto con materiali forniti dal cliente']],
  ['Area riservata partner', 400, [
    'Richiesta di registrazione con approvazione manuale da parte di Airclant (nessun accesso automatico)',
    'Libreria documentale protetta: manuali tecnici, dichiarazioni e documentazione per le agevolazioni, divisa per categoria',
    'Notifiche email su nuove richieste di accesso; possibilità di revocare gli accessi']],
  ['Pagina "Diventa partner"', 150, [
    'Presentazione dei vantaggi della collaborazione',
    'Modulo di autocandidatura con profilo (centro assistenza, agenzia di commercio, punto vendita), zona di interesse e allegati']],
  ['Pagina "Agevolazioni e vantaggi fiscali"', 100, [
    'Pagina dedicata agli incentivi applicabili alla gamma (detrazioni fiscali, Conto Termico, ecc.) con collegamenti ai prodotti idonei e invito al contatto']],
  ['Trova un punto vendita (store locator)', 250, [
    'Mappa interattiva dei punti vendita autorizzati con ricerca per città / CAP e indicazioni stradali',
    'Gestione dei punti vendita dal pannello: aggiunta, modifica e rimozione in autonomia']],
  ['SEO di base, privacy e prestazioni', 150, [
    'Ottimizzazione SEO on-page, sitemap XML, collegamento a Google Search Console e Analytics',
    'Banner cookie e consenso conforme al GDPR',
    'Ottimizzazione velocità, certificato SSL, protezioni di sicurezza di base']],
  ['Messa online e formazione', 100, [
    'Test su browser e dispositivi, pubblicazione su airclant.it',
    "Sessione di formazione (1 ora) sull'aggiornamento di contenuti, prodotti, punti vendita e documenti riservati"]],
];
const eur = (n) => '€ ' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ',00';
const subtotal = items.reduce((s, i) => s + i[1], 0);
const discount = 150;

const C1 = 500, C3 = 1700, C2 = W - C1 - C3;
const itemsTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [C1, C2, C3],
  rows: [
    new TableRow({ tableHeader: true, children: [headCell('#', C1), headCell('Attività', C2), headCell('Importo', C3, AlignmentType.RIGHT)] }),
    ...items.map(([title, amount, subs], i) => new TableRow({ cantSplit: true, children: [
      cell([p([t(String(i + 1), { color: MUTED })], { spacing: { after: 0 } })], C1),
      cell([p([t(title, { bold: true })], { spacing: { after: 40 } }), ...subs.map(subBullet)], C2),
      cell([price(eur(amount))], C3),
    ] })),
  ],
});

const totRow = (label, value, bold = false, top = false) => new TableRow({ children: [
  new TableCell({ width: { size: W - C3, type: WidthType.DXA }, margins, borders: top ? { ...noBorders, top: { style: BorderStyle.SINGLE, size: 12, color: '231F20' } } : noBorders,
    children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [t(label, { bold, color: bold ? '231F20' : MUTED, size: bold ? 24 : 20 })] })] }),
  new TableCell({ width: { size: C3, type: WidthType.DXA }, margins, borders: top ? { ...noBorders, top: { style: BorderStyle.SINGLE, size: 12, color: '231F20' } } : noBorders,
    children: [price([t(value, { bold, size: bold ? 24 : 20 })])] }),
] });
const totalsTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [W - C3, C3],
  rows: [
    totRow('Totale imponibile', eur(subtotal)),
    totRow('Sconto riservato', '– ' + eur(discount)),
    totRow('Totale progetto (IVA esclusa)', eur(subtotal - discount), true, true),
  ],
});

// ---- Servizi annuali ----
const D1 = W - 2000, D2 = 2000;
const annualTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [D1, D2],
  rows: [
    new TableRow({ tableHeader: true, children: [headCell('Servizio', D1), headCell('Importo', D2, AlignmentType.RIGHT)] }),
    new TableRow({ cantSplit: true, children: [
      cell([p([t('Dominio airclant.it + hosting WordPress su host.it', { bold: true })], { spacing: { after: 40 } }),
        subBullet('Registrazione del dominio, piano hosting e caselle email secondo il piano scelto')], D1),
      cell([price([ph('€ ___ /anno')])], D2),
    ] }),
    new TableRow({ cantSplit: true, children: [
      cell([p([t('Piano manutenzione e assistenza', { bold: true }), t(' (consigliato)')], { spacing: { after: 40 } }),
        subBullet('Aggiornamenti di WordPress, tema e plugin; monitoraggio sicurezza e disponibilità del sito'),
        subBullet('Backup automatici giornalieri con ripristino in caso di necessità'),
        subBullet('Fino a 4 ore annue di piccole modifiche ai contenuti')], D1),
      cell([price([ph('€ 350,00 /anno')])], D2),
    ] }),
  ],
});

// ---- Header blocco (logo + mittente) ----
const half = W / 2;
const headerTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [half, half],
  rows: [new TableRow({ children: [
    new TableCell({ width: { size: half, type: WidthType.DXA }, borders: { ...noBorders, bottom: { style: BorderStyle.SINGLE, size: 12, color: '231F20' } }, margins: { bottom: 160 },
      children: [new Paragraph({ children: [new ImageRun({ type: 'png', data: fs.readFileSync(LOGO), transformation: { width: 180, height: 40 } })] })] }),
    new TableCell({ width: { size: half, type: WidthType.DXA }, borders: { ...noBorders, bottom: { style: BorderStyle.SINGLE, size: 12, color: '231F20' } }, margins: { bottom: 160 },
      children: [
        new Paragraph({ alignment: AlignmentType.RIGHT, children: [ph('[Nome studio / Ragione sociale]', { bold: true, size: 19 })] }),
        new Paragraph({ alignment: AlignmentType.RIGHT, children: [ph('[Indirizzo]', { size: 17 }), t(' · P.IVA ', { size: 17, color: MUTED }), ph('[00000000000]', { size: 17 })] }),
        new Paragraph({ alignment: AlignmentType.RIGHT, children: [ph('[email]', { size: 17 }), t(' · ', { size: 17, color: MUTED }), ph('[telefono]', { size: 17 })] }),
      ] }),
  ] })],
});

const label = (s) => new Paragraph({ spacing: { after: 20 }, children: [t(s.toUpperCase(), { size: 15, color: MUTED, bold: true })] });
const metaCell = (children) => new TableCell({ width: { size: half, type: WidthType.DXA }, borders: noBorders,
  shading: { type: ShadingType.CLEAR, fill: SOFT, color: 'auto' }, margins: { top: 140, bottom: 140, left: 180, right: 180 }, children });
const metaTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [half, half],
  rows: [new TableRow({ children: [
    metaCell([label('Cliente'), p('Airclant', { spacing: { after: 20 } }), p([ph('[Ragione sociale, sede, P.IVA]')], { spacing: { after: 0 } })]),
    metaCell([label('Preventivo n.'), p([ph('[2026/__]'), t(' del 18/12/2026')], { spacing: { after: 80 } }),
      label('Validità'), p('30 giorni dalla data di emissione', { spacing: { after: 0 } })]),
  ] })],
});

// ---- Sitemap ----
const siteCell = (title, list, extra) => new TableCell({ width: { size: half, type: WidthType.DXA },
  borders: { top: { style: BorderStyle.SINGLE, size: 4, color: LINE }, bottom: { style: BorderStyle.SINGLE, size: 4, color: LINE }, left: { style: BorderStyle.SINGLE, size: 4, color: LINE }, right: { style: BorderStyle.SINGLE, size: 4, color: LINE } },
  margins: { top: 120, bottom: 120, left: 160, right: 160 },
  children: [p([t(title, { bold: true })], { spacing: { after: 60 } }), ...list.map((x) => bullet(x)), ...(extra ? [p([t(extra, { size: 17, color: MUTED })], { spacing: { before: 60, after: 0 } })] : [])] });
const siteTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [half, half],
  rows: [new TableRow({ children: [
    siteCell('Pagine pubbliche', ['Home', 'Chi siamo – Storia e valori', 'Prodotti (pagina indice + 8 categorie)', 'Agevolazioni e vantaggi fiscali', 'Trova un punto vendita', 'Diventa partner (autocandidature)', 'Contatti', 'Privacy policy · Cookie policy']),
    siteCell('Categorie prodotto', ['Climatizzatori', 'Caldaie a metano / GPL', 'Pompe di calore aria-acqua', 'Pompe di calore per ACS', 'Solare termico', 'Caldaie a biomassa policombustibili', 'Ventilconvettori', 'VMC – Ventilazione meccanica controllata'], '+ Area riservata partner (accesso su approvazione)'),
  ] })],
});

// ---- Tempi ----
const T1 = 2200, T2 = W - T1;
const timeTable = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [T1, T2],
  rows: [
    ['Settimane 1–2', 'Analisi, raccolta materiali e grafica definitiva su Figma'],
    ['Settimane 3–5', 'Sviluppo WordPress, catalogo, area riservata, store locator'],
    ['Settimana 6', 'Caricamento contenuti, test, formazione e messa online'],
  ].map(([a, b]) => new TableRow({ children: [cell([p([t(a, { bold: true })], { spacing: { after: 0 } })], T1), cell([p(b, { spacing: { after: 0 } })], T2)] })),
});

const sign = new Table({
  width: { size: W, type: WidthType.DXA }, columnWidths: [4300, 1038, 4300],
  rows: [new TableRow({ children: [
    new TableCell({ width: { size: 4300, type: WidthType.DXA }, borders: { ...noBorders, top: { style: BorderStyle.SINGLE, size: 6, color: '231F20' } }, children: [p([t('Luogo e data', { size: 17, color: MUTED })])] }),
    new TableCell({ width: { size: 1038, type: WidthType.DXA }, borders: noBorders, children: [p('')] }),
    new TableCell({ width: { size: 4300, type: WidthType.DXA }, borders: { ...noBorders, top: { style: BorderStyle.SINGLE, size: 6, color: '231F20' } }, children: [p([t('Timbro e firma per accettazione – Airclant', { size: 17, color: MUTED })])] }),
  ] })],
});

const doc = new Document({
  creator: 'Preventivo', title: 'Preventivo – Sito web Airclant',
  styles: {
    default: { document: { run: { font: FONT, size: 20, color: '231F20' }, paragraph: { spacing: { line: 276, lineRule: 'auto' } } } },
    paragraphStyles: [
      { id: 'Title', name: 'Title', basedOn: 'Normal', run: { font: FONT, size: 40, bold: true }, paragraph: { spacing: { before: 360, after: 60 }, keepNext: true } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true, run: { font: FONT, size: 22, bold: true, color: ACCENT }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true, outlineLevel: 1 } },
    ],
  },
  numbering: { config: [
    { reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 240 } } } }] },
    { reference: 'sub', levels: [{ level: 0, format: LevelFormat.BULLET, text: '–', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 200 } } } }] },
  ] },
  sections: [{
    properties: { page: { margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } },
    footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [t('Preventivo sito web Airclant · pag. ', { size: 15, color: MUTED }), new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 15, color: MUTED })] })] }) },
    children: [
      headerTable,
      new Paragraph({ heading: 'Title', children: [t('Preventivo realizzazione sito web')] }),
      p([t('Nuovo sito istituzionale e catalogo prodotti ', { color: MUTED }), t('airclant.it', { bold: true }), t(' su piattaforma WordPress', { color: MUTED })], { spacing: { after: 240 } }),
      metaTable,
      h2('Obiettivo del progetto'),
      p("Realizzare il nuovo sito di Airclant che comunichi il posizionamento Premium del brand (Qualità, Professionalità, Lealtà), presenti l'intera gamma di soluzioni per il Comfort Sostenibile e diventi uno strumento di lavoro per la rete commerciale: un'area riservata per i partner, una pagina per le autocandidature e una mappa che aiuti il cliente finale a trovare il punto vendita autorizzato più vicino."),
      h2('Mappa del sito'),
      siteTable,
      h2('Dettaglio attività ed economico', true),
      itemsTable,
      new Paragraph({ spacing: { after: 60 }, children: [] }),
      totalsTable,
      new Paragraph({ alignment: AlignmentType.RIGHT, children: [t('IVA 22% esclusa.', { size: 17, color: MUTED })] }),
      h2('Servizi annuali (esclusi dal progetto)'),
      annualTable,
      h2('Non incluso nel preventivo'),
      bullet('Stesura dei testi (copywriting), servizi fotografici e video: i contenuti sono forniti da Airclant'),
      bullet('Testi legali di privacy e cookie policy (consigliato un servizio dedicato, es. iubenda)'),
      bullet('Traduzioni e versioni in altre lingue'),
      bullet('Caricamento di schede prodotto oltre le 40 incluse e campagne di advertising'),
      bullet('Funzionalità e-commerce'),
      h2('Tempi di realizzazione'),
      timeTable,
      p([t("Circa 6 settimane dall'accettazione. I tempi dipendono dalla consegna dei materiali (testi, foto, schede tecniche, elenco punti vendita).", { size: 17, color: MUTED })], { spacing: { before: 80 } }),
      h2('Condizioni di pagamento'),
      bullet("40% all'accettazione del preventivo"),
      bullet("30% all'approvazione della grafica"),
      bullet('30% alla messa online del sito'),
      p('Al termine del progetto il sito, i contenuti e il dominio restano di proprietà di Airclant.', { spacing: { before: 100, after: 600 } }),
      sign,
    ],
  }],
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(OUT, b); console.log('ok', OUT); });
