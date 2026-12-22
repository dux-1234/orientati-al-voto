const questions = [
  ["Sanità", "Lo Stato dovrebbe aumentare sensibilmente le risorse per la sanità pubblica, anche spostando fondi da altre voci."],
  ["Lavoro", "Serve un salario minimo legale nazionale, fissato dalla legge."],
  ["Fisco", "La priorità dovrebbe essere ridurre le tasse su famiglie, lavoratori e imprese."],
  ["Welfare", "Lo Stato dovrebbe garantire un sostegno economico più ampio a chi è in difficoltà o senza lavoro."],
  ["Energia", "L’Italia dovrebbe tornare a produrre energia nucleare."],
  ["Energia", "Bisognerebbe accelerare molto l’installazione di impianti da fonti rinnovabili."],
  ["Clima", "L’Italia dovrebbe accettare regole climatiche più vincolanti anche se comportano costi nel breve periodo."],
  ["Immigrazione", "L’Italia dovrebbe rendere più rigidi controlli, rimpatri e gestione esterna delle richieste d’asilo."],
  ["Cittadinanza", "Chi è nato o cresciuto in Italia da genitori stranieri dovrebbe ottenere più facilmente la cittadinanza."],
  ["Diritti", "Lo Stato dovrebbe estendere e tutelare in modo esplicito i diritti delle persone LGBTQIA+ e delle loro famiglie."],
  ["Sicurezza", "Per contrastare reati e degrado urbano servono più forze dell’ordine e pene più severe."],
  ["Libertà personali", "La cannabis dovrebbe essere legalizzata e regolamentata dallo Stato."],
  ["Europa", "L’Unione Europea dovrebbe avere più capacità comune di decidere, anche in politica estera."],
  ["Difesa", "L’Italia dovrebbe aumentare in modo importante la spesa per la difesa."],
  ["Ucraina", "L’Italia dovrebbe continuare il sostegno militare all’Ucraina."],
  ["Istituzioni", "Le Regioni dovrebbero avere più competenze tramite l’autonomia differenziata."],
  ["Giustizia", "Giudici e pubblici ministeri dovrebbero avere carriere separate."],
  ["Istituzioni", "Il Presidente del Consiglio dovrebbe essere eletto direttamente dai cittadini."],
  ["Infrastrutture", "L’Italia dovrebbe realizzare più grandi opere infrastrutturali, incluso il Ponte sullo Stretto."],
  ["Mobilità", "L’UE dovrebbe mantenere obiettivi molto ambiziosi per uscire dalle auto nuove a benzina e diesel."],
  ["Aborto", "L’accesso all’interruzione volontaria di gravidanza dovrebbe essere garantito più facilmente e in modo uniforme nel servizio sanitario pubblico."],
  ["Fine vita", "L’Italia dovrebbe approvare una legge nazionale sul suicidio medicalmente assistito, con condizioni e controlli rigorosi."],
  ["Famiglie", "Lo Stato dovrebbe riconoscere e tutelare allo stesso modo le famiglie omogenitoriali."],
  ["Scuola", "L’educazione all’affettività, al consenso e alle relazioni dovrebbe essere presente stabilmente nella scuola."],
  ["Procreazione", "La gestazione per altri (GPA) dovrebbe restare vietata e le sanzioni dovrebbero essere più rigide."],
  ["Violenza di genere", "Il femminicidio dovrebbe restare un reato distinto, con aggravanti specifiche."],
  ["Minori e salute", "I trattamenti medici di affermazione di genere per minorenni dovrebbero essere vietati."],
  ["Vaccini", "Per frequentare nidi e scuole dell’infanzia dovrebbero restare gli attuali obblighi vaccinali."],
  ["Scuola", "Nella scuola dovrebbe esserci più formazione su disciplina, protezione civile e difesa."],
  ["Politica estera", "L’Italia dovrebbe riaprire più rapporti commerciali ed energetici con la Russia, anche riducendo le sanzioni."],
];

const choices = [[-2,"Molto contrario"],[-1,"Più contrario"],[0,"Né sì né no"],[1,"Più favorevole"],[2,"Molto favorevole"]];

const parties = [
  {name:"Fratelli d’Italia", short:"FdI", color:"#075b49", values:[1,-2,2,-1,2,1,-1,2,-2,-1,2,-2,-1,2,2,1,2,2,2,-2], objective:"Punta su sicurezza, sostegno a famiglie e imprese, riduzione fiscale, autonomia energetica e un ruolo italiano forte in Europa e nelle alleanze occidentali.", tags:["nucleare: favorevole","migrazione irregolare: contrasto e rimpatri","tasse: riduzione","sanità: rafforzare il SSN","UE: integrazione con interesse nazionale","Ponte: favorevole"], sources:[["Programma FdI 2022","https://www.fratelli-italia.it/programma/"],["Programma centrodestra 2022","https://www.fratelli-italia.it/programmacentrodestra/"],["Posizione recente sul nucleare (2026)","https://www.fratelli-italia.it/nucleare-legge-rafforza-autonomia-energetica-mantenuto-impegno/"]]},
  {name:"Lega", short:"Lega", color:"#167655", values:[1,-2,2,-1,2,0,-2,2,-2,-2,2,-2,-2,1,-1,2,2,2,2,-2], objective:"Dà priorità a riduzione fiscale, autonomia territoriale, sicurezza, infrastrutture e controllo dell’immigrazione; sostiene un mix energetico con nucleare.", tags:["nucleare: favorevole","autonomia differenziata: favorevole","migrazione irregolare: controlli e rimpatri","tasse: riduzione","sicurezza: più strumenti","transizione UE: meno vincoli"], sources:[["Programma Lega 2022","https://static.legaonline.it/files/Programma_Lega_2022.pdf"],["Posizione sul nucleare (2026)","https://legaonline.it/la-settimana-leghista-27/"],["Autonomia, ambiente e sicurezza (2026)","https://legaonline.it/la-settimana-leghista-32/"]]},
  {name:"Futuro Nazionale", short:"FN", color:"#172c54", values:[0,0,2,0,2,0,-2,2,-2,-2,2,-1,-2,2,-2,0,1,0,2,-2], objective:"Propone una destra nazionale e identitaria, con enfasi su sovranità, sicurezza e confini, famiglia naturale, riduzione fiscale, rilancio demografico e politica energetica con nucleare di nuova generazione.", tags:["nucleare: favorevole","remigrazione: favorevole","confini: controllo rafforzato","tasse: riduzione","famiglia naturale: priorità","Green Deal: contrario"], sources:[["Programma 2027–2037","https://futuronazionale.it/programma/"],["Manifesto di Futuro Nazionale","https://futuronazionale.it/manifesto/"],["Statuto pubblicato in Gazzetta Ufficiale","https://www.gazzettaufficiale.it/eli/gu/2026/11/27/277/sg/pdf"]]},
  {name:"Forza Italia", short:"FI", color:"#1663ba", values:[1,-1,2,-1,2,1,0,1,0,0,1,-1,1,2,2,0,2,1,1,-1], objective:"Si colloca nel centrodestra liberale ed europeista: propone meno pressione fiscale, sostegno a imprese e ceto medio, atlantismo e un mix energetico che includa il nucleare.", tags:["nucleare: favorevole","tasse: riduzione","UE: europeista","difesa: atlantista","immigrazione: accoglienza regolata e controlli","economia: sociale di mercato"], sources:[["I valori di Forza Italia","https://forzaitalia.it/i-nostri-valori/"],["Documento energia 2025","https://forzaitalia.it/wp-content/uploads/2025/04/ODG-Energia.pdf"],["Manifesto della libertà","https://forzaitalia.it/wp-content/uploads/2025/09/Manifesto-della-Liberta%CC%80.pdf"]]},
  {name:"Partito Democratico", short:"PD", color:"#d3222a", values:[2,2,-1,1,-1,2,2,-1,2,2,0,1,2,1,2,-2,-2,-2,1,2], objective:"Mette al centro sanità e scuola pubbliche, lavoro e salari, riduzione delle disuguaglianze, conversione ecologica, diritti e maggiore cooperazione europea.", tags:["salario minimo: favorevole","sanità pubblica: più risorse","cittadinanza: più accessibile","clima: transizione ecologica","diritti civili: estensione tutele","UE: più integrazione"], sources:[["Cinque punti per l’Italia","https://partitodemocratico.it/cinque-punti-per-litalia/"],["Proposte su lavoro e salario minimo","https://partitodemocratico.it/lavoro-buono-e-reddito-giusto-le-nostre-proposte/"],["Proposte per la sanità","https://partitodemocratico.it/sanita-le-nostre-proposte/"],["Referendum lavoro e cittadinanza","https://partitodemocratico.it/8-e-9-giugno-5-si-ai-referendum-su-lavoro-e-cittadinanza/"]]},
  {name:"Movimento 5 Stelle", short:"M5S", color:"#efb700", values:[2,2,-1,2,-2,2,2,0,1,1,0,1,1,-2,-1,-1,-1,-1,-1,1], objective:"Propone la tutela dei servizi pubblici e del reddito, la transizione ecologica senza nucleare, misure contro precarietà e disuguaglianze e una maggiore attenzione ai costi sociali delle politiche pubbliche.", tags:["nucleare: contrario","salario minimo: favorevole","welfare: rafforzare sostegni","sanità pubblica: priorità","rinnovabili: favorevole","spesa militare: contraria"], sources:[["NOVA — 20 punti (2026)","https://www.movimento5stelle.eu/nova-20-punti-una-alleanza-per-la-costituzione/"],["Programma politiche 2022","https://www.movimento5stelle.eu/wp-content/uploads/2022/09/Programma-M5S-completo-2022-09-12.pdf"],["Programma 2022 — sintesi","https://www.movimento5stelle.eu/wp-content/uploads/2022/08/ProgrammaM5S_politiche2022.pdf"]]},
  {name:"Alleanza Verdi e Sinistra", short:"AVS", color:"#3d8a49", values:[2,2,-2,2,-2,2,2,-2,2,2,-1,2,2,-2,-2,-2,-2,-2,-1,2], objective:"Unisce ambientalismo e sinistra: punta su giustizia climatica e sociale, servizi pubblici, lavoro e diritti, accoglienza e una politica estera orientata alla pace.", tags:["nucleare: contrario","rinnovabili: priorità","salario minimo: favorevole","cittadinanza: ius soli/scholae","tasse: più progressività","spesa militare: contraria"], sources:[["Programma europee 2024","https://verdisinistra.it/programma-elezioni-europee-8-e-9-giugno-2024/"],["Programma AVS 2022","https://europaverde.it/2022/08/19/programma-alleanza-verdi-sinistra/"]]},
  {name:"Azione", short:"Azione", color:"#1466b8", values:[2,1,1,0,2,2,1,0,1,2,1,1,2,2,2,-1,1,0,2,1], objective:"Propone un’impostazione riformista e pragmatica: crescita e competitività, sanità e scuola, più Europa e difesa comune, nucleare e una transizione compatibile con imprese e lavoro.", tags:["nucleare: favorevole","salario minimo: favorevole","UE: più integrazione","difesa: rafforzare","sanità: ridurre liste d’attesa","impresa e innovazione: priorità"], sources:[["Le azioni per l’Italia — 2025","https://www.azione.it/wp-content/uploads/2025/10/volantino-Azione-2025-def.pdf"],["Sito e proposte di Azione","https://www.azione.it/"]]},
];

// Codifica aggiuntiva per le domande 21–30. Il valore 0 segnala una posizione
// non sufficientemente esplicita nelle fonti consultate: non è un giudizio di merito.
const sensitiveTopicPositions = {
  FdI:[-1,-2,-1,-1,2,2,1,2,1,-1],
  Lega:[-1,-1,-1,-1,2,2,1,2,1,-1],
  FN:[-2,-2,-2,-2,2,-2,2,-2,2,2],
  FI:[0,0,0,0,1,2,0,1,0,0],
  PD:[2,2,2,2,-1,2,-2,1,-1,-2],
  M5S:[2,2,1,1,0,2,-1,1,-1,-1],
  AVS:[2,2,2,2,-2,2,-2,2,-1,-2],
  Azione:[1,2,1,1,0,1,-1,1,0,0],
};
parties.forEach((party) => party.values.push(...sensitiveTopicPositions[party.short]));

let index = 0;
let answers = Array(questions.length).fill(null);
const $ = (id) => document.getElementById(id);
const quiz = $("quiz"), results = $("results"), start = $("start");

function renderQuestion() {
  const [topic, question] = questions[index];
  $("counter").textContent = `DOMANDA ${index + 1} DI ${questions.length}`;
  $("progress-bar").style.width = `${((index + 1) / questions.length) * 100}%`;
  $("topic").textContent = topic;
  $("question").textContent = question;
  const target = $("answers"); target.innerHTML = "";
  choices.forEach(([value, label]) => {
    const button = document.createElement("button");
    button.className = `answer ${answers[index] === value ? "selected" : ""}`;
    button.textContent = label;
    button.onclick = () => { answers[index] = value; renderQuestion(); };
    target.append(button);
  });
  $("back").disabled = index === 0;
  $("next").disabled = answers[index] === null;
  $("next").textContent = index === questions.length - 1 ? "Vedi il confronto →" : "Continua →";
}

