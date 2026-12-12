(() => {
  const translations = {
    en: {
      navHome:"Home",navDestinations:"Destinations",navCruises:"Cruise trips",navAbout:"About",
      eyebrow:"A personal travel journal",heroLine1:"The world is wide.",heroLine2:"Let's wander.",heroCopy:"Stories, places and moments collected along the way. A personal archive of journeys by land and sea — told through photographs and memories.",explore:"Explore the journeys",
      photoTitle:"A little more somewhere",photoCaption:"Indian Ocean · 2025",statJourneys:"Journeys",statContinents:"Continents explored",statCuriosity:"Curiosity",
      destinationsKicker:"Postcards from elsewhere",destinationsTitle:"Recent journeys",destinationsIntro:"A few recent chapters from the travel diary. Open a journey to explore the places, photographs and stories.",
      maldivesDate:"OCTOBER 2025",maldivesTitle:"The Maldives",maldivesCopy:"Turquoise water, quiet mornings and island life at Kuredu.",portugalDate:"MAY 2025",portugalTitle:"Portugal",portugalCopy:"From the streets of Lisboa to the Atlantic coast of the Algarve.",asiaDate:"FEBRUARY 2025",asiaTitle:"Southeast Asia",asiaCopy:"Thailand, Singapore and Malaysia — a journey of contrasts.",openStory:"Open travel story",
      cruiseKicker:"Life between ports",cruiseTitle:"The journey is the destination.",cruiseCopy:"Some of the best memories happen at sea. Discover cruise journeys, faraway harbours and the places waiting beyond the horizon.",cruiseLink:"Discover the cruise journeys",
      aboutKicker:"A note from Leo",aboutTitle:"Curious by nature. At home out there.",aboutCopy:"Welcome to my homepage. This is where I collect the places I've been lucky enough to visit — from weekend discoveries to long journeys across oceans. The photographs and travel reports are personal memories, shared in the hope that they might inspire your next adventure.",
      footerNote:"A personal collection of journeys, places & moments.",disclaimer:"Disclaimer",archiveKicker:"The travel archive",archiveTitle:"More places to explore",archiveIntro:"Browse the full collection of destination pages and travel reports.",mapKicker:"Everywhere leaves a trace",mapTitle:"Places on the map",mapIntro:"Select a highlighted country to open its travel story. Hover or tap to see the destination.",programmingKicker:"Beyond the journeys",programmingTitle:"A passion for programming",programmingCopy:"I also enjoy building software and exploring technology. Visit my programming page to discover certificates, professional badges and more.",programmingLink:"Explore my programming profile"
    },
    de: {
      navHome:"Start",navDestinations:"Reiseziele",navCruises:"Kreuzfahrten",navAbout:"Über mich",
      eyebrow:"Ein persönliches Reisetagebuch",heroLine1:"Die Welt ist groß.",heroLine2:"Gehen wir los.",heroCopy:"Geschichten, Orte und Augenblicke unterwegs. Ein persönliches Archiv von Reisen zu Land und auf See – festgehalten in Fotos und Erinnerungen.",explore:"Reisen entdecken",
      photoTitle:"Ein bisschen weiter weg",photoCaption:"Indischer Ozean · 2025",statJourneys:"Reisen",statContinents:"Kontinente",statCuriosity:"Neugier",
      destinationsKicker:"Grüße von anderswo",destinationsTitle:"Neueste Reisen",destinationsIntro:"Ein paar aktuelle Kapitel aus meinem Reisetagebuch. Entdecke Orte, Fotos und Geschichten hinter jeder Reise.",
      maldivesDate:"OKTOBER 2025",maldivesTitle:"Malediven",maldivesCopy:"Türkisblaues Wasser, ruhige Morgen und Inselleben auf Kuredu.",portugalDate:"MAI 2025",portugalTitle:"Portugal",portugalCopy:"Von den Straßen Lissabons bis zur Atlantikküste der Algarve.",asiaDate:"FEBRUAR 2025",asiaTitle:"Südostasien",asiaCopy:"Thailand, Singapur und Malaysia – eine Reise voller Kontraste.",openStory:"Reisebericht öffnen",
      cruiseKicker:"Leben zwischen den Häfen",cruiseTitle:"Der Weg ist das Ziel.",cruiseCopy:"Manche der schönsten Erinnerungen entstehen auf See. Entdecke Kreuzfahrten, ferne Häfen und die Orte hinter dem Horizont.",cruiseLink:"Kreuzfahrten entdecken",
      aboutKicker:"Ein paar Worte von Leo",aboutTitle:"Von Natur aus neugierig. Draußen zu Hause.",aboutCopy:"Willkommen auf meiner Homepage. Hier sammle ich Orte, die ich besuchen durfte – von kleinen Entdeckungen bis zu langen Reisen über die Meere. Die Fotos und Reiseberichte sind persönliche Erinnerungen, die vielleicht auch Lust auf das nächste Abenteuer machen.",
      footerNote:"Eine persönliche Sammlung von Reisen, Orten & Momenten.",disclaimer:"Haftungsausschluss",archiveKicker:"Das Reisearchiv",archiveTitle:"Weitere Reiseziele",archiveIntro:"Hier findest du alle Länder- und Reiseberichte im Überblick.",mapKicker:"Jeder Ort hinterlässt Spuren",mapTitle:"Meine Reisen auf der Karte",mapIntro:"Wähle ein markiertes Land, um den passenden Reisebericht zu öffnen. Bewege den Mauszeiger über ein Land oder tippe darauf.",programmingKicker:"Neben den Reisen",programmingTitle:"Leidenschaft für Programmierung",programmingCopy:"Ich entwickle auch gerne Software und beschäftige mich mit neuen Technologien. Auf meiner Programmierseite findest du Zertifikate, Badges und weitere Einblicke.",programmingLink:"Meine Programmierseite entdecken"
    }
  };
  const buttons = [...document.querySelectorAll("[data-lang]")];
  function setLanguage(lang) {
    const chosen = translations[lang] ? lang : "en";
    document.documentElement.lang = chosen;
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const value = translations[chosen][node.dataset.i18n];
      if (value) node.textContent = value;
    });
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === chosen)));
    try { localStorage.setItem("leo-home-language", chosen); } catch (_) {}
  }
  buttons.forEach(button => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
  let preferred = "en";
  try { preferred = localStorage.getItem("leo-home-language") || (navigator.language.toLowerCase().startsWith("de") ? "de" : "en"); } catch (_) {}
  setLanguage(preferred);
})();