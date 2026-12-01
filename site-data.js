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
  phone: "",
  address: "",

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

  /* Council members. group: "officer" (shown first) or "member". */
  members: [
    { name: "", role: { en: "Chair",          es: "Presidente" },      group: "officer", photo: "" },
    { name: "", role: { en: "Vice Chair",     es: "Vicepresidente" },  group: "officer", photo: "" },
    { name: "", role: { en: "Secretary",      es: "Secretario(a)" },   group: "officer", photo: "" },
    { name: "", role: { en: "Treasurer",      es: "Tesorero(a)" },     group: "officer", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" },
    { name: "", role: { en: "Council Member", es: "Miembro del Consejo" }, group: "member", photo: "" }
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