function scoreParty(party) {
  let total = 0, count = 0;
  party.values.forEach((position, i) => {
    if (answers[i] === null) return;
    total += 1 - Math.abs(answers[i] - position) / 4;
    count++;
  });
  return count ? Math.round((total / count) * 100) : 0;
}

function partyCard(party, score, rank) {
  const sources = party.sources.map(([label,url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join("");
  const tags = party.tags.map(tag => `<span class="tag">${tag}</span>`).join("");
  return `<article class="party card" style="--party:${party.color}"><div class="party-head"><div><p class="kicker">${rank === 1 ? "AFFINITÀ PIÙ ALTA" : `POSIZIONE ${rank}`}</p><h3>${party.name}</h3><p class="subtitle">Compatibilità indicativa con le risposte date</p></div><div class="score">${score}%</div></div><div class="meter" aria-label="Compatibilità ${score} percento"><i style="width:${score}%"></i></div><p class="party-summary">${party.objective}</p><details class="details"><summary>Obiettivi, temi e fonti</summary><div class="details-content"><h4>In breve</h4><div class="tag-list">${tags}</div><h4>Come valutare i candidati</h4><p class="muted">Il risultato riguarda il partito, non indica un candidato. In una futura elezione verifica la lista nella tua circoscrizione, biografie, incarichi, dichiarazioni locali e eventuali preferenze previste dalla legge elettorale.</p><h4>Fonti da controllare</h4><ul class="sources">${sources}</ul></div></details></article>`;
}

function showResults() {
  const ranked = parties.map(p => ({...p, score:scoreParty(p)})).sort((a,b) => b.score - a.score);
  $("ranking").innerHTML = ranked.map((p,i) => partyCard(p,p.score,i+1)).join("");
  quiz.hidden = true; results.hidden = false; results.scrollIntoView({behavior:"smooth", block:"start"});
}

$("begin").onclick = () => { start.hidden = true; quiz.hidden = false; renderQuestion(); quiz.scrollIntoView({behavior:"smooth",block:"start"}); };
$("next").onclick = () => index === questions.length - 1 ? showResults() : (index++, renderQuestion());
$("back").onclick = () => { if(index){ index--; renderQuestion(); } };
$("skip").onclick = () => { answers[index] = null; index === questions.length - 1 ? showResults() : (index++, renderQuestion()); };
$("review").onclick = () => { results.hidden = true; quiz.hidden = false; index = 0; renderQuestion(); };
$("restart").onclick = () => { index = 0; answers = Array(questions.length).fill(null); results.hidden = true; start.hidden = false; start.scrollIntoView({behavior:"smooth"}); };
