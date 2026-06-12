// =====================================================================
//  RESULTATER 2026  ·  Hald Ege Gadeløb
// =====================================================================
//  SÅDAN LÆGGER DU TIDERNE IND EFTER LØBET (1. september 2026):
//
//  1.  Skift  state: "upcoming"  til  state: "final"  herunder.
//  2.  Skriv en linje pr. løber inde i den rigtige kategori, fx:
//
//        { rank: 1, bib: 41, name: "Markus Kristensen", time: "13:10" },
//
//      • rank  = placering (1, 2, 3 …). Samme tid = samme placering er ok.
//      • bib   = startnummer.
//      • name  = navn (skriv null hvis ukendt — så vises "Ukendt løber").
//      • time  = tid som "mm:ss" (fx "9:07") eller "t:mm:ss" (fx "1:04:30").
//      • klasse = valgfri årgang/klasse, fx "U11 Drenge" (kan udelades).
//
//  3.  Gem filen. Resultaterne vises automatisk på resultater.html.
//
//  Tip: behold løberne sorteret efter rank, så ser listen pænest ud.
//  (Søgning og sortering på siden virker uanset rækkefølgen her.)
// =====================================================================

window.HEGResults = window.HEGResults || {};
window.HEGResults["2026"] = {
  year: 2026,
  dateLabel: "Tirsdag 1. september 2026",
  state: "upcoming",            // ← skift til "final", når tiderne er lagt ind
  note: "",
  categories: [
    {
      key: "born",
      label: "Børneløb",
      rows: [
        // { rank: 1, bib: 0, name: "", time: "00:00", klasse: "" },
      ]
    },
    {
      key: "voksen",
      label: "Voksenløb",
      rows: [
        // { rank: 1, bib: 0, name: "", time: "00:00", klasse: "" },
      ]
    }
  ]
};
