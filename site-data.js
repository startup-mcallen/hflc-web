/* =====================================================================
   HCFLC WEBSITE CONTENT
   This is the only file you need to edit to update people, links and PDFs.
   - Every piece of text has an English (en) and Spanish (es) version.
   - Leave a link as "" (empty) and the site shows "Coming soon".
   - Photos go in the  assets/members/  folder; put the file name in "photo".
   - HCFLC events are in  data/events.json  (Workforce Solutions events
     update on their own every few hours).
   ===================================================================== */
window.SITE = {

  email: "flc@co.hidalgo.tx.us",
  phone: "956-318-2600 ext. 5007",
  address: "100 E. Cano St., 2nd Floor, Edinburg, TX 78539",
  countySite: "https://www.hidalgocounty.us/",

  /* Intro video: paste the YouTube link here, e.g. "https://www.youtube.com/watch?v=XXXX" */
  video: "",

  social: [
    { name: "Facebook",  url: "https://www.facebook.com/share/19jRRaz4V2/" },
    { name: "Instagram", url: "https://www.instagram.com/hidalgocountyflc/" },
    { name: "LinkedIn",  url: "https://www.linkedin.com/company/hidalgo-county-future-leaders-council/" },
    { name: "YouTube",   url: "" },
    { name: "TikTok",    url: "" }
  ],

  podcast: [
    { name: "YouTube",        url: "" },
    { name: "Spotify",        url: "" },
    { name: "Apple Podcasts", url: "" }
  ],

  /* Other Valley calendars without an automatic feed: shown as links on the Calendar page. */
  moreCalendars: [
    { name: "Workforce Solutions",                 url: "https://www.wfsolutions.org/my-wfs/calendar-of-events.html" },
    { name: "Greater Mission Chamber of Commerce", url: "https://members.missionchamber.com/events/calendar/" },
    { name: "Edinburg Chamber of Commerce",        url: "https://member.edinburg.com/events" },
    { name: "Weslaco Area Chamber of Commerce",    url: "https://www.weslaco.com/" },
    { name: "Mercedes Chamber of Commerce",        url: "https://www.mercedeschamber.com/events" },
    { name: "Pharr Chamber of Commerce",           url: "https://www.pharrchamber.com/" },
    { name: "Hey Wago",                            url: "https://heywago.com/" },
    { name: "MyRGV calendar of events",            url: "https://myrgv.com/calendar-of-events/" }
  ],

  flcConnect: "https://startup-mcallen.github.io/flc-connect/",
  annualReport: "",            // link to the annual report PDF
  ambassadorForm: "",          // link to the FLC Ambassador Program application
  annualSurvey: "",            // link to the FLC Annual Survey

  /* Council members, in the order shown.
     group: "officer" (shown first), "committee" (committee leads) or "member".
     photo: file name inside assets/members/ (leave "" to show a placeholder). */
  members: [
    { name: "Skyler Howell", role: { en: "Chair", es: "Presidente" }, group: "officer", photo: "skyler-howell.jpg" },
    { name: "Omar Mendiola", role: { en: "Vice Chair", es: "Vicepresidente" }, group: "officer", photo: "omar-mendiola.jpg" },
    { name: "Lizette Galaviz", role: { en: "Secretary", es: "Secretaria" }, group: "officer", photo: "" },
    { name: "Isabella Zapata", role: { en: "Outreach Committee Chair", es: "Presidenta, Comité de Difusión" }, group: "committee", photo: "isabella-zapata.jpg" },
    { name: "Alexis Uscanga", role: { en: "Outreach Committee Vice Chair", es: "Vicepresidente, Comité de Difusión" }, group: "committee", photo: "alexis-uscanga.jpg" },
    { name: "Osvaldo Grimaldo", role: { en: "Policy Committee Chair", es: "Presidente, Comité de Políticas Públicas" }, group: "committee", photo: "osvaldo-grimaldo.jpg" },
    { name: "David Martinez", role: { en: "Policy Committee Vice Chair", es: "Vicepresidente, Comité de Políticas Públicas" }, group: "committee", photo: "david-martinez.jpg" },
    { name: "Genesis Ramirez", role: { en: "Programs Committee Chair", es: "Presidenta, Comité de Programas" }, group: "committee", photo: "genesis-ramirez.jpg" },
    { name: "Amy De la Hoz", role: { en: "Programs Committee Vice Chair", es: "Vicepresidenta, Comité de Programas" }, group: "committee", photo: "amy-de-la-hoz.jpg" },
    { name: "Andrik Gonzalez", role: { en: "Research Committee Chair", es: "Presidente, Comité de Investigación" }, group: "committee", photo: "andrik-gonzalez.jpg" },
    { name: "Gabriel Perez", role: { en: "Research Committee Vice Chair", es: "Vicepresidente, Comité de Investigación" }, group: "committee", photo: "gabriel-perez.jpg" },
    { name: "Angela Flores", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "angela-flores.jpg" },
    { name: "Desiree Garcia", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "Laura Garcia", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "Andrei Ibanez", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "andrei-ibanez.jpg" },
    { name: "Carin Williams", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" }
  ],

  /* News stories about the Council (newest first). date is optional: YYYY-MM-DD */
  media: [
    { outlet: "Texas Border Business", title: "Hidalgo County leaders outline plans for jobs, economic growth and youth retention", url: "https://texasborderbusiness.com/hidalgo-county-leaders-outline-plans-for-jobs-economic-growth-and-youth-retention/" },
    { outlet: "KRGV", title: "Hidalgo County youth council launches survey on resident concerns over data centers", url: "https://www.krgv.com/news/hidalgo-county-youth-council-launches-survey-on-resident-concerns-over-data-centers/" },
    { outlet: "Rio Grande Guardian", title: "McAllen Citizens League panel tackles data centers, grid demands and youth retention", url: "https://riograndeguardian.com/stories/mcallen-citizens-league-panel-tackles-data-centers-grid-demands-and-youth-retention,90845" },
    { outlet: "Rio Grande Guardian", title: "Howell: Newly recognized Hidalgo County Future Leaders Council aims to curb RGV brain drain", url: "https://riograndeguardian.com/stories/howell-newly-recognized-hidalgo-county-future-leaders-council-aims-to-curb-rgv-brain-drain,84828" },
    { outlet: "Rio Grande Guardian", title: "Hidalgo County Future Leaders Council hosts its first official meeting", url: "https://riograndeguardian.com/stories/hidalgo-county-future-leaders-council-hosts-its-first-official-meeting,85343" },
    { outlet: "Rio Grande Guardian", title: "Hidalgo County Future Leaders Council officially recognized", url: "https://riograndeguardian.com/stories/hidalgo-county-future-leaders-council-officially-recognized,83883" },
    { outlet: "KRGV", title: "Hidalgo County commissioners recognize new Future Leaders Council", url: "https://www.krgv.com/news/hidalgo-county-commissioners-recognize-new-future-leaders-council/" },
    { outlet: "The Mercedes Enterprise", title: "Hidalgo County recognizes Future Leaders Council", url: "https://www.themercedesenterprise.com/2026/09/24/hidalgo-county-recognizes-future-leaders-council/", date: "2026-09-24" }
  ],

  /* Photo gallery on the News page. Files go in assets/photos/. tall: true for portrait photos. */
  photos: [
    { file: "council-with-judge.jpg",   alt: { en: "The Council with County Judge Richard F. Cortez", es: "El Consejo con el juez del condado Richard F. Cortez" } },
    { file: "trunk-or-treat.jpg",       alt: { en: "Council members at a community Halloween event", es: "Miembros del Consejo en un evento comunitario de Halloween" } },
    { file: "summit-presentation.jpg",  alt: { en: "Inaugural summit presentation", es: "Presentación en la cumbre inaugural" } },
    { file: "vision-board.jpg",         alt: { en: "Presenting a Hidalgo County 2040 vision board", es: "Presentando una visión del condado de Hidalgo 2040" } },
    { file: "council-classroom.jpg",    alt: { en: "Council members at the inaugural summit", es: "Miembros del Consejo en la cumbre inaugural" } },
    { file: "survey-presentation.jpg",  alt: { en: "Presenting the Council's community survey", es: "Presentando la encuesta comunitaria del Consejo" } },
    { file: "community-event.jpg",      alt: { en: "Families at a community event", es: "Familias en un evento comunitario" } },
    { file: "networking.jpg",           alt: { en: "Members in conversation at the summit", es: "Miembros conversando en la cumbre" } },
    { file: "council-group.jpg",        alt: { en: "The Council's inaugural class", es: "La primera generación del Consejo" } }
  ],

  /* Youth Resource Guide: one card per topic, each linking to a PDF. */
  resourceGuide: [
    { en: "Mentoring",                es: "Mentoría",                   pdf: "" },
    { en: "Education & college",      es: "Educación y universidad",    pdf: "" },
    { en: "Jobs & internships",       es: "Empleos y prácticas",        pdf: "" },
    { en: "Health & wellness",        es: "Salud y bienestar",          pdf: "" },
    { en: "Mental health",            es: "Salud mental",               pdf: "" },
    { en: "Money & financial skills", es: "Dinero y finanzas",          pdf: "" },
    { en: "Housing",                  es: "Vivienda",                   pdf: "" },
    { en: "Transportation",           es: "Transporte",                 pdf: "" },
    { en: "Civic engagement",         es: "Participación cívica",       pdf: "" }
  ],

  /* Meeting minutes (newest first). date: YYYY-MM-DD */
  minutes: [
    // { date: "2026-11-12", title: { en: "Regular meeting", es: "Junta regular" }, pdf: "minutes/2026-11-12.pdf" }
  ]
};
