import {
  plantIdentifierFaqs,
  plantIdentifierReviews,
  plantIdentifierSteps,
} from "./homeContent";

export const supportedHomeLocales = [
  "us",
  "uk",
  "de",
  "fr",
  "ru",
  "cn",
  "br",
  "jp",
  "mx",
  "vn",
  "it",
  "sa",
];

const translations = {
  us: {
    htmlLang: "en-US",
    logoAlt: "Leafio logo",
    homepageLabel: "Leafio homepage",
    loading: {
      contact: "Loading contact form",
      faqs: "Loading frequently asked questions",
    },
    nav: {
      home: "Home",
      apps: "Apps",
      about: "About",
      discover: "Discover",
      blog: "Blog",
      contact: "Contact",
      download: "Download App",
      appStoreLabel: "Download Leafio from the App Store",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      eyebrow: "AI Plant Identifier",
      title: "AI Plant Identifier for Instant Plant Discovery",
      description:
        "Leafio's Plant Identifier helps you identify plants from a photo and discover useful care tips, health insights, and growing guidance in seconds.",
      action: "Identify My Plant",
      imageAlt: "AI-powered plant health analysis",
    },
    about: {
      title: "What Is a Plant Identifier?",
      description:
        "A plant identifier is a photo-based tool that uses image recognition to suggest a plant's name and helpful details. Leafio combines AI plant identification with plant health insights and practical care guidance, so beginners and experienced growers can understand their plants and help them thrive.",
      leftImageAlt: "Plant near a window",
      centerTitle: "AI Plant Identification in Your Pocket",
      appAction: "Get Leafio for iPhone",
      appDescription:
        "Educational app for iPhone and iPad running iOS 15.0 or later. Free to download; optional in-app purchases are available.",
      centerImageAlt: "Bonsai plant on a table",
      rightImageAlt: "Plant in a white pot",
    },
    features: {
      title: "Plant Identifier Features and Benefits",
      description:
        "Use one plant identification app to recognize plants, explore possible disease signs, and find useful care information for a healthier indoor or outdoor garden.",
      items: [
        {
          title: "Identify Plants",
          imageAlt: "Identify plants from a photo",
        },
        {
          title: "Check Plant Health",
          imageAlt: "Check a plant's health",
        },
      ],
    },
    how: {
      title: "How the Plant Identifier Works",
      description:
        "Identify an unknown plant from a photo in three simple steps, then use the results to learn more about its needs.",
      stepsImageAlt: "Plant in a pot",
      steps: null,
      exploreTitle: "Explore the Wonderful World of Plants",
      exploreDescription:
        "Discover diverse plant species, explore their unique characteristics, and learn how to help them thrive.",
      plants: [
        {
          name: "Monstera Deliciosa",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Indoor Plant",
          temp: "18–30°C",
          imageAlt: "Monstera deliciosa houseplant",
        },
        {
          name: "Columnar Cactus",
          image: "/home-images/Columnar-Cactus.png",
          type: "Desert Plant",
          temp: "18–32°C",
          imageAlt: "Columnar cactus",
        },
        {
          name: "Aloe Vera",
          image: "/home-images/Aloe-Vera.png",
          type: "Succulent",
          temp: "15–30°C",
          imageAlt: "Aloe vera plant",
        },
      ],
    },
    reviews: {
      title: "Loved By Plant Enthusiasts",
      description: "See what our users say about their experience with leafio",
      texts: null,
      imageAlts: [
        "Photo of Olivia Bennett",
        "Photo of James Anderson",
      ],
    },
    contact: {
      title: "Contact Us",
      description:
        "We are committed to processing the information in order to contact you and talk about your project.",
      infoTitles: ["Email", "Contact", "Address"],
      reachUs: "Reach Us",
      mapTitle: "Our location on the map",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone Number",
      subject: "Subject",
      message: "Message",
      securityCheck: "Security check",
      newCode: "New code",
      captchaLabel: "CAPTCHA code",
      captchaAlt: "Visual security check",
      captchaPrompt: "Enter the characters shown",
      captchaPlaceholder: "Enter the characters shown",
      captchaLoading: "Loading...",
      captchaUnavailable: "Unavailable",
      submit: "Send Message",
      submitting: "Sending...",
      sentTitle: "Message sent successfully!",
      sentMessage: (name) =>
        `Thanks, ${name}! Your message has been sent to the Leafio team.`,
      sendAnother: "Send another message",
      errors: {
        captchaLoad: "Could not load the security check.",
        requestFailed: "The request could not be completed. Please try again.",
        notConfigured: "The contact form is temporarily unavailable.",
        submitAgain: "Please submit the form again.",
        checkFields: "Please check the form fields and try again.",
        captchaExpired: "The security check expired. Please try again.",
        captchaIncorrect:
          "The security code is incorrect or expired. Please try again.",
        sendFailed:
          "Your message could not be sent right now. Please try again later.",
        sendTryAgain: "Your message could not be sent. Please try again.",
      },
    },
    faq: {
      title: "Plant Identifier FAQ",
      description:
        "Find clear answers about AI plant identification, photo quality, plant health insights, and care guidance.",
      imageAlt: "Peace lily plant in a pot",
      items: null,
    },
    footer: {
      title: "Identify Your Plant and Help It Thrive",
      description:
        "Download Leafio's AI Plant Identifier to recognize an unknown plant from a photo, explore health insights, and get practical care guidance wherever you grow.",
      download: "Download Leafio",
      home: "Home",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      contact: "Contact Us",
      copyrightPrefix: "Built with ",
      copyrightSuffix: " by Devsrank Pvt. Ltd. All rights reserved.",
    },
    seo: {
      title: "Plant Identifier: Never Guess a Plant Again | Leafio",
      description:
        "Use Leafio's Plant Identifier to identify plants from a photo, spot possible health issues, and get practical care tips. Download Leafio and start growing.",
      keywords: [
        "plant identifier",
        "AI plant identifier",
        "identify plants from a photo",
        "plant identification app",
        "plant disease identifier",
        "plant care app",
      ],
      imageAlt:
        "Leafio AI Plant Identifier - identify, understand, and grow healthier plants",
      appName: "Leafio: AI Plant Identifier",
      appDescription:
        "Leafio combines AI plant identification with plant health insights and practical care guidance for beginners and experienced growers.",
      howToTitle: "How the Plant Identifier Works",
    },
    og: {
      title: "Plant Identifier",
      tagline: "Never guess a plant again.",
      promise: "Identify • Understand • Grow",
    },
  },
  uk: {
    htmlLang: "en-GB",
    logoAlt: "Leafio logo",
    homepageLabel: "Leafio homepage",
    loading: {
      contact: "Loading contact form",
      faqs: "Loading frequently asked questions",
    },
    nav: {
      home: "Home",
      apps: "Apps",
      about: "About",
      discover: "Discover",
      blog: "Blog",
      contact: "Contact",
      download: "Download App",
      appStoreLabel: "Download Leafio from the App Store",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
    },
    hero: {
      eyebrow: "AI Plant Identifier",
      title: "AI Plant Identifier for Instant Plant Discovery",
      description:
        "Leafio's Plant Identifier helps you identify plants from a photo and discover useful care advice, health insights and growing guidance in seconds.",
      action: "Identify My Plant",
      imageAlt: "AI-powered plant health analysis",
    },
    about: {
      title: "What Is a Plant Identifier?",
      description:
        "A plant identifier is a photo-based tool that uses image recognition to suggest a plant's name and useful details. Leafio combines AI plant identification with plant health insights and practical care guidance, helping beginners and experienced growers understand their plants and help them thrive.",
      leftImageAlt: "Plant beside a window",
      centerTitle: "AI Plant Identification in Your Pocket",
      appAction: "Get Leafio for iPhone",
      appDescription:
        "Educational app for iPhone and iPad running iOS 15.0 or later. Free to download; optional in-app purchases are available.",
      centerImageAlt: "Bonsai plant on a table",
      rightImageAlt: "Plant in a white pot",
    },
    features: {
      title: "Plant Identifier Features and Benefits",
      description:
        "Use one plant identification app to recognise plants, explore possible signs of disease and find useful care information for a healthier indoor or outdoor garden.",
      items: [
        {
          title: "Identify Plants from a Photo",
          imageAlt: "Identify plants from a photo",
        },
        {
          title: "Check Plant Health",
          imageAlt: "Check a plant's health",
        },
      ],
    },
    how: {
      title: "How the Plant Identifier Works",
      description:
        "Identify an unknown plant from a photo in three simple steps, then use the results to learn more about its needs.",
      stepsImageAlt: "Plant in a pot",
      steps: [
        {
          title: "Take a Clear Plant Photo",
          text: "Capture the leaves, flower or overall shape in good natural light so the photo plant identifier has useful visual detail.",
        },
        {
          title: "Get an AI Plant Identification",
          text: "Leafio analyses the image and suggests a likely plant name, species and distinguishing characteristics.",
        },
        {
          title: "Review Care and Health Insights",
          text: "Explore plant details, possible health concerns and practical guidance for watering, light and ongoing care.",
        },
      ],
      exploreTitle: "Explore the Wonderful World of Plants",
      exploreDescription:
        "Discover diverse plant species, explore their unique characteristics and learn how to help them thrive.",
      plants: [
        {
          name: "Monstera Deliciosa",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Indoor Plant",
          temp: "18–30°C",
          imageAlt: "Monstera deliciosa houseplant",
        },
        {
          name: "Columnar Cactus",
          image: "/home-images/Columnar-Cactus.png",
          type: "Desert Plant",
          temp: "18–32°C",
          imageAlt: "Columnar cactus",
        },
        {
          name: "Aloe Vera",
          image: "/home-images/Aloe-Vera.png",
          type: "Succulent",
          temp: "15–30°C",
          imageAlt: "Aloe vera plant",
        },
      ],
    },
    reviews: {
      title: "Loved By Plant Enthusiasts",
      description: "See what our users say about their experience with leafio",
      texts: [
        "Leafio makes identifying plants incredibly easy. I love how quickly it provides detailed plant information and personalised care advice.",
        "The plant disease detection and watering guidance are incredibly helpful. The app is simple, beautifully designed and highly recommended!",
      ],
      imageAlts: [
        "Photo of Olivia Bennett",
        "Photo of James Anderson",
      ],
    },
    contact: {
      title: "Contact Us",
      description:
        "We are committed to processing your information so that we can contact you and discuss your project.",
      infoTitles: ["Email", "Contact", "Address"],
      reachUs: "Reach Us",
      mapTitle: "Our location on the map",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email",
      phone: "Phone Number",
      subject: "Subject",
      message: "Message",
      securityCheck: "Security check",
      newCode: "New code",
      captchaLabel: "CAPTCHA code",
      captchaAlt: "Visual security check",
      captchaPrompt: "Enter the characters shown",
      captchaPlaceholder: "Enter the characters shown",
      captchaLoading: "Loading...",
      captchaUnavailable: "Unavailable",
      submit: "Send Message",
      submitting: "Sending...",
      sentTitle: "Message sent successfully!",
      sentMessage: (name) =>
        `Thanks, ${name}! Your message has been sent to the Leafio team.`,
      sendAnother: "Send another message",
      errors: {
        captchaLoad: "Could not load the security check.",
        requestFailed: "The request could not be completed. Please try again.",
        notConfigured: "The contact form is temporarily unavailable.",
        submitAgain: "Please submit the form again.",
        checkFields: "Please check the form fields and try again.",
        captchaExpired: "The security check expired. Please try again.",
        captchaIncorrect:
          "The security code is incorrect or expired. Please try again.",
        sendFailed:
          "Your message could not be sent right now. Please try again later.",
        sendTryAgain: "Your message could not be sent. Please try again.",
      },
    },
    faq: {
      title: "Plant Identifier FAQ",
      description:
        "Find clear answers about AI plant identification, photo quality, plant health insights and care guidance.",
      imageAlt: "Peace lily plant in a pot",
      items: [
        {
          question: "What is a plant identifier?",
          answer:
            "A plant identifier analyses a plant photo and suggests a likely name or species. Leafio also provides useful plant details, possible health insights and care guidance in one app.",
        },
        {
          question: "How does an AI plant identifier work?",
          answer:
            "An AI plant identifier compares visual details in your photo, such as leaf shape, colour, texture and growth pattern, with learned plant information to suggest a likely match.",
        },
        {
          question: "Can Leafio identify a plant from a photo?",
          answer:
            "Yes. Take or upload a clear image of the leaves, flower or whole plant. Leafio analyses the photo and returns a suggested identification with relevant plant information.",
        },
        {
          question: "Can the plant health checker detect signs of disease?",
          answer:
            "Leafio can highlight possible signs of common plant health problems from a clear photo and provide general next-step guidance. Verify results before applying pesticides or other treatments.",
        },
        {
          question: "How accurate is photo plant identification?",
          answer:
            "Results depend on image quality, angle, lighting and how distinctive the plant is. Use a sharp, well-lit photo and compare the suggested characteristics with the plant in front of you.",
        },
        {
          question: "Does Leafio provide plant care tips?",
          answer:
            "Yes. After identifying a plant, you can explore guidance on watering, light, temperature and general care to help support healthy growth.",
        },
      ],
    },
    footer: {
      title: "Identify Your Plant and Help It Thrive",
      description:
        "Download Leafio's AI Plant Identifier to recognise an unknown plant from a photo, explore health insights and get practical care guidance wherever you grow.",
      download: "Download Leafio",
      home: "Home",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      contact: "Contact Us",
      copyrightPrefix: "Built with ",
      copyrightSuffix: " by Devsrank Pvt. Ltd. All rights reserved.",
    },
    seo: {
      title: "Plant Identifier: Never Guess a Plant Again | Leafio",
      description:
        "Use Leafio's Plant Identifier to identify plants from a photo, spot possible health issues and get practical care advice. Download Leafio and start growing.",
      keywords: [
        "plant identifier",
        "AI plant identifier",
        "identify plants from a photo",
        "plant identification app",
        "plant disease identifier",
        "plant care app",
      ],
      imageAlt:
        "Leafio AI Plant Identifier - identify, understand and grow healthier plants",
      appName: "Leafio: AI Plant Identifier",
      appDescription:
        "Leafio combines AI plant identification with plant health insights and practical care guidance for beginners and experienced growers.",
      howToTitle: "How the Plant Identifier Works",
    },
    og: {
      title: "Plant Identifier",
      tagline: "Never guess a plant again.",
      promise: "Identify • Understand • Grow",
    },
  },
  de: {
    htmlLang: "de-DE",
    logoAlt: "Leafio-Logo",
    homepageLabel: "Leafio-Startseite",
    loading: {
      contact: "Kontaktformular wird geladen",
      faqs: "Häufig gestellte Fragen werden geladen",
    },
    nav: {
      home: "Startseite",
      apps: "App",
      about: "Über Leafio",
      discover: "Entdecken",
      blog: "Blog",
      contact: "Kontakt",
      download: "App laden",
      appStoreLabel: "Leafio im App Store laden",
      openMenu: "Navigationsmenü öffnen",
      closeMenu: "Navigationsmenü schließen",
    },
    hero: {
      eyebrow: "KI-Pflanzenerkennung",
      title: "Pflanzen sofort mit KI erkennen",
      description:
        "Mit Leafios Pflanzenerkennung bestimmst du Pflanzen anhand eines Fotos und erhältst in Sekunden hilfreiche Pflegetipps, Gesundheitshinweise und Anbauempfehlungen.",
      action: "Pflanze erkennen",
      imageAlt: "KI-gestützte Analyse der Pflanzengesundheit",
    },
    about: {
      title: "Was ist eine Pflanzenerkennungs-App?",
      description:
        "Eine Pflanzenerkennungs-App nutzt Bilderkennung, um anhand eines Fotos den Namen einer Pflanze und hilfreiche Informationen vorzuschlagen. Leafio verbindet KI-Pflanzenerkennung mit Hinweisen zur Pflanzengesundheit und praktischen Pflegetipps – damit Anfänger und erfahrene Pflanzenfreunde ihre Pflanzen besser verstehen und gesund halten können.",
      leftImageAlt: "Pflanze neben einem Fenster",
      centerTitle: "KI-Pflanzenerkennung für unterwegs",
      appAction: "Leafio für iPhone laden",
      appDescription:
        "Lern-App für iPhone und iPad ab iOS 15.0. Kostenloser Download; optionale In-App-Käufe sind verfügbar.",
      centerImageAlt: "Bonsai auf einem Tisch",
      rightImageAlt: "Pflanze in einem weißen Topf",
    },
    features: {
      title: "Funktionen und Vorteile der Pflanzenerkennung",
      description:
        "Erkenne Pflanzen mit einer einzigen App, entdecke mögliche Anzeichen von Krankheiten und finde hilfreiche Pflegetipps für gesunde Pflanzen drinnen und draußen.",
      items: [
        {
          title: "Identify Plants",
          imageAlt: "Pflanzen anhand eines Fotos erkennen",
        },
        {
          title: "Pflanzengesundheit prüfen",
          imageAlt: "Gesundheit einer Pflanze prüfen",
        },
      ],
    },
    how: {
      title: "So funktioniert die Pflanzenerkennung",
      description:
        "Erkenne eine unbekannte Pflanze in drei einfachen Schritten anhand eines Fotos und erfahre mehr über ihre Bedürfnisse.",
      stepsImageAlt: "Pflanze in einem Blumentopf",
      steps: [
        {
          title: "Mache ein klares Pflanzenfoto",
          text: "Fotografiere Blätter, Blüten oder die ganze Pflanze bei gutem Tageslicht, damit die KI wichtige Details erkennen kann.",
        },
        {
          title: "Erhalte eine KI-Pflanzenbestimmung",
          text: "Leafio analysiert das Bild und schlägt einen wahrscheinlichen Pflanzennamen, die Art und typische Merkmale vor.",
        },
        {
          title: "Entdecke Pflege- und Gesundheitshinweise",
          text: "Erfahre mehr über die Pflanze, mögliche Gesundheitsprobleme und praktische Tipps zu Wasser, Licht und Pflege.",
        },
      ],
      exploreTitle: "Entdecke die faszinierende Welt der Pflanzen",
      exploreDescription:
        "Lerne verschiedene Pflanzenarten und ihre Besonderheiten kennen und erfahre, wie sie gesund wachsen können.",
      plants: [
        {
          name: "Monstera",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Zimmerpflanze",
          temp: "18–30 °C",
          imageAlt: "Monstera als Zimmerpflanze",
        },
        {
          name: "Säulenkaktus",
          image: "/home-images/Columnar-Cactus.png",
          type: "Wüstenpflanze",
          temp: "18–32 °C",
          imageAlt: "Säulenkaktus",
        },
        {
          name: "Aloe vera",
          image: "/home-images/Aloe-Vera.png",
          type: "Sukkulente",
          temp: "15–30 °C",
          imageAlt: "Aloe-vera-Pflanze",
        },
      ],
    },
    reviews: {
      title: "Begeisterte Pflanzenfreunde",
      description: "Das sagen unsere Nutzer über ihre Erfahrungen mit Leafio.",
      texts: [
        "Mit Leafio lassen sich Pflanzen unglaublich einfach bestimmen. Besonders gefällt mir, wie schnell die App ausführliche Pflanzeninfos und persönliche Pflegetipps liefert.",
        "Die Erkennung möglicher Pflanzenkrankheiten und die Gießhinweise sind sehr hilfreich. Die App ist einfach zu bedienen, schön gestaltet und absolut empfehlenswert!",
      ],
      imageAlts: [
        "Foto von Olivia Bennett",
        "Foto von James Anderson",
      ],
    },
    contact: {
      title: "Kontaktiere uns",
      description:
        "Wir verarbeiten deine Angaben, um dich zu kontaktieren und mit dir über dein Anliegen zu sprechen.",
      infoTitles: ["E-Mail", "Telefon", "Adresse"],
      reachUs: "So erreichst du uns",
      mapTitle: "Unser Standort auf der Karte",
      firstName: "Vorname",
      lastName: "Nachname",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      subject: "Betreff",
      message: "Nachricht",
      securityCheck: "Sicherheitsprüfung",
      newCode: "Neuer Code",
      captchaLabel: "CAPTCHA-Code",
      captchaAlt: "Visuelle Sicherheitsprüfung",
      captchaPrompt: "Gib die angezeigten Zeichen ein",
      captchaPlaceholder: "Angezeigte Zeichen eingeben",
      captchaLoading: "Wird geladen...",
      captchaUnavailable: "Nicht verfügbar",
      submit: "Nachricht senden",
      submitting: "Wird gesendet...",
      sentTitle: "Nachricht erfolgreich gesendet!",
      sentMessage: (name) =>
        `Vielen Dank, ${name}! Deine Nachricht wurde an das Leafio-Team gesendet.`,
      sendAnother: "Weitere Nachricht senden",
      errors: {
        captchaLoad: "Die Sicherheitsprüfung konnte nicht geladen werden.",
        requestFailed:
          "Die Anfrage konnte nicht abgeschlossen werden. Bitte versuche es erneut.",
        notConfigured: "Das Kontaktformular ist vorübergehend nicht verfügbar.",
        submitAgain: "Bitte sende das Formular erneut ab.",
        checkFields: "Bitte überprüfe die Formularfelder und versuche es erneut.",
        captchaExpired:
          "Die Sicherheitsprüfung ist abgelaufen. Bitte versuche es erneut.",
        captchaIncorrect:
          "Der Sicherheitscode ist falsch oder abgelaufen. Bitte versuche es erneut.",
        sendFailed:
          "Deine Nachricht konnte gerade nicht gesendet werden. Bitte versuche es später erneut.",
        sendTryAgain:
          "Deine Nachricht konnte nicht gesendet werden. Bitte versuche es erneut.",
      },
    },
    faq: {
      title: "Häufige Fragen zur Pflanzenerkennung",
      description:
        "Hier findest du Antworten zur KI-Pflanzenerkennung, Fotoqualität, Pflanzengesundheit und Pflege.",
      imageAlt: "Einblatt in einem Blumentopf",
      items: [
        {
          question: "Was ist eine Pflanzenerkennungs-App?",
          answer:
            "Eine Pflanzenerkennungs-App analysiert ein Pflanzenfoto und schlägt einen passenden Namen oder eine Pflanzenart vor. Leafio bietet außerdem Pflanzeninfos, mögliche Gesundheitshinweise und Pflegetipps in einer App.",
        },
        {
          question: "Wie funktioniert eine KI-Pflanzenerkennung?",
          answer:
            "Eine KI-Pflanzenerkennung vergleicht sichtbare Merkmale auf deinem Foto – etwa Blattform, Farbe, Struktur und Wuchs – mit bekannten Pflanzeninformationen und schlägt eine passende Art vor.",
        },
        {
          question: "Kann Leafio Pflanzen anhand eines Fotos erkennen?",
          answer:
            "Ja. Fotografiere oder lade ein klares Bild der Blätter, Blüten oder der ganzen Pflanze hoch. Leafio analysiert das Foto und schlägt eine Bestimmung mit passenden Informationen vor.",
        },
        {
          question: "Kann die Pflanzenprüfung Krankheitsanzeichen erkennen?",
          answer:
            "Leafio kann auf einem klaren Foto mögliche Anzeichen häufiger Pflanzenprobleme hervorheben und allgemeine nächste Schritte vorschlagen. Prüfe die Ergebnisse, bevor du Pflanzenschutzmittel oder andere Behandlungen anwendest.",
        },
        {
          question: "Wie genau ist die Pflanzenerkennung per Foto?",
          answer:
            "Die Ergebnisse hängen von Bildqualität, Blickwinkel, Beleuchtung und den erkennbaren Merkmalen der Pflanze ab. Verwende ein scharfes, gut beleuchtetes Foto und vergleiche die vorgeschlagenen Merkmale mit deiner Pflanze.",
        },
        {
          question: "Gibt Leafio Tipps zur Pflanzenpflege?",
          answer:
            "Ja. Nach der Bestimmung findest du Hinweise zu Wasser, Licht, Temperatur und allgemeiner Pflege, damit deine Pflanzen gesund wachsen können.",
        },
      ],
    },
    footer: {
      title: "Erkenne deine Pflanze und hilf ihr beim Wachsen",
      description:
        "Lade Leafios KI-Pflanzenerkennung herunter, bestimme unbekannte Pflanzen anhand eines Fotos, entdecke Gesundheitshinweise und erhalte praktische Pflegetipps.",
      download: "Leafio herunterladen",
      home: "Startseite",
      privacy: "Datenschutzerklärung",
      terms: "Nutzungsbedingungen",
      contact: "Kontakt",
      copyrightPrefix: "Mit ",
      copyrightSuffix:
        " erstellt von Devsrank Pvt. Ltd. Alle Rechte vorbehalten.",
    },
    seo: {
      title: "Pflanzen erkennen und bestimmen mit KI | Leafio",
      description:
        "Erkenne Pflanzen anhand eines Fotos, entdecke mögliche Gesundheitsprobleme und erhalte praktische Pflegetipps mit Leafio. Lade die App herunter und leg los.",
      keywords: [
        "Pflanzen erkennen",
        "Pflanzenbestimmung App",
        "Pflanzenbestimmung mit KI",
        "Pflanzen anhand Foto bestimmen",
        "Pflanzenkrankheiten erkennen",
        "Pflanzenpflege App",
      ],
      imageAlt:
        "Leafio KI-Pflanzenerkennung – Pflanzen erkennen, verstehen und gesund pflegen",
      appName: "Leafio: KI-Pflanzenerkennung",
      appDescription:
        "Leafio verbindet KI-Pflanzenerkennung mit Hinweisen zur Pflanzengesundheit und praktischen Pflegetipps für Anfänger und erfahrene Pflanzenfreunde.",
      howToTitle: "So funktioniert die Pflanzenerkennung",
    },
    og: {
      title: "Pflanzen erkennen",
      tagline: "Pflanzen sicher erkennen und pflegen.",
      promise: "Erkennen • Verstehen • Pflegen",
    },
  },
  fr: {
    htmlLang: "fr-FR",
    logoAlt: "Logo Leafio",
    homepageLabel: "Page d’accueil de Leafio",
    loading: {
      contact: "Chargement du formulaire de contact",
      faqs: "Chargement des questions fréquentes",
    },
    nav: {
      home: "Accueil",
      apps: "Applications",
      about: "À propos",
      discover: "Découvrir",
      blog: "Blog",
      contact: "Contact",
      download: "Télécharger l’application",
      appStoreLabel: "Télécharger Leafio sur l’App Store",
      openMenu: "Ouvrir le menu de navigation",
      closeMenu: "Fermer le menu de navigation",
    },
    hero: {
      eyebrow: "Identification de plantes par IA",
      title: "Identifiez instantanément les plantes grâce à l’IA",
      description:
        "L’identificateur de plantes Leafio vous aide à reconnaître une plante à partir d’une photo et à découvrir rapidement des conseils d’entretien, des informations sur sa santé et des recommandations de culture.",
      action: "Identifier ma plante",
      imageAlt: "Analyse de la santé des plantes par l’intelligence artificielle",
    },
    about: {
      title: "Qu’est-ce qu’une application d’identification de plantes ?",
      description:
        "Une application d’identification de plantes utilise la reconnaissance d’images pour suggérer le nom d’une plante et des informations utiles à partir d’une photo. Leafio associe l’identification par IA à des informations sur la santé des plantes et à des conseils pratiques pour aider les débutants comme les jardiniers expérimentés à mieux comprendre leurs plantes et à les garder en bonne santé.",
      leftImageAlt: "Plante près d’une fenêtre",
      centerTitle: "L’identification des plantes par IA dans votre poche",
      appAction: "Télécharger Leafio pour iPhone",
      appDescription:
        "Application éducative pour iPhone et iPad sous iOS 15.0 ou version ultérieure. Téléchargement gratuit ; achats intégrés facultatifs.",
      centerImageAlt: "Bonsaï posé sur une table",
      rightImageAlt: "Plante dans un pot blanc",
    },
    features: {
      title: "Fonctionnalités et avantages de l’identificateur de plantes",
      description:
        "Utilisez une seule application pour reconnaître les plantes, repérer d’éventuels signes de maladie et trouver des conseils utiles pour garder votre jardin intérieur ou extérieur en bonne santé.",
      items: [
        {
          title: "Identifier les plantes",
          imageAlt: "Identifier une plante à partir d’une photo",
        },
        {
          title: "Vérifier la santé des plantes",
          imageAlt: "Vérifier la santé d’une plante",
        },
      ],
    },
    how: {
      title: "Comment fonctionne l’identificateur de plantes",
      description:
        "Identifiez une plante inconnue à partir d’une photo en trois étapes simples, puis découvrez ses besoins.",
      stepsImageAlt: "Plante dans un pot",
      steps: [
        {
          title: "Prenez une photo nette de la plante",
          text: "Photographiez les feuilles, la fleur ou la plante entière sous une bonne lumière naturelle afin que l’IA puisse distinguer ses détails.",
        },
        {
          title: "Obtenez une identification par IA",
          text: "Leafio analyse l’image et suggère un nom de plante, une espèce probable et ses caractéristiques distinctives.",
        },
        {
          title: "Consultez les conseils de santé et d’entretien",
          text: "Découvrez des informations sur la plante, d’éventuels problèmes de santé et des conseils pratiques sur l’arrosage, la lumière et l’entretien.",
        },
      ],
      exploreTitle: "Explorez le monde fascinant des plantes",
      exploreDescription:
        "Découvrez différentes espèces végétales, leurs caractéristiques uniques et comment les aider à s’épanouir.",
      plants: [
        {
          name: "Monstera deliciosa",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Plante d’intérieur",
          temp: "18–30 °C",
          imageAlt: "Monstera deliciosa d’intérieur",
        },
        {
          name: "Cactus colonnaire",
          image: "/home-images/Columnar-Cactus.png",
          type: "Plante du désert",
          temp: "18–32 °C",
          imageAlt: "Cactus colonnaire",
        },
        {
          name: "Aloe vera",
          image: "/home-images/Aloe-Vera.png",
          type: "Plante succulente",
          temp: "15–30 °C",
          imageAlt: "Plante d’aloe vera",
        },
      ],
    },
    reviews: {
      title: "Adoptée par les passionnés de plantes",
      description: "Découvrez l’expérience de nos utilisateurs avec Leafio.",
      texts: [
        "Avec Leafio, identifier les plantes est incroyablement facile. J’aime la rapidité avec laquelle l’application fournit des informations détaillées et des conseils d’entretien personnalisés.",
        "La détection des maladies et les conseils d’arrosage sont très utiles. L’application est simple, joliment conçue et vivement recommandée !",
      ],
      imageAlts: [
        "Photo d’Olivia Bennett",
        "Photo de James Anderson",
      ],
    },
    contact: {
      title: "Contactez-nous",
      description:
        "Nous traitons vos informations afin de vous contacter et de discuter de votre projet.",
      infoTitles: ["E-mail", "Téléphone", "Adresse"],
      reachUs: "Nous contacter",
      mapTitle: "Notre emplacement sur la carte",
      firstName: "Prénom",
      lastName: "Nom",
      email: "Adresse e-mail",
      phone: "Numéro de téléphone",
      subject: "Objet",
      message: "Message",
      securityCheck: "Vérification de sécurité",
      newCode: "Nouveau code",
      captchaLabel: "Code CAPTCHA",
      captchaAlt: "Vérification visuelle de sécurité",
      captchaPrompt: "Saisissez les caractères affichés",
      captchaPlaceholder: "Saisissez les caractères affichés",
      captchaLoading: "Chargement…",
      captchaUnavailable: "Indisponible",
      submit: "Envoyer le message",
      submitting: "Envoi en cours…",
      sentTitle: "Message envoyé avec succès !",
      sentMessage: (name) =>
        `Merci, ${name} ! Votre message a été envoyé à l’équipe Leafio.`,
      sendAnother: "Envoyer un autre message",
      errors: {
        captchaLoad: "Impossible de charger la vérification de sécurité.",
        requestFailed:
          "La demande n’a pas pu aboutir. Veuillez réessayer.",
        notConfigured: "Le formulaire de contact est temporairement indisponible.",
        submitAgain: "Veuillez envoyer le formulaire à nouveau.",
        checkFields: "Vérifiez les champs du formulaire et réessayez.",
        captchaExpired: "La vérification a expiré. Veuillez réessayer.",
        captchaIncorrect:
          "Le code de sécurité est incorrect ou expiré. Veuillez réessayer.",
        sendFailed:
          "Votre message n’a pas pu être envoyé pour le moment. Veuillez réessayer plus tard.",
        sendTryAgain: "Votre message n’a pas pu être envoyé. Veuillez réessayer.",
      },
    },
    faq: {
      title: "FAQ sur l’identification des plantes",
      description:
        "Trouvez des réponses claires sur l’identification des plantes par IA, la qualité des photos, la santé des plantes et leur entretien.",
      imageAlt: "Lys de la paix dans un pot",
      items: [
        {
          question: "Qu’est-ce qu’une application d’identification de plantes ?",
          answer:
            "Une application d’identification de plantes analyse une photo et suggère un nom ou une espèce probable. Leafio fournit aussi des informations utiles, des indications sur la santé de la plante et des conseils d’entretien.",
        },
        {
          question: "Comment fonctionne l’identification des plantes par IA ?",
          answer:
            "L’IA compare les détails visibles sur votre photo, comme la forme, la couleur et la texture des feuilles ou la croissance de la plante, aux informations qu’elle a apprises afin de proposer une correspondance probable.",
        },
        {
          question: "Leafio peut-il identifier une plante à partir d’une photo ?",
          answer:
            "Oui. Prenez ou importez une photo nette des feuilles, de la fleur ou de la plante entière. Leafio l’analyse et propose une identification accompagnée d’informations utiles.",
        },
        {
          question: "Le vérificateur de santé peut-il repérer des signes de maladie ?",
          answer:
            "À partir d’une photo nette, Leafio peut signaler des signes possibles de problèmes courants et proposer des conseils généraux. Vérifiez les résultats avant d’utiliser des pesticides ou d’autres traitements.",
        },
        {
          question: "Quelle est la précision de l’identification par photo ?",
          answer:
            "Les résultats dépendent de la qualité, de l’angle et de la lumière de la photo, ainsi que des caractéristiques distinctives de la plante. Utilisez une image nette et bien éclairée, puis comparez les caractéristiques suggérées à votre plante.",
        },
        {
          question: "Leafio donne-t-il des conseils d’entretien ?",
          answer:
            "Oui. Après l’identification, vous pouvez consulter des conseils sur l’arrosage, la lumière, la température et l’entretien général pour favoriser une croissance saine.",
        },
      ],
    },
    footer: {
      title: "Identifiez votre plante et aidez-la à s’épanouir",
      description:
        "Téléchargez l’identificateur de plantes par IA de Leafio pour reconnaître une plante sur photo, découvrir des informations sur sa santé et obtenir des conseils d’entretien pratiques.",
      download: "Télécharger Leafio",
      home: "Accueil",
      privacy: "Politique de confidentialité",
      terms: "Conditions générales",
      contact: "Contactez-nous",
      copyrightPrefix: "Créé avec ",
      copyrightSuffix:
        " par Devsrank Pvt. Ltd. Tous droits réservés.",
    },
    seo: {
      title: "Identificateur de plantes par IA et conseils d’entretien | Leafio",
      description:
        "Identifiez les plantes à partir d’une photo, repérez d’éventuels problèmes de santé et obtenez des conseils d’entretien avec Leafio. Téléchargez l’application.",
      keywords: [
        "identificateur de plantes",
        "identification de plantes par IA",
        "identifier une plante par photo",
        "application d’identification de plantes",
        "détection des maladies des plantes",
        "application d’entretien des plantes",
      ],
      imageAlt:
        "Identificateur de plantes Leafio par IA : identifier, comprendre et cultiver des plantes en bonne santé",
      appName: "Leafio : identificateur de plantes par IA",
      appDescription:
        "Leafio associe l’identification des plantes par IA à des informations sur leur santé et à des conseils d’entretien pratiques, pour les débutants comme pour les jardiniers expérimentés.",
      howToTitle: "Comment fonctionne l’identification des plantes",
    },
    og: {
      title: "Identifier les plantes",
      tagline: "Ne devinez plus le nom de vos plantes.",
      promise: "Identifier • Comprendre • Cultiver",
    },
  },
  ru: {
    htmlLang: "ru-RU",
    logoAlt: "Логотип Leafio",
    homepageLabel: "Главная страница Leafio",
    loading: {
      contact: "Загрузка формы обратной связи",
      faqs: "Загрузка часто задаваемых вопросов",
    },
    nav: {
      home: "Главная",
      apps: "Приложения",
      about: "О приложении",
      discover: "Открыть",
      blog: "Блог",
      contact: "Контакты",
      download: "Скачать приложение",
      appStoreLabel: "Скачать Leafio в App Store",
      openMenu: "Открыть меню навигации",
      closeMenu: "Закрыть меню навигации",
    },
    hero: {
      eyebrow: "Определитель растений с ИИ",
      title: "Мгновенное определение растений с помощью ИИ",
      description:
        "Определитель растений Leafio поможет распознать растение по фото и за несколько секунд получить полезные советы по уходу, сведения о здоровье растения и рекомендации по выращиванию.",
      action: "Определить растение",
      imageAlt: "Анализ здоровья растений с помощью искусственного интеллекта",
    },
    about: {
      title: "Что такое приложение для определения растений?",
      description:
        "Приложение для определения растений использует распознавание изображений, чтобы определить возможное название растения и показать полезную информацию по фотографии. Leafio объединяет определение растений с помощью ИИ, сведения об их здоровье и практические советы по уходу, помогая новичкам и опытным цветоводам лучше понимать свои растения и поддерживать их здоровье.",
      leftImageAlt: "Растение у окна",
      centerTitle: "Определение растений с ИИ всегда под рукой",
      appAction: "Скачать Leafio для iPhone",
      appDescription:
        "Образовательное приложение для iPhone и iPad с iOS 15.0 или новее. Бесплатная загрузка; доступны необязательные встроенные покупки.",
      centerImageAlt: "Бонсай на столе",
      rightImageAlt: "Растение в белом горшке",
    },
    features: {
      title: "Возможности и преимущества определителя растений",
      description:
        "Используйте одно приложение, чтобы распознавать растения, замечать возможные признаки заболеваний и находить полезные советы для здорового сада дома и на улице.",
      items: [
        {
          title: "Определить растение",
          imageAlt: "Определение растения по фотографии",
        },
        {
          title: "Проверить здоровье растения",
          imageAlt: "Проверка здоровья растения",
        },
      ],
    },
    how: {
      title: "Как работает определитель растений",
      description:
        "Определите незнакомое растение по фотографии за три простых шага и узнайте больше о его потребностях.",
      stepsImageAlt: "Растение в горшке",
      steps: [
        {
          title: "Сделайте чёткое фото растения",
          text: "Снимите листья, цветок или растение целиком при хорошем естественном освещении, чтобы ИИ мог распознать важные детали.",
        },
        {
          title: "Получите результат определения с ИИ",
          text: "Leafio проанализирует изображение и предложит вероятное название растения, его вид и отличительные признаки.",
        },
        {
          title: "Изучите советы по уходу и здоровью",
          text: "Узнайте больше о растении, возможных проблемах со здоровьем и практических рекомендациях по поливу, освещению и уходу.",
        },
      ],
      exploreTitle: "Откройте для себя удивительный мир растений",
      exploreDescription:
        "Познакомьтесь с разными видами растений, их особенностями и узнайте, как помочь им расти здоровыми.",
      plants: [
        {
          name: "Монстера делициоза",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Комнатное растение",
          temp: "18–30 °C",
          imageAlt: "Комнатная монстера делициоза",
        },
        {
          name: "Колоновидный кактус",
          image: "/home-images/Columnar-Cactus.png",
          type: "Пустынное растение",
          temp: "18–32 °C",
          imageAlt: "Колоновидный кактус",
        },
        {
          name: "Алоэ вера",
          image: "/home-images/Aloe-Vera.png",
          type: "Суккулент",
          temp: "15–30 °C",
          imageAlt: "Растение алоэ вера",
        },
      ],
    },
    reviews: {
      title: "Любимое приложение ценителей растений",
      description: "Узнайте, что пользователи думают о Leafio.",
      texts: [
        "С Leafio определять растения невероятно просто. Мне нравится, как быстро приложение показывает подробную информацию и персональные советы по уходу.",
        "Распознавание болезней растений и рекомендации по поливу очень полезны. Приложение простое, красивое и заслуживает самых высоких рекомендаций!",
      ],
      imageAlts: [
        "Фотография Оливии Беннетт",
        "Фотография Джеймса Андерсона",
      ],
    },
    contact: {
      title: "Свяжитесь с нами",
      description:
        "Мы обрабатываем ваши данные, чтобы связаться с вами и обсудить ваш проект.",
      infoTitles: ["Электронная почта", "Телефон", "Адрес"],
      reachUs: "Наши контакты",
      mapTitle: "Наше местоположение на карте",
      firstName: "Имя",
      lastName: "Фамилия",
      email: "Электронная почта",
      phone: "Номер телефона",
      subject: "Тема",
      message: "Сообщение",
      securityCheck: "Проверка безопасности",
      newCode: "Новый код",
      captchaLabel: "Код CAPTCHA",
      captchaAlt: "Визуальная проверка безопасности",
      captchaPrompt: "Введите показанные символы",
      captchaPlaceholder: "Введите показанные символы",
      captchaLoading: "Загрузка…",
      captchaUnavailable: "Недоступно",
      submit: "Отправить сообщение",
      submitting: "Отправка…",
      sentTitle: "Сообщение успешно отправлено!",
      sentMessage: (name) =>
        `Спасибо, ${name}! Ваше сообщение отправлено команде Leafio.`,
      sendAnother: "Отправить ещё одно сообщение",
      errors: {
        captchaLoad: "Не удалось загрузить проверку безопасности.",
        requestFailed: "Не удалось выполнить запрос. Попробуйте ещё раз.",
        notConfigured: "Форма обратной связи временно недоступна.",
        submitAgain: "Отправьте форму ещё раз.",
        checkFields: "Проверьте поля формы и попробуйте ещё раз.",
        captchaExpired: "Срок действия проверки истёк. Попробуйте ещё раз.",
        captchaIncorrect:
          "Неверный или просроченный код безопасности. Попробуйте ещё раз.",
        sendFailed:
          "Не удалось отправить сообщение. Попробуйте позже.",
        sendTryAgain: "Не удалось отправить сообщение. Попробуйте ещё раз.",
      },
    },
    faq: {
      title: "Часто задаваемые вопросы об определении растений",
      description:
        "Ответы на вопросы об определении растений с ИИ, качестве фото, здоровье растений и уходе за ними.",
      imageAlt: "Спатифиллум в горшке",
      items: [
        {
          question: "Что такое приложение для определения растений?",
          answer:
            "Такое приложение анализирует фотографию растения и предлагает его вероятное название или вид. Leafio также показывает полезные сведения о растении, возможных проблемах со здоровьем и уходе.",
        },
        {
          question: "Как работает определитель растений с ИИ?",
          answer:
            "ИИ сравнивает детали на фотографии — например, форму, цвет и текстуру листьев, а также особенности роста — с известной информацией о растениях и предлагает наиболее вероятное совпадение.",
        },
        {
          question: "Может ли Leafio определить растение по фотографии?",
          answer:
            "Да. Сфотографируйте или загрузите чёткое изображение листьев, цветка или растения целиком. Leafio проанализирует фото и предложит вариант определения с полезной информацией.",
        },
        {
          question: "Может ли проверка здоровья растений выявить признаки болезни?",
          answer:
            "По чёткой фотографии Leafio может отметить возможные признаки распространённых проблем и дать общие рекомендации. Проверяйте результаты, прежде чем применять пестициды или другие средства.",
        },
        {
          question: "Насколько точно растение определяется по фото?",
          answer:
            "Результат зависит от качества и угла съёмки, освещения и того, насколько характерны признаки растения. Используйте чёткое фото при хорошем освещении и сравните предложенные признаки с растением.",
        },
        {
          question: "Даёт ли Leafio советы по уходу за растениями?",
          answer:
            "Да. После определения растения можно узнать о поливе, освещении, температуре и общем уходе, чтобы поддерживать его здоровый рост.",
        },
      ],
    },
    footer: {
      title: "Определите растение и помогите ему расти",
      description:
        "Скачайте определитель растений Leafio с ИИ, чтобы распознавать растения по фото, узнавать об их здоровье и получать практические советы по уходу.",
      download: "Скачать Leafio",
      home: "Главная",
      privacy: "Политика конфиденциальности",
      terms: "Условия использования",
      contact: "Связаться с нами",
      copyrightPrefix: "Создано с ",
      copyrightSuffix:
        " компанией Devsrank Pvt. Ltd. Все права защищены.",
    },
    seo: {
      title: "Определитель растений с ИИ: распознавание по фото | Leafio",
      description:
        "Определяйте растения по фото, замечайте возможные проблемы со здоровьем и получайте советы по уходу с Leafio. Скачайте приложение и начните выращивать.",
      keywords: [
        "определитель растений",
        "определитель растений с ИИ",
        "определить растение по фото",
        "приложение для определения растений",
        "определение болезней растений",
        "приложение для ухода за растениями",
      ],
      imageAlt:
        "Определитель растений Leafio с ИИ — распознавайте растения, узнавайте о них и помогайте им расти здоровыми",
      appName: "Leafio: определитель растений с ИИ",
      appDescription:
        "Leafio объединяет определение растений с помощью ИИ, сведения об их здоровье и практические советы по уходу для новичков и опытных цветоводов.",
      howToTitle: "Как работает определитель растений",
    },
    og: {
      title: "Определение растений",
      tagline: "Больше не нужно гадать, что за растение.",
      promise: "Определяйте • Узнавайте • Выращивайте",
    },
  },
  cn: {
    htmlLang: "zh-CN",
    logoAlt: "Leafio 标志",
    homepageLabel: "Leafio 主页",
    loading: {
      contact: "正在加载联系表单",
      faqs: "正在加载常见问题",
    },
    nav: {
      home: "首页",
      apps: "应用",
      about: "关于",
      discover: "探索",
      blog: "博客",
      contact: "联系我们",
      download: "下载应用",
      appStoreLabel: "从 App Store 下载 Leafio",
      openMenu: "打开导航菜单",
      closeMenu: "关闭导航菜单",
    },
    hero: {
      eyebrow: "AI 植物识别",
      title: "使用 AI 即时识别植物",
      description:
        "Leafio 植物识别工具可通过照片帮助您识别植物，并在几秒钟内提供实用的养护建议、健康状况信息和种植指导。",
      action: "识别我的植物",
      imageAlt: "AI 植物健康分析",
    },
    about: {
      title: "什么是植物识别应用？",
      description:
        "植物识别应用利用图像识别技术，根据照片推测植物名称并提供实用信息。Leafio 将 AI 植物识别、植物健康信息和实用养护建议结合起来，帮助新手和有经验的种植者更好地了解植物，让植物健康生长。",
      leftImageAlt: "窗边的植物",
      centerTitle: "随身携带的 AI 植物识别工具",
      appAction: "下载 iPhone 版 Leafio",
      appDescription:
        "适用于运行 iOS 15.0 或更高版本的 iPhone 和 iPad 的教育类应用。免费下载；提供可选的 App 内购买项目。",
      centerImageAlt: "桌上的盆景",
      rightImageAlt: "白色花盆中的植物",
    },
    features: {
      title: "植物识别工具的功能与优势",
      description:
        "使用一款植物识别应用来识别植物、了解可能的病害迹象，并获取实用养护信息，让室内外植物健康生长。",
      items: [
        {
          title: "识别植物",
          imageAlt: "通过照片识别植物",
        },
        {
          title: "检查植物健康状况",
          imageAlt: "检查植物的健康状况",
        },
      ],
    },
    how: {
      title: "植物识别工具的工作原理",
      description:
        "只需三个简单步骤，即可通过照片识别陌生植物，并进一步了解它的生长需求。",
      stepsImageAlt: "花盆中的植物",
      steps: [
        {
          title: "拍摄清晰的植物照片",
          text: "在自然光线充足的地方拍摄叶片、花朵或整株植物，让 AI 能够识别重要细节。",
        },
        {
          title: "获取 AI 植物识别结果",
          text: "Leafio 会分析图像，并推荐可能的植物名称、种类及其特征。",
        },
        {
          title: "查看养护和健康信息",
          text: "了解植物详情、可能的健康问题，以及浇水、光照和日常养护方面的实用建议。",
        },
      ],
      exploreTitle: "探索精彩的植物世界",
      exploreDescription:
        "认识多种植物及其独特特征，了解如何帮助它们茁壮生长。",
      plants: [
        {
          name: "龟背竹",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "室内植物",
          temp: "18–30°C",
          imageAlt: "室内龟背竹",
        },
        {
          name: "柱状仙人掌",
          image: "/home-images/Columnar-Cactus.png",
          type: "沙漠植物",
          temp: "18–32°C",
          imageAlt: "柱状仙人掌",
        },
        {
          name: "芦荟",
          image: "/home-images/Aloe-Vera.png",
          type: "多肉植物",
          temp: "15–30°C",
          imageAlt: "芦荟植株",
        },
      ],
    },
    reviews: {
      title: "深受植物爱好者喜爱",
      description: "看看用户如何评价他们使用 Leafio 的体验。",
      texts: [
        "Leafio 让植物识别变得非常简单。我很喜欢它能快速提供详细的植物信息和个性化养护建议。",
        "植物病害识别和浇水建议都很实用。应用简单易用，设计精美，非常值得推荐！",
      ],
      imageAlts: [
        "Olivia Bennett 的照片",
        "James Anderson 的照片",
      ],
    },
    contact: {
      title: "联系我们",
      description: "我们会处理您的信息，以便与您联系并讨论您的项目。",
      infoTitles: ["电子邮箱", "电话", "地址"],
      reachUs: "联系 Leafio",
      mapTitle: "我们在地图上的位置",
      firstName: "名字",
      lastName: "姓氏",
      email: "电子邮箱",
      phone: "电话号码",
      subject: "主题",
      message: "留言",
      securityCheck: "安全验证",
      newCode: "换一组验证码",
      captchaLabel: "验证码",
      captchaAlt: "图形安全验证",
      captchaPrompt: "请输入图中显示的字符",
      captchaPlaceholder: "请输入图中显示的字符",
      captchaLoading: "正在加载…",
      captchaUnavailable: "暂不可用",
      submit: "发送留言",
      submitting: "正在发送…",
      sentTitle: "留言已成功发送！",
      sentMessage: (name) =>
        `谢谢你，${name}！你的留言已发送给 Leafio 团队。`,
      sendAnother: "再发送一条留言",
      errors: {
        captchaLoad: "无法加载安全验证。",
        requestFailed: "无法完成请求，请重试。",
        notConfigured: "联系表单暂时不可用。",
        submitAgain: "请重新提交表单。",
        checkFields: "请检查表单内容并重试。",
        captchaExpired: "安全验证已过期，请重试。",
        captchaIncorrect: "验证码错误或已过期，请重试。",
        sendFailed: "暂时无法发送留言，请稍后重试。",
        sendTryAgain: "无法发送留言，请重试。",
      },
    },
    faq: {
      title: "植物识别常见问题",
      description:
        "了解 AI 植物识别、照片质量、植物健康信息和养护建议的相关问题。",
      imageAlt: "花盆中的白鹤芋",
      items: [
        {
          question: "什么是植物识别应用？",
          answer:
            "植物识别应用会分析植物照片，并推测植物名称或种类。Leafio 还会提供实用的植物信息、可能的健康状况提示和养护建议。",
        },
        {
          question: "AI 植物识别工具如何工作？",
          answer:
            "AI 会将照片中的可见特征（例如叶片形状、颜色、纹理和生长方式）与已学习的植物信息进行比较，并推荐可能的匹配结果。",
        },
        {
          question: "Leafio 可以通过照片识别植物吗？",
          answer:
            "可以。拍摄或上传清晰的叶片、花朵或整株植物照片，Leafio 会分析照片并提供识别建议及相关植物信息。",
        },
        {
          question: "植物健康检查可以发现病害迹象吗？",
          answer:
            "通过清晰的照片，Leafio 可以提示常见植物健康问题的可能迹象，并提供一般性的后续建议。使用农药或其他处理方法前，请先核实结果。",
        },
        {
          question: "通过照片识别植物的准确度如何？",
          answer:
            "识别结果取决于图像质量、拍摄角度、光线以及植物特征是否明显。请使用清晰、光线充足的照片，并将建议特征与实际植物进行比较。",
        },
        {
          question: "Leafio 会提供植物养护建议吗？",
          answer:
            "会。识别植物后，您可以查看浇水、光照、温度和日常养护建议，帮助植物健康生长。",
        },
      ],
    },
    footer: {
      title: "识别植物，助它茁壮成长",
      description:
        "下载 Leafio AI 植物识别工具，通过照片识别陌生植物、了解健康状况，并随时获取实用养护建议。",
      download: "下载 Leafio",
      home: "首页",
      privacy: "隐私政策",
      terms: "条款与条件",
      contact: "联系我们",
      copyrightPrefix: "用心打造 ",
      copyrightSuffix: " — Devsrank Pvt. Ltd. 版权所有。",
    },
    seo: {
      title: "AI 植物识别：拍照识别植物并获取养护建议 | Leafio",
      description:
        "使用 Leafio 通过照片识别植物、发现可能的健康问题并获取实用养护建议。下载应用，开启种植体验。",
      keywords: [
        "植物识别",
        "AI 植物识别",
        "拍照识别植物",
        "植物识别应用",
        "植物病害识别",
        "植物养护应用",
      ],
      imageAlt: "Leafio AI 植物识别 — 识别植物、了解植物并帮助植物健康生长",
      appName: "Leafio：AI 植物识别",
      appDescription:
        "Leafio 将 AI 植物识别、植物健康信息和实用养护建议结合起来，适合新手和有经验的种植者使用。",
      howToTitle: "植物识别工具的工作原理",
    },
    og: {
      title: "植物识别",
      tagline: "识别植物，不再靠猜。",
      promise: "识别 • 了解 • 种植",
    },
  },
  br: {
    htmlLang: "pt-BR",
    logoAlt: "Logotipo da Leafio",
    homepageLabel: "Página inicial da Leafio",
    loading: {
      contact: "Carregando formulário de contato",
      faqs: "Carregando perguntas frequentes",
    },
    nav: {
      home: "Início",
      apps: "Aplicativos",
      about: "Sobre",
      discover: "Descobrir",
      blog: "Blog",
      contact: "Contato",
      download: "Baixar aplicativo",
      appStoreLabel: "Baixar Leafio na App Store",
      openMenu: "Abrir menu de navegação",
      closeMenu: "Fechar menu de navegação",
    },
    hero: {
      eyebrow: "Identificador de plantas com IA",
      title: "Identificação instantânea de plantas com IA",
      description:
        "O identificador de plantas da Leafio ajuda você a reconhecer plantas por foto e descobrir, em segundos, dicas úteis de cuidados, informações sobre saúde e orientações de cultivo.",
      action: "Identificar minha planta",
      imageAlt: "Análise da saúde das plantas com inteligência artificial",
    },
    about: {
      title: "O que é um aplicativo para identificar plantas?",
      description:
        "Um aplicativo para identificar plantas usa reconhecimento de imagens para sugerir o nome de uma planta e informações úteis a partir de uma foto. A Leafio combina identificação de plantas com IA, informações sobre a saúde das plantas e dicas práticas de cuidados para ajudar iniciantes e cultivadores experientes a entender melhor suas plantas e mantê-las saudáveis.",
      leftImageAlt: "Planta perto de uma janela",
      centerTitle: "Identificação de plantas com IA no seu bolso",
      appAction: "Baixar Leafio para iPhone",
      appDescription:
        "Aplicativo educativo para iPhone e iPad com iOS 15.0 ou posterior. Download gratuito; compras opcionais dentro do app.",
      centerImageAlt: "Bonsai sobre uma mesa",
      rightImageAlt: "Planta em um vaso branco",
    },
    features: {
      title: "Recursos e benefícios do identificador de plantas",
      description:
        "Use um só aplicativo para identificar plantas, descobrir possíveis sinais de doenças e encontrar dicas úteis para manter saudáveis as plantas de ambientes internos e externos.",
      items: [
        {
          title: "Identificar plantas",
          imageAlt: "Identificar plantas por foto",
        },
        {
          title: "Verificar a saúde da planta",
          imageAlt: "Verificar a saúde de uma planta",
        },
      ],
    },
    how: {
      title: "Como funciona o identificador de plantas",
      description:
        "Identifique uma planta desconhecida por foto em três passos simples e descubra mais sobre as necessidades dela.",
      stepsImageAlt: "Planta em um vaso",
      steps: [
        {
          title: "Tire uma foto nítida da planta",
          text: "Fotografe as folhas, a flor ou a planta inteira com boa luz natural para que a IA consiga reconhecer os detalhes importantes.",
        },
        {
          title: "Receba uma identificação com IA",
          text: "A Leafio analisa a imagem e sugere um possível nome, espécie e características da planta.",
        },
        {
          title: "Veja dicas de cuidados e saúde",
          text: "Explore informações sobre a planta, possíveis problemas de saúde e orientações práticas sobre rega, luz e cuidados diários.",
        },
      ],
      exploreTitle: "Explore o fascinante mundo das plantas",
      exploreDescription:
        "Conheça diferentes espécies, descubra suas características e aprenda como ajudá-las a crescer saudáveis.",
      plants: [
        {
          name: "Costela-de-adão",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Planta de interior",
          temp: "18–30 °C",
          imageAlt: "Costela-de-adão cultivada em ambiente interno",
        },
        {
          name: "Cacto colunar",
          image: "/home-images/Columnar-Cactus.png",
          type: "Planta do deserto",
          temp: "18–32 °C",
          imageAlt: "Cacto colunar",
        },
        {
          name: "Babosa",
          image: "/home-images/Aloe-Vera.png",
          type: "Planta suculenta",
          temp: "15–30 °C",
          imageAlt: "Planta de babosa",
        },
      ],
    },
    reviews: {
      title: "Aprovado por quem ama plantas",
      description: "Veja o que nossos usuários dizem sobre a Leafio.",
      texts: [
        "Identificar plantas com a Leafio é muito fácil. Gosto de como o app fornece rapidamente informações detalhadas e dicas de cuidados personalizadas.",
        "A identificação de doenças e as orientações de rega são muito úteis. O app é simples, bonito e altamente recomendado!",
      ],
      imageAlts: [
        "Foto de Olivia Bennett",
        "Foto de James Anderson",
      ],
    },
    contact: {
      title: "Fale conosco",
      description:
        "Usamos suas informações para entrar em contato e conversar sobre o seu projeto.",
      infoTitles: ["E-mail", "Telefone", "Endereço"],
      reachUs: "Entre em contato",
      mapTitle: "Nossa localização no mapa",
      firstName: "Nome",
      lastName: "Sobrenome",
      email: "E-mail",
      phone: "Telefone",
      subject: "Assunto",
      message: "Mensagem",
      securityCheck: "Verificação de segurança",
      newCode: "Novo código",
      captchaLabel: "Código CAPTCHA",
      captchaAlt: "Verificação visual de segurança",
      captchaPrompt: "Digite os caracteres exibidos",
      captchaPlaceholder: "Digite os caracteres exibidos",
      captchaLoading: "Carregando…",
      captchaUnavailable: "Indisponível",
      submit: "Enviar mensagem",
      submitting: "Enviando…",
      sentTitle: "Mensagem enviada com sucesso!",
      sentMessage: (name) =>
        `Obrigado, ${name}! Sua mensagem foi enviada à equipe da Leafio.`,
      sendAnother: "Enviar outra mensagem",
      errors: {
        captchaLoad: "Não foi possível carregar a verificação de segurança.",
        requestFailed: "Não foi possível concluir a solicitação. Tente novamente.",
        notConfigured: "O formulário de contato está temporariamente indisponível.",
        submitAgain: "Envie o formulário novamente.",
        checkFields: "Confira os campos do formulário e tente novamente.",
        captchaExpired: "A verificação de segurança expirou. Tente novamente.",
        captchaIncorrect:
          "O código de segurança está incorreto ou expirou. Tente novamente.",
        sendFailed:
          "Não foi possível enviar sua mensagem agora. Tente novamente mais tarde.",
        sendTryAgain: "Não foi possível enviar sua mensagem. Tente novamente.",
      },
    },
    faq: {
      title: "Perguntas frequentes sobre identificação de plantas",
      description:
        "Encontre respostas sobre identificação de plantas com IA, qualidade das fotos, saúde das plantas e dicas de cuidados.",
      imageAlt: "Lírio-da-paz em um vaso",
      items: [
        {
          question: "O que é um aplicativo para identificar plantas?",
          answer:
            "Um identificador de plantas analisa uma foto e sugere um possível nome ou espécie. A Leafio também oferece informações úteis, indicações sobre a saúde da planta e dicas de cuidados.",
        },
        {
          question: "Como funciona um identificador de plantas com IA?",
          answer:
            "A IA compara detalhes visíveis na foto, como formato, cor e textura das folhas e padrão de crescimento, com informações sobre plantas para sugerir uma possível identificação.",
        },
        {
          question: "A Leafio identifica uma planta por foto?",
          answer:
            "Sim. Tire ou envie uma foto nítida das folhas, da flor ou da planta inteira. A Leafio analisa a imagem e sugere uma identificação com informações relevantes.",
        },
        {
          question: "A verificação de saúde identifica sinais de doenças?",
          answer:
            "Com uma foto nítida, a Leafio pode destacar possíveis sinais de problemas comuns e oferecer orientações gerais. Confira os resultados antes de aplicar pesticidas ou outros tratamentos.",
        },
        {
          question: "Qual é a precisão da identificação de plantas por foto?",
          answer:
            "Os resultados dependem da qualidade, do ângulo e da iluminação da foto e das características da planta. Use uma imagem nítida e bem iluminada e compare as características sugeridas com a planta.",
        },
        {
          question: "A Leafio oferece dicas de cuidados com plantas?",
          answer:
            "Sim. Depois de identificar uma planta, você pode consultar orientações sobre rega, luz, temperatura e cuidados gerais para ajudar no crescimento saudável.",
        },
      ],
    },
    footer: {
      title: "Identifique sua planta e ajude-a a crescer",
      description:
        "Baixe o identificador de plantas com IA da Leafio para reconhecer plantas por foto, consultar informações de saúde e receber dicas práticas de cuidados.",
      download: "Baixar Leafio",
      home: "Início",
      privacy: "Política de Privacidade",
      terms: "Termos e Condições",
      contact: "Fale conosco",
      copyrightPrefix: "Feito com ",
      copyrightSuffix:
        " pela Devsrank Pvt. Ltd. Todos os direitos reservados.",
    },
    seo: {
      title: "Identificador de plantas com IA: reconheça plantas por foto | Leafio",
      description:
        "Identifique plantas por foto, descubra possíveis problemas de saúde e receba dicas práticas de cuidados com a Leafio. Baixe o app e comece a cultivar.",
      keywords: [
        "identificador de plantas",
        "identificador de plantas com IA",
        "identificar plantas por foto",
        "aplicativo para identificar plantas",
        "identificar doenças de plantas",
        "aplicativo de cuidados com plantas",
      ],
      imageAlt:
        "Identificador de plantas Leafio com IA — identifique, entenda e cultive plantas mais saudáveis",
      appName: "Leafio: identificador de plantas com IA",
      appDescription:
        "A Leafio combina identificação de plantas com IA, informações sobre saúde vegetal e dicas práticas de cuidados para iniciantes e cultivadores experientes.",
      howToTitle: "Como funciona o identificador de plantas",
    },
    og: {
      title: "Identificação de plantas",
      tagline: "Nunca mais adivinhe o nome de uma planta.",
      promise: "Identifique • Entenda • Cultive",
    },
  },
  jp: {
    htmlLang: "ja-JP",
    logoAlt: "Leafioのロゴ",
    homepageLabel: "Leafioのホームページ",
    loading: {
      contact: "お問い合わせフォームを読み込み中",
      faqs: "よくある質問を読み込み中",
    },
    nav: {
      home: "ホーム",
      apps: "アプリ",
      about: "Leafioについて",
      discover: "植物を知る",
      blog: "ブログ",
      contact: "お問い合わせ",
      download: "アプリをダウンロード",
      appStoreLabel: "App StoreからLeafioをダウンロード",
      openMenu: "ナビゲーションメニューを開く",
      closeMenu: "ナビゲーションメニューを閉じる",
    },
    hero: {
      eyebrow: "AI植物識別アプリ",
      title: "AI植物識別で植物をすぐに発見",
      description:
        "Leafioの植物識別アプリなら、写真から植物を判定し、育て方のヒントや健康状態の情報、栽培方法を数秒で確認できます。",
      action: "植物を識別する",
      imageAlt: "AIによる植物の健康状態分析",
    },
    about: {
      title: "植物識別アプリとは？",
      description:
        "植物識別アプリは画像認識を使い、写真から植物の名前や役立つ情報を推定します。LeafioはAIによる植物識別に、健康状態の情報や実用的な育て方のヒントを組み合わせ、初心者から経験豊富な栽培者まで植物をより深く理解し、元気に育てるお手伝いをします。",
      leftImageAlt: "窓辺に置かれた植物",
      centerTitle: "AI植物識別をいつでも手元に",
      appAction: "iPhone版Leafioをダウンロード",
      appDescription:
        "iOS 15.0以降を搭載したiPhoneとiPad向けの教育アプリです。無料でダウンロードでき、アプリ内課金は任意です。",
      centerImageAlt: "テーブルの上の盆栽",
      rightImageAlt: "白い鉢に植えられた植物",
    },
    features: {
      title: "植物識別アプリの機能とメリット",
      description:
        "1つのアプリで植物を識別し、病気の可能性があるサインを確認して、室内外の植物を健やかに育てるためのヒントを見つけましょう。",
      items: [
        {
          title: "植物を識別",
          imageAlt: "写真から植物を識別",
        },
        {
          title: "植物の健康状態を確認",
          imageAlt: "植物の健康状態を確認",
        },
      ],
    },
    how: {
      title: "植物識別アプリの使い方",
      description:
        "3つの簡単なステップで写真から植物を識別し、その植物に必要なお手入れを確認できます。",
      stepsImageAlt: "鉢植えの植物",
      steps: [
        {
          title: "植物を鮮明に撮影",
          text: "葉や花、植物全体を自然光の下で撮影すると、AIが大切な特徴を認識しやすくなります。",
        },
        {
          title: "AIによる植物識別結果を確認",
          text: "Leafioが画像を分析し、植物の名前や種類、見分けるポイントを提案します。",
        },
        {
          title: "育て方と健康状態のヒントを確認",
          text: "植物の詳細や健康上の問題の可能性を確認し、水やり、日当たり、日々のお手入れに役立つ情報を見つけましょう。",
        },
      ],
      exploreTitle: "植物の魅力あふれる世界を発見",
      exploreDescription:
        "さまざまな植物とその特徴を知り、元気に育てる方法を学びましょう。",
      plants: [
        {
          name: "モンステラ",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "観葉植物",
          temp: "18～30°C",
          imageAlt: "室内で育つモンステラ",
        },
        {
          name: "柱サボテン",
          image: "/home-images/Columnar-Cactus.png",
          type: "砂漠の植物",
          temp: "18～32°C",
          imageAlt: "柱サボテン",
        },
        {
          name: "アロエベラ",
          image: "/home-images/Aloe-Vera.png",
          type: "多肉植物",
          temp: "15～30°C",
          imageAlt: "アロエベラの株",
        },
      ],
    },
    reviews: {
      title: "植物好きに愛用されています",
      description: "Leafioを使ったユーザーの感想をご紹介します。",
      texts: [
        "Leafioを使うと植物をとても簡単に識別できます。詳しい植物情報や自分に合った育て方のヒントをすぐに確認できるところが気に入っています。",
        "植物の病気の検出や水やりのアドバイスがとても役立ちます。シンプルでデザインも美しく、おすすめのアプリです！",
      ],
      imageAlts: [
        "Olivia Bennettさんの写真",
        "James Andersonさんの写真",
      ],
    },
    contact: {
      title: "お問い合わせ",
      description:
        "お問い合わせやプロジェクトのご相談のために、お客様の情報を利用します。",
      infoTitles: ["メール", "電話", "住所"],
      reachUs: "お問い合わせ先",
      mapTitle: "地図上の所在地",
      firstName: "名",
      lastName: "姓",
      email: "メールアドレス",
      phone: "電話番号",
      subject: "件名",
      message: "メッセージ",
      securityCheck: "セキュリティ確認",
      newCode: "新しいコード",
      captchaLabel: "CAPTCHAコード",
      captchaAlt: "画像によるセキュリティ確認",
      captchaPrompt: "表示された文字を入力してください",
      captchaPlaceholder: "表示された文字を入力",
      captchaLoading: "読み込み中…",
      captchaUnavailable: "利用できません",
      submit: "メッセージを送信",
      submitting: "送信中…",
      sentTitle: "メッセージを送信しました！",
      sentMessage: (name) =>
        `${name}さん、ありがとうございます。メッセージをLeafioチームに送信しました。`,
      sendAnother: "別のメッセージを送信",
      errors: {
        captchaLoad: "セキュリティ確認を読み込めませんでした。",
        requestFailed: "リクエストを完了できませんでした。もう一度お試しください。",
        notConfigured: "お問い合わせフォームは一時的にご利用いただけません。",
        submitAgain: "フォームをもう一度送信してください。",
        checkFields: "入力内容を確認して、もう一度お試しください。",
        captchaExpired: "セキュリティ確認の有効期限が切れました。もう一度お試しください。",
        captchaIncorrect:
          "セキュリティコードが正しくないか、有効期限が切れています。もう一度お試しください。",
        sendFailed:
          "メッセージを送信できませんでした。時間をおいてもう一度お試しください。",
        sendTryAgain: "メッセージを送信できませんでした。もう一度お試しください。",
      },
    },
    faq: {
      title: "植物識別に関するよくある質問",
      description:
        "AI植物識別、写真の品質、植物の健康状態や育て方について、よくある質問にお答えします。",
      imageAlt: "鉢植えのスパティフィラム",
      items: [
        {
          question: "植物識別アプリとは何ですか？",
          answer:
            "植物識別アプリは写真を分析し、植物の名前や種類を推定します。Leafioでは植物の詳細情報や健康状態のヒント、育て方も確認できます。",
        },
        {
          question: "AI植物識別アプリはどのように機能しますか？",
          answer:
            "AIが葉の形や色、質感、成長の特徴など写真に写った情報を学習済みの植物データと照合し、可能性の高い植物を提案します。",
        },
        {
          question: "Leafioは写真から植物を識別できますか？",
          answer:
            "はい。葉や花、植物全体を鮮明に撮影するか、画像をアップロードしてください。Leafioが写真を分析し、関連情報とともに識別結果を提案します。",
        },
        {
          question: "植物の健康チェックで病気の兆候を確認できますか？",
          answer:
            "鮮明な写真から、よくある植物の不調の兆候を見つけ、一般的な対処方法を提案できます。農薬などを使う前に、結果を必ず確認してください。",
        },
        {
          question: "写真による植物識別の精度はどのくらいですか？",
          answer:
            "結果は写真の画質、角度、明るさ、植物の特徴によって変わります。明るく鮮明な写真を使い、提案された特徴を実際の植物と比べてください。",
        },
        {
          question: "Leafioで植物の育て方を確認できますか？",
          answer:
            "はい。識別後に水やり、日当たり、温度、日常のお手入れに関するヒントを確認し、植物の健やかな成長に役立てられます。",
        },
      ],
    },
    footer: {
      title: "植物を識別して、元気に育てましょう",
      description:
        "LeafioのAI植物識別アプリをダウンロードして、写真から植物を識別し、健康状態や実用的なお手入れ方法を確認しましょう。",
      download: "Leafioをダウンロード",
      home: "ホーム",
      privacy: "プライバシーポリシー",
      terms: "利用規約",
      contact: "お問い合わせ",
      copyrightPrefix: "心を込めて",
      copyrightSuffix: " — Devsrank Pvt. Ltd. 無断転載を禁じます。",
    },
    seo: {
      title: "AI植物識別アプリ｜写真から植物の名前と育て方を確認 | Leafio",
      description:
        "Leafioで写真から植物を識別し、健康上の問題の可能性や実用的なお手入れ方法を確認しましょう。アプリをダウンロードして植物を育てましょう。",
      keywords: [
        "植物識別アプリ",
        "AI植物識別",
        "写真から植物を識別",
        "植物判定アプリ",
        "植物の病気を調べる",
        "植物のお手入れアプリ",
      ],
      imageAlt:
        "Leafio AI植物識別 — 植物を識別し、理解して、健やかに育てる",
      appName: "Leafio：AI植物識別アプリ",
      appDescription:
        "LeafioはAIによる植物識別に、植物の健康状態や実用的なお手入れ方法を組み合わせ、初心者から経験豊富な栽培者までサポートします。",
      howToTitle: "植物識別アプリの使い方",
    },
    og: {
      title: "植物を識別",
      tagline: "植物の名前をもう迷わない。",
      promise: "識別 • 理解 • 栽培",
    },
  },
  mx: {
    htmlLang: "es-MX",
    logoAlt: "Logotipo de Leafio",
    homepageLabel: "Página de inicio de Leafio",
    loading: {
      contact: "Cargando formulario de contacto",
      faqs: "Cargando preguntas frecuentes",
    },
    nav: {
      home: "Inicio",
      apps: "Aplicaciones",
      about: "Acerca de",
      discover: "Descubrir",
      blog: "Blog",
      contact: "Contacto",
      download: "Descargar app",
      appStoreLabel: "Descargar Leafio en App Store",
      openMenu: "Abrir menú de navegación",
      closeMenu: "Cerrar menú de navegación",
    },
    hero: {
      eyebrow: "Identificador de plantas con IA",
      title: "Identifica plantas al instante con IA",
      description:
        "El identificador de plantas de Leafio te ayuda a reconocer plantas a partir de una foto y descubrir en segundos consejos útiles de cuidado, información sobre su salud y recomendaciones de cultivo.",
      action: "Identificar mi planta",
      imageAlt: "Análisis de la salud de las plantas con inteligencia artificial",
    },
    about: {
      title: "¿Qué es una aplicación para identificar plantas?",
      description:
        "Una aplicación para identificar plantas usa reconocimiento de imágenes para sugerir el nombre de una planta y ofrecer información útil a partir de una foto. Leafio combina la identificación con IA, información sobre la salud de las plantas y consejos prácticos para ayudar a principiantes y personas con experiencia a comprender mejor sus plantas y mantenerlas saludables.",
      leftImageAlt: "Planta junto a una ventana",
      centerTitle: "Identificación de plantas con IA en tu bolsillo",
      appAction: "Descargar Leafio para iPhone",
      appDescription:
        "Aplicación educativa para iPhone y iPad con iOS 15.0 o posterior. Descarga gratuita; compras opcionales dentro de la app.",
      centerImageAlt: "Bonsái sobre una mesa",
      rightImageAlt: "Planta en una maceta blanca",
    },
    features: {
      title: "Funciones y beneficios del identificador de plantas",
      description:
        "Usa una sola aplicación para reconocer plantas, detectar posibles señales de enfermedades y encontrar consejos útiles para mantener saludables tus plantas de interior y exterior.",
      items: [
        {
          title: "Identificar plantas",
          imageAlt: "Identificar plantas a partir de una foto",
        },
        {
          title: "Revisar la salud de las plantas",
          imageAlt: "Revisar la salud de una planta",
        },
      ],
    },
    how: {
      title: "Cómo funciona el identificador de plantas",
      description:
        "Identifica una planta desconocida a partir de una foto en tres sencillos pasos y descubre qué necesita para crecer.",
      stepsImageAlt: "Planta en una maceta",
      steps: [
        {
          title: "Toma una foto nítida de la planta",
          text: "Fotografía las hojas, la flor o la planta completa con buena luz natural para que la IA pueda reconocer los detalles importantes.",
        },
        {
          title: "Obtén una identificación con IA",
          text: "Leafio analiza la imagen y sugiere un posible nombre, especie y características distintivas de la planta.",
        },
        {
          title: "Consulta consejos de cuidado y salud",
          text: "Explora información sobre la planta, posibles problemas de salud y consejos prácticos sobre riego, luz y cuidados diarios.",
        },
      ],
      exploreTitle: "Explora el fascinante mundo de las plantas",
      exploreDescription:
        "Conoce distintas especies, descubre sus características y aprende cómo ayudarlas a crecer saludables.",
      plants: [
        {
          name: "Monstera deliciosa",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Planta de interior",
          temp: "18–30 °C",
          imageAlt: "Monstera deliciosa de interior",
        },
        {
          name: "Cactus columnar",
          image: "/home-images/Columnar-Cactus.png",
          type: "Planta del desierto",
          temp: "18–32 °C",
          imageAlt: "Cactus columnar",
        },
        {
          name: "Sábila",
          image: "/home-images/Aloe-Vera.png",
          type: "Planta suculenta",
          temp: "15–30 °C",
          imageAlt: "Planta de sábila",
        },
      ],
    },
    reviews: {
      title: "La favorita de quienes aman las plantas",
      description: "Esto dicen nuestros usuarios sobre su experiencia con Leafio.",
      texts: [
        "Con Leafio es muy fácil identificar plantas. Me encanta lo rápido que ofrece información detallada y consejos de cuidado personalizados.",
        "La detección de enfermedades y las recomendaciones de riego son muy útiles. La app es sencilla, tiene un diseño increíble y la recomiendo mucho.",
      ],
      imageAlts: [
        "Foto de Olivia Bennett",
        "Foto de James Anderson",
      ],
    },
    contact: {
      title: "Contáctanos",
      description:
        "Usamos tu información para comunicarnos contigo y platicar sobre tu proyecto.",
      infoTitles: ["Correo electrónico", "Teléfono", "Dirección"],
      reachUs: "Ponte en contacto",
      mapTitle: "Nuestra ubicación en el mapa",
      firstName: "Nombre",
      lastName: "Apellido",
      email: "Correo electrónico",
      phone: "Número de teléfono",
      subject: "Asunto",
      message: "Mensaje",
      securityCheck: "Verificación de seguridad",
      newCode: "Nuevo código",
      captchaLabel: "Código CAPTCHA",
      captchaAlt: "Verificación visual de seguridad",
      captchaPrompt: "Escribe los caracteres que aparecen",
      captchaPlaceholder: "Escribe los caracteres que aparecen",
      captchaLoading: "Cargando…",
      captchaUnavailable: "No disponible",
      submit: "Enviar mensaje",
      submitting: "Enviando…",
      sentTitle: "¡Mensaje enviado correctamente!",
      sentMessage: (name) =>
        `¡Gracias, ${name}! Tu mensaje se envió al equipo de Leafio.`,
      sendAnother: "Enviar otro mensaje",
      errors: {
        captchaLoad: "No se pudo cargar la verificación de seguridad.",
        requestFailed: "No se pudo completar la solicitud. Inténtalo de nuevo.",
        notConfigured: "El formulario de contacto no está disponible temporalmente.",
        submitAgain: "Vuelve a enviar el formulario.",
        checkFields: "Revisa los campos del formulario e inténtalo de nuevo.",
        captchaExpired: "La verificación de seguridad venció. Inténtalo de nuevo.",
        captchaIncorrect:
          "El código de seguridad es incorrecto o venció. Inténtalo de nuevo.",
        sendFailed:
          "No se pudo enviar tu mensaje en este momento. Inténtalo más tarde.",
        sendTryAgain: "No se pudo enviar tu mensaje. Inténtalo de nuevo.",
      },
    },
    faq: {
      title: "Preguntas frecuentes sobre identificación de plantas",
      description:
        "Encuentra respuestas sobre identificación de plantas con IA, calidad de las fotos, salud de las plantas y consejos de cuidado.",
      imageAlt: "Lirio de la paz en una maceta",
      items: [
        {
          question: "¿Qué es una aplicación para identificar plantas?",
          answer:
            "Un identificador de plantas analiza una foto y sugiere un posible nombre o especie. Leafio también ofrece información útil, datos sobre la salud de la planta y consejos de cuidado.",
        },
        {
          question: "¿Cómo funciona un identificador de plantas con IA?",
          answer:
            "La IA compara los detalles visibles en tu foto, como la forma, el color y la textura de las hojas y el patrón de crecimiento, con información sobre plantas para sugerir una posible coincidencia.",
        },
        {
          question: "¿Leafio puede identificar una planta a partir de una foto?",
          answer:
            "Sí. Toma o sube una foto nítida de las hojas, la flor o la planta completa. Leafio analiza la imagen y sugiere una identificación con información relevante.",
        },
        {
          question: "¿El verificador de salud puede detectar señales de enfermedades?",
          answer:
            "Con una foto nítida, Leafio puede señalar posibles signos de problemas comunes y ofrecer orientación general. Verifica los resultados antes de aplicar pesticidas u otros tratamientos.",
        },
        {
          question: "¿Qué tan precisa es la identificación de plantas por foto?",
          answer:
            "Los resultados dependen de la calidad, el ángulo y la iluminación de la foto, así como de las características de la planta. Usa una imagen nítida y bien iluminada y compara las características sugeridas con la planta.",
        },
        {
          question: "¿Leafio ofrece consejos para cuidar las plantas?",
          answer:
            "Sí. Después de identificar una planta, puedes consultar recomendaciones sobre riego, luz, temperatura y cuidados generales para ayudarla a crecer saludable.",
        },
      ],
    },
    footer: {
      title: "Identifica tu planta y ayúdala a crecer",
      description:
        "Descarga el identificador de plantas con IA de Leafio para reconocer plantas por foto, consultar información sobre su salud y obtener consejos prácticos de cuidado.",
      download: "Descargar Leafio",
      home: "Inicio",
      privacy: "Aviso de privacidad",
      terms: "Términos y condiciones",
      contact: "Contáctanos",
      copyrightPrefix: "Hecho con ",
      copyrightSuffix:
        " por Devsrank Pvt. Ltd. Todos los derechos reservados.",
    },
    seo: {
      title: "Identificador de plantas con IA: reconoce plantas por foto | Leafio",
      description:
        "Identifica plantas por foto, detecta posibles problemas de salud y recibe consejos prácticos de cuidado con Leafio. Descarga la app y empieza a cultivar.",
      keywords: [
        "identificador de plantas",
        "identificador de plantas con IA",
        "identificar plantas por foto",
        "aplicación para identificar plantas",
        "detectar enfermedades de plantas",
        "aplicación para cuidar plantas",
      ],
      imageAlt:
        "Identificador de plantas Leafio con IA: identifica, conoce y ayuda a tus plantas a crecer saludables",
      appName: "Leafio: identificador de plantas con IA",
      appDescription:
        "Leafio combina identificación de plantas con IA, información sobre su salud y consejos prácticos de cuidado para principiantes y personas con experiencia.",
      howToTitle: "Cómo funciona el identificador de plantas",
    },
    og: {
      title: "Identificación de plantas",
      tagline: "No vuelvas a adivinar qué planta es.",
      promise: "Identifica • Aprende • Cultiva",
    },
  },
  vn: {
    htmlLang: "vi-VN",
    logoAlt: "Logo Leafio",
    homepageLabel: "Trang chủ Leafio",
    loading: {
      contact: "Đang tải biểu mẫu liên hệ",
      faqs: "Đang tải câu hỏi thường gặp",
    },
    nav: {
      home: "Trang chủ",
      apps: "Ứng dụng",
      about: "Giới thiệu",
      discover: "Khám phá",
      blog: "Blog",
      contact: "Liên hệ",
      download: "Tải ứng dụng",
      appStoreLabel: "Tải Leafio từ App Store",
      openMenu: "Mở menu điều hướng",
      closeMenu: "Đóng menu điều hướng",
    },
    hero: {
      eyebrow: "Ứng dụng nhận diện cây bằng AI",
      title: "Nhận diện cây tức thì bằng AI",
      description:
        "Ứng dụng nhận diện cây Leafio giúp bạn nhận biết cây qua ảnh và nhanh chóng khám phá mẹo chăm sóc, thông tin về sức khỏe cây cũng như hướng dẫn trồng cây.",
      action: "Nhận diện cây của tôi",
      imageAlt: "Phân tích sức khỏe cây bằng trí tuệ nhân tạo",
    },
    about: {
      title: "Ứng dụng nhận diện cây là gì?",
      description:
        "Ứng dụng nhận diện cây sử dụng công nghệ nhận dạng hình ảnh để gợi ý tên cây và cung cấp thông tin hữu ích từ một bức ảnh. Leafio kết hợp khả năng nhận diện cây bằng AI với thông tin về sức khỏe cây và hướng dẫn chăm sóc thiết thực, giúp cả người mới bắt đầu lẫn người trồng cây giàu kinh nghiệm hiểu rõ hơn và chăm sóc cây khỏe mạnh.",
      leftImageAlt: "Cây đặt cạnh cửa sổ",
      centerTitle: "Nhận diện cây bằng AI ngay trong túi bạn",
      appAction: "Tải Leafio cho iPhone",
      appDescription:
        "Ứng dụng giáo dục dành cho iPhone và iPad chạy iOS 15.0 trở lên. Tải miễn phí; có các giao dịch mua trong ứng dụng không bắt buộc.",
      centerImageAlt: "Cây bonsai trên bàn",
      rightImageAlt: "Cây trồng trong chậu trắng",
    },
    features: {
      title: "Tính năng và lợi ích của ứng dụng nhận diện cây",
      description:
        "Dùng một ứng dụng để nhận diện cây, tìm hiểu các dấu hiệu bệnh có thể xảy ra và khám phá mẹo chăm sóc hữu ích giúp cây trong nhà lẫn ngoài trời luôn khỏe mạnh.",
      items: [
        {
          title: "Nhận diện cây",
          imageAlt: "Nhận diện cây qua ảnh",
        },
        {
          title: "Kiểm tra sức khỏe cây",
          imageAlt: "Kiểm tra tình trạng sức khỏe của cây",
        },
      ],
    },
    how: {
      title: "Cách ứng dụng nhận diện cây hoạt động",
      description:
        "Nhận diện cây lạ qua ảnh chỉ với ba bước đơn giản, sau đó tìm hiểu thêm về nhu cầu của cây.",
      stepsImageAlt: "Cây trồng trong chậu",
      steps: [
        {
          title: "Chụp ảnh cây thật rõ nét",
          text: "Chụp lá, hoa hoặc toàn bộ cây trong điều kiện ánh sáng tự nhiên tốt để AI nhận biết các đặc điểm quan trọng.",
        },
        {
          title: "Nhận kết quả nhận diện bằng AI",
          text: "Leafio phân tích hình ảnh và gợi ý tên cây, loài cây có khả năng phù hợp cùng những đặc điểm nhận biết.",
        },
        {
          title: "Xem thông tin chăm sóc và sức khỏe",
          text: "Tìm hiểu về cây, các vấn đề sức khỏe có thể gặp và hướng dẫn thiết thực về tưới nước, ánh sáng và chăm sóc hằng ngày.",
        },
      ],
      exploreTitle: "Khám phá thế giới thực vật phong phú",
      exploreDescription:
        "Tìm hiểu nhiều loài cây, khám phá đặc điểm riêng và cách giúp cây phát triển khỏe mạnh.",
      plants: [
        {
          name: "Trầu bà lá xẻ",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Cây trồng trong nhà",
          temp: "18–30°C",
          imageAlt: "Cây trầu bà lá xẻ trồng trong nhà",
        },
        {
          name: "Xương rồng trụ",
          image: "/home-images/Columnar-Cactus.png",
          type: "Cây vùng sa mạc",
          temp: "18–32°C",
          imageAlt: "Cây xương rồng trụ",
        },
        {
          name: "Nha đam",
          image: "/home-images/Aloe-Vera.png",
          type: "Cây mọng nước",
          temp: "15–30°C",
          imageAlt: "Cây nha đam",
        },
      ],
    },
    reviews: {
      title: "Được người yêu cây tin dùng",
      description: "Khám phá trải nghiệm của người dùng với Leafio.",
      texts: [
        "Leafio giúp việc nhận diện cây trở nên vô cùng dễ dàng. Tôi thích cách ứng dụng nhanh chóng cung cấp thông tin chi tiết và mẹo chăm sóc phù hợp.",
        "Tính năng nhận biết bệnh cây và hướng dẫn tưới nước rất hữu ích. Ứng dụng đơn giản, thiết kế đẹp và rất đáng để dùng thử!",
      ],
      imageAlts: [
        "Ảnh của Olivia Bennett",
        "Ảnh của James Anderson",
      ],
    },
    contact: {
      title: "Liên hệ với chúng tôi",
      description:
        "Chúng tôi xử lý thông tin của bạn để liên hệ và trao đổi về dự án.",
      infoTitles: ["Email", "Điện thoại", "Địa chỉ"],
      reachUs: "Liên hệ với chúng tôi",
      mapTitle: "Vị trí của chúng tôi trên bản đồ",
      firstName: "Tên",
      lastName: "Họ",
      email: "Địa chỉ email",
      phone: "Số điện thoại",
      subject: "Chủ đề",
      message: "Tin nhắn",
      securityCheck: "Xác minh bảo mật",
      newCode: "Mã mới",
      captchaLabel: "Mã CAPTCHA",
      captchaAlt: "Xác minh bảo mật bằng hình ảnh",
      captchaPrompt: "Nhập các ký tự hiển thị",
      captchaPlaceholder: "Nhập các ký tự hiển thị",
      captchaLoading: "Đang tải…",
      captchaUnavailable: "Không khả dụng",
      submit: "Gửi tin nhắn",
      submitting: "Đang gửi…",
      sentTitle: "Đã gửi tin nhắn thành công!",
      sentMessage: (name) =>
        `Cảm ơn ${name}! Tin nhắn của bạn đã được gửi đến nhóm Leafio.`,
      sendAnother: "Gửi tin nhắn khác",
      errors: {
        captchaLoad: "Không thể tải phần xác minh bảo mật.",
        requestFailed: "Không thể hoàn tất yêu cầu. Vui lòng thử lại.",
        notConfigured: "Biểu mẫu liên hệ tạm thời không khả dụng.",
        submitAgain: "Vui lòng gửi lại biểu mẫu.",
        checkFields: "Vui lòng kiểm tra các trường và thử lại.",
        captchaExpired: "Mã xác minh đã hết hạn. Vui lòng thử lại.",
        captchaIncorrect: "Mã bảo mật không đúng hoặc đã hết hạn. Vui lòng thử lại.",
        sendFailed:
          "Hiện không thể gửi tin nhắn. Vui lòng thử lại sau.",
        sendTryAgain: "Không thể gửi tin nhắn. Vui lòng thử lại.",
      },
    },
    faq: {
      title: "Câu hỏi thường gặp về nhận diện cây",
      description:
        "Tìm câu trả lời về nhận diện cây bằng AI, chất lượng ảnh, sức khỏe cây và hướng dẫn chăm sóc.",
      imageAlt: "Cây lan ý trồng trong chậu",
      items: [
        {
          question: "Ứng dụng nhận diện cây là gì?",
          answer:
            "Ứng dụng nhận diện cây phân tích ảnh và gợi ý tên hoặc loài cây có khả năng phù hợp. Leafio còn cung cấp thông tin hữu ích, dấu hiệu về sức khỏe cây và hướng dẫn chăm sóc.",
        },
        {
          question: "Ứng dụng nhận diện cây bằng AI hoạt động như thế nào?",
          answer:
            "AI so sánh các chi tiết trong ảnh như hình dáng, màu sắc và kết cấu của lá cùng kiểu phát triển với dữ liệu về thực vật để đề xuất kết quả phù hợp.",
        },
        {
          question: "Leafio có thể nhận diện cây qua ảnh không?",
          answer:
            "Có. Hãy chụp hoặc tải lên ảnh rõ nét của lá, hoa hoặc toàn bộ cây. Leafio phân tích ảnh và đề xuất kết quả nhận diện kèm thông tin liên quan.",
        },
        {
          question: "Công cụ kiểm tra sức khỏe cây có phát hiện dấu hiệu bệnh không?",
          answer:
            "Từ ảnh rõ nét, Leafio có thể chỉ ra dấu hiệu có thể có của các vấn đề phổ biến và đưa ra hướng dẫn chung. Hãy xác minh kết quả trước khi dùng thuốc trừ sâu hoặc phương pháp xử lý khác.",
        },
        {
          question: "Nhận diện cây qua ảnh chính xác đến mức nào?",
          answer:
            "Kết quả phụ thuộc vào chất lượng, góc chụp, ánh sáng và đặc điểm của cây. Hãy dùng ảnh rõ nét, đủ sáng và so sánh các đặc điểm được gợi ý với cây thực tế.",
        },
        {
          question: "Leafio có cung cấp mẹo chăm sóc cây không?",
          answer:
            "Có. Sau khi nhận diện cây, bạn có thể xem hướng dẫn về tưới nước, ánh sáng, nhiệt độ và cách chăm sóc chung để hỗ trợ cây phát triển khỏe mạnh.",
        },
      ],
    },
    footer: {
      title: "Nhận diện cây và giúp cây phát triển khỏe mạnh",
      description:
        "Tải ứng dụng nhận diện cây bằng AI Leafio để nhận biết cây qua ảnh, tìm hiểu về sức khỏe cây và nhận mẹo chăm sóc thiết thực.",
      download: "Tải Leafio",
      home: "Trang chủ",
      privacy: "Chính sách quyền riêng tư",
      terms: "Điều khoản và điều kiện",
      contact: "Liên hệ",
      copyrightPrefix: "Được tạo với ",
      copyrightSuffix:
        " bởi Devsrank Pvt. Ltd. Bảo lưu mọi quyền.",
    },
    seo: {
      title: "Ứng dụng nhận diện cây bằng AI qua ảnh | Leafio",
      description:
        "Nhận diện cây qua ảnh, tìm dấu hiệu sức khỏe bất thường và nhận mẹo chăm sóc thiết thực với Leafio. Tải ứng dụng và bắt đầu trồng cây.",
      keywords: [
        "ứng dụng nhận diện cây",
        "nhận diện cây bằng AI",
        "nhận diện cây qua ảnh",
        "ứng dụng nhận biết cây",
        "nhận diện bệnh cây",
        "ứng dụng chăm sóc cây",
      ],
      imageAlt:
        "Ứng dụng nhận diện cây Leafio bằng AI — nhận biết, tìm hiểu và chăm sóc cây khỏe mạnh",
      appName: "Leafio: Ứng dụng nhận diện cây bằng AI",
      appDescription:
        "Leafio kết hợp nhận diện cây bằng AI với thông tin về sức khỏe thực vật và hướng dẫn chăm sóc thiết thực cho cả người mới lẫn người trồng cây giàu kinh nghiệm.",
      howToTitle: "Cách ứng dụng nhận diện cây hoạt động",
    },
    og: {
      title: "Nhận diện cây",
      tagline: "Không còn phải đoán tên cây.",
      promise: "Nhận diện • Tìm hiểu • Chăm sóc",
    },
  },
  it: {
    htmlLang: "it-IT",
    logoAlt: "Logo Leafio",
    homepageLabel: "Pagina iniziale di Leafio",
    loading: {
      contact: "Caricamento del modulo di contatto",
      faqs: "Caricamento delle domande frequenti",
    },
    nav: {
      home: "Home",
      apps: "App",
      about: "Chi siamo",
      discover: "Scopri",
      blog: "Blog",
      contact: "Contatti",
      download: "Scarica l’app",
      appStoreLabel: "Scarica Leafio dall’App Store",
      openMenu: "Apri il menu di navigazione",
      closeMenu: "Chiudi il menu di navigazione",
    },
    hero: {
      eyebrow: "Identificatore di piante con IA",
      title: "Identifica subito le piante con l’IA",
      description:
        "L’identificatore di piante Leafio ti aiuta a riconoscere una pianta da una foto e a scoprire in pochi secondi consigli utili per la cura, informazioni sulla salute e indicazioni per la coltivazione.",
      action: "Identifica la mia pianta",
      imageAlt: "Analisi della salute delle piante con intelligenza artificiale",
    },
    about: {
      title: "Che cos’è un’app per identificare le piante?",
      description:
        "Un’app per identificare le piante usa il riconoscimento delle immagini per suggerire il nome di una pianta e fornire informazioni utili a partire da una foto. Leafio combina l’identificazione delle piante con IA, informazioni sulla loro salute e consigli pratici per aiutare principianti ed esperti a conoscere meglio le proprie piante e mantenerle in salute.",
      leftImageAlt: "Pianta vicino a una finestra",
      centerTitle: "L’identificazione delle piante con IA sempre con te",
      appAction: "Scarica Leafio per iPhone",
      appDescription:
        "App educativa per iPhone e iPad con iOS 15.0 o versioni successive. Download gratuito; acquisti in-app facoltativi.",
      centerImageAlt: "Bonsai su un tavolo",
      rightImageAlt: "Pianta in un vaso bianco",
    },
    features: {
      title: "Funzionalità e vantaggi dell’identificatore di piante",
      description:
        "Usa un’unica app per riconoscere le piante, individuare possibili segni di malattia e trovare consigli utili per mantenere in salute le piante in casa e all’aperto.",
      items: [
        {
          title: "Identifica le piante",
          imageAlt: "Identifica le piante da una foto",
        },
        {
          title: "Controlla la salute delle piante",
          imageAlt: "Controlla la salute di una pianta",
        },
      ],
    },
    how: {
      title: "Come funziona l’identificatore di piante",
      description:
        "Identifica una pianta sconosciuta da una foto in tre semplici passaggi e scopri di più sulle sue esigenze.",
      stepsImageAlt: "Pianta in un vaso",
      steps: [
        {
          title: "Scatta una foto nitida della pianta",
          text: "Fotografa le foglie, il fiore o la pianta intera con una buona luce naturale, così l’IA potrà riconoscere i dettagli importanti.",
        },
        {
          title: "Ottieni un’identificazione con l’IA",
          text: "Leafio analizza l’immagine e suggerisce un possibile nome, una specie e le caratteristiche distintive della pianta.",
        },
        {
          title: "Consulta consigli su cura e salute",
          text: "Scopri informazioni sulla pianta, possibili problemi di salute e consigli pratici su annaffiatura, luce e cura quotidiana.",
        },
      ],
      exploreTitle: "Esplora il meraviglioso mondo delle piante",
      exploreDescription:
        "Scopri specie diverse, le loro caratteristiche uniche e come aiutarle a crescere rigogliose.",
      plants: [
        {
          name: "Monstera deliciosa",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "Pianta da interno",
          temp: "18–30 °C",
          imageAlt: "Monstera deliciosa da interno",
        },
        {
          name: "Cactus colonnare",
          image: "/home-images/Columnar-Cactus.png",
          type: "Pianta del deserto",
          temp: "18–32 °C",
          imageAlt: "Cactus colonnare",
        },
        {
          name: "Aloe vera",
          image: "/home-images/Aloe-Vera.png",
          type: "Pianta succulenta",
          temp: "15–30 °C",
          imageAlt: "Pianta di aloe vera",
        },
      ],
    },
    reviews: {
      title: "Amata dagli appassionati di piante",
      description: "Scopri cosa pensano gli utenti della loro esperienza con Leafio.",
      texts: [
        "Con Leafio identificare le piante è davvero facile. Mi piace quanto velocemente l’app fornisca informazioni dettagliate e consigli personalizzati per la cura.",
        "Il rilevamento delle malattie e i consigli per l’annaffiatura sono molto utili. L’app è semplice, ben progettata e la consiglio vivamente!",
      ],
      imageAlts: [
        "Foto di Olivia Bennett",
        "Foto di James Anderson",
      ],
    },
    contact: {
      title: "Contattaci",
      description:
        "Utilizziamo le tue informazioni per contattarti e parlare del tuo progetto.",
      infoTitles: ["E-mail", "Telefono", "Indirizzo"],
      reachUs: "Mettiti in contatto",
      mapTitle: "La nostra posizione sulla mappa",
      firstName: "Nome",
      lastName: "Cognome",
      email: "Indirizzo e-mail",
      phone: "Numero di telefono",
      subject: "Oggetto",
      message: "Messaggio",
      securityCheck: "Verifica di sicurezza",
      newCode: "Nuovo codice",
      captchaLabel: "Codice CAPTCHA",
      captchaAlt: "Verifica visiva di sicurezza",
      captchaPrompt: "Inserisci i caratteri visualizzati",
      captchaPlaceholder: "Inserisci i caratteri visualizzati",
      captchaLoading: "Caricamento…",
      captchaUnavailable: "Non disponibile",
      submit: "Invia il messaggio",
      submitting: "Invio in corso…",
      sentTitle: "Messaggio inviato correttamente!",
      sentMessage: (name) =>
        `Grazie, ${name}! Il tuo messaggio è stato inviato al team Leafio.`,
      sendAnother: "Invia un altro messaggio",
      errors: {
        captchaLoad: "Impossibile caricare la verifica di sicurezza.",
        requestFailed: "Impossibile completare la richiesta. Riprova.",
        notConfigured: "Il modulo di contatto è temporaneamente non disponibile.",
        submitAgain: "Invia nuovamente il modulo.",
        checkFields: "Controlla i campi del modulo e riprova.",
        captchaExpired: "La verifica di sicurezza è scaduta. Riprova.",
        captchaIncorrect:
          "Il codice di sicurezza non è corretto o è scaduto. Riprova.",
        sendFailed:
          "Al momento non è stato possibile inviare il messaggio. Riprova più tardi.",
        sendTryAgain: "Impossibile inviare il messaggio. Riprova.",
      },
    },
    faq: {
      title: "Domande frequenti sull’identificazione delle piante",
      description:
        "Trova risposte sull’identificazione delle piante con IA, la qualità delle foto, la salute delle piante e la loro cura.",
      imageAlt: "Giglio della pace in un vaso",
      items: [
        {
          question: "Che cos’è un’app per identificare le piante?",
          answer:
            "Un identificatore di piante analizza una foto e suggerisce un possibile nome o una specie. Leafio offre anche informazioni utili, indicazioni sulla salute della pianta e consigli per la cura.",
        },
        {
          question: "Come funziona un identificatore di piante con IA?",
          answer:
            "L’IA confronta i dettagli visibili nella foto, come forma, colore e consistenza delle foglie e modalità di crescita, con le informazioni sulle piante per suggerire una possibile corrispondenza.",
        },
        {
          question: "Leafio può identificare una pianta da una foto?",
          answer:
            "Sì. Scatta o carica una foto nitida delle foglie, del fiore o dell’intera pianta. Leafio analizza l’immagine e suggerisce un’identificazione con informazioni pertinenti.",
        },
        {
          question: "Il controllo della salute può rilevare segni di malattia?",
          answer:
            "Da una foto nitida, Leafio può segnalare possibili sintomi di problemi comuni e offrire indicazioni generali. Verifica i risultati prima di usare pesticidi o altri trattamenti.",
        },
        {
          question: "Quanto è precisa l’identificazione delle piante da foto?",
          answer:
            "I risultati dipendono dalla qualità, dall’angolazione e dalla luce della foto, oltre che dalle caratteristiche della pianta. Usa un’immagine nitida e ben illuminata e confronta i dettagli suggeriti con la pianta.",
        },
        {
          question: "Leafio offre consigli per la cura delle piante?",
          answer:
            "Sì. Dopo aver identificato una pianta, puoi consultare indicazioni su annaffiatura, luce, temperatura e cura generale per favorirne una crescita sana.",
        },
      ],
    },
    footer: {
      title: "Identifica la tua pianta e aiutala a crescere",
      description:
        "Scarica l’identificatore di piante con IA di Leafio per riconoscere le piante da una foto, scoprire informazioni sulla loro salute e ricevere consigli pratici per la cura.",
      download: "Scarica Leafio",
      home: "Home",
      privacy: "Informativa sulla privacy",
      terms: "Termini e condizioni",
      contact: "Contattaci",
      copyrightPrefix: "Realizzato con ",
      copyrightSuffix:
        " da Devsrank Pvt. Ltd. Tutti i diritti riservati.",
    },
    seo: {
      title: "Identificatore di piante con IA: riconosci le piante da foto | Leafio",
      description:
        "Identifica le piante da una foto, individua possibili problemi di salute e ricevi consigli pratici per la cura con Leafio. Scarica l’app e inizia a coltivare.",
      keywords: [
        "identificatore di piante",
        "identificatore di piante con IA",
        "identificare piante da una foto",
        "app per identificare piante",
        "rilevare malattie delle piante",
        "app per la cura delle piante",
      ],
      imageAlt:
        "Identificatore di piante Leafio con IA: identifica, conosci e fai crescere piante più sane",
      appName: "Leafio: identificatore di piante con IA",
      appDescription:
        "Leafio combina l’identificazione delle piante con IA, informazioni sulla loro salute e consigli pratici per principianti ed esperti.",
      howToTitle: "Come funziona l’identificatore di piante",
    },
    og: {
      title: "Identifica le piante",
      tagline: "Non indovinare più il nome delle piante.",
      promise: "Identifica • Scopri • Coltiva",
    },
  },
  sa: {
    htmlLang: "ar-SA",
    logoAlt: "شعار Leafio",
    homepageLabel: "الصفحة الرئيسية لتطبيق Leafio",
    loading: {
      contact: "جارٍ تحميل نموذج التواصل",
      faqs: "جارٍ تحميل الأسئلة الشائعة",
    },
    nav: {
      home: "الرئيسية",
      apps: "التطبيقات",
      about: "عن التطبيق",
      discover: "اكتشف",
      blog: "المدونة",
      contact: "تواصل معنا",
      download: "تحميل التطبيق",
      appStoreLabel: "تحميل Leafio من App Store",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
    },
    hero: {
      eyebrow: "التعرّف على النباتات بالذكاء الاصطناعي",
      title: "التعرّف الفوري على النباتات باستخدام الذكاء الاصطناعي",
      description:
        "يساعدك تطبيق Leafio للتعرّف على النباتات من خلال الصور، واكتشاف نصائح العناية ومعلومات صحة النبات وإرشادات الزراعة خلال ثوانٍ.",
      action: "تعرّف على نباتي",
      imageAlt: "تحليل صحة النباتات بالذكاء الاصطناعي",
    },
    about: {
      title: "ما تطبيق التعرّف على النباتات؟",
      description:
        "يستخدم تطبيق التعرّف على النباتات تقنية تحليل الصور لاقتراح اسم النبات ومعلومات مفيدة استنادًا إلى صورة. يجمع Leafio بين التعرّف على النباتات بالذكاء الاصطناعي ومعلومات صحتها وإرشادات العناية العملية، لمساعدة المبتدئين وهواة الزراعة ذوي الخبرة على فهم نباتاتهم والحفاظ على صحتها.",
      leftImageAlt: "نبات بجوار نافذة",
      centerTitle: "التعرّف على النباتات بالذكاء الاصطناعي في متناول يدك",
      appAction: "حمّل Leafio على iPhone",
      appDescription:
        "تطبيق تعليمي لأجهزة iPhone وiPad التي تعمل بنظام iOS 15.0 أو أحدث. التنزيل مجاني، مع إمكانية إجراء عمليات شراء اختيارية داخل التطبيق.",
      centerImageAlt: "بونساي على طاولة",
      rightImageAlt: "نبات في أصيص أبيض",
    },
    features: {
      title: "مزايا وفوائد تطبيق التعرّف على النباتات",
      description:
        "استخدم تطبيقًا واحدًا للتعرّف على النباتات واكتشاف العلامات المحتملة للأمراض والعثور على نصائح مفيدة للحفاظ على صحة نباتاتك داخل المنزل وخارجه.",
      items: [
        {
          title: "تعرّف على النباتات",
          imageAlt: "التعرّف على النباتات من خلال صورة",
        },
        {
          title: "تحقّق من صحة النبات",
          imageAlt: "التحقّق من صحة النبات",
        },
      ],
    },
    how: {
      title: "كيف يعمل تطبيق التعرّف على النباتات",
      description:
        "تعرّف على نبات غير معروف من خلال صورة في ثلاث خطوات بسيطة، ثم اكتشف المزيد عن احتياجاته.",
      stepsImageAlt: "نبات في أصيص",
      steps: [
        {
          title: "التقط صورة واضحة للنبات",
          text: "صوّر الأوراق أو الزهرة أو النبات كاملًا في ضوء طبيعي جيد، كي يتمكن الذكاء الاصطناعي من تمييز التفاصيل المهمة.",
        },
        {
          title: "احصل على نتيجة التعرّف بالذكاء الاصطناعي",
          text: "يحلل Leafio الصورة ويقترح اسم النبات ونوعه المحتمل والسمات التي تميّزه.",
        },
        {
          title: "اطّلع على نصائح العناية والصحة",
          text: "اكتشف معلومات عن النبات والمشكلات الصحية المحتملة وإرشادات عملية للري والإضاءة والعناية اليومية.",
        },
      ],
      exploreTitle: "اكتشف عالم النباتات الساحر",
      exploreDescription:
        "تعرّف على أنواع متنوعة من النباتات وخصائصها الفريدة، واكتشف طرق مساعدتها على النمو بصحة جيدة.",
      plants: [
        {
          name: "مونستيرا",
          image: "/home-images/Monstera-Deliciosa.png",
          type: "نبات داخلي",
          temp: "18–30°م",
          imageAlt: "نبات مونستيرا منزلي",
        },
        {
          name: "صبار عمودي",
          image: "/home-images/Columnar-Cactus.png",
          type: "نبات صحراوي",
          temp: "18–32°م",
          imageAlt: "صبار عمودي",
        },
        {
          name: "ألوفيرا",
          image: "/home-images/Aloe-Vera.png",
          type: "نبات عصاري",
          temp: "15–30°م",
          imageAlt: "نبتة ألوفيرا",
        },
      ],
    },
    reviews: {
      title: "محبوب لدى عشاق النباتات",
      description: "اكتشف آراء مستخدمينا عن تجربتهم مع Leafio.",
      texts: [
        "يجعل Leafio التعرّف على النباتات سهلًا للغاية. يعجبني أنه يقدم بسرعة معلومات مفصلة ونصائح عناية مناسبة لكل نبات.",
        "ميزة اكتشاف أمراض النباتات وإرشادات الري مفيدة جدًا. التطبيق سهل الاستخدام وتصميمه جميل، وأنصح به بشدة!",
      ],
      imageAlts: [
        "صورة أوليفيا بينيت",
        "صورة جيمس أندرسون",
      ],
    },
    contact: {
      title: "تواصل معنا",
      description:
        "نعالج معلوماتك للتواصل معك ومناقشة مشروعك.",
      infoTitles: ["البريد الإلكتروني", "الهاتف", "العنوان"],
      reachUs: "طرق التواصل معنا",
      mapTitle: "موقعنا على الخريطة",
      firstName: "الاسم الأول",
      lastName: "اسم العائلة",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      subject: "الموضوع",
      message: "الرسالة",
      securityCheck: "التحقق الأمني",
      newCode: "رمز جديد",
      captchaLabel: "رمز التحقق",
      captchaAlt: "اختبار أمان مرئي",
      captchaPrompt: "أدخل الأحرف الظاهرة",
      captchaPlaceholder: "أدخل الأحرف الظاهرة",
      captchaLoading: "جارٍ التحميل…",
      captchaUnavailable: "غير متاح",
      submit: "إرسال الرسالة",
      submitting: "جارٍ الإرسال…",
      sentTitle: "تم إرسال الرسالة بنجاح!",
      sentMessage: (name) =>
        `شكرًا لك يا ${name}! تم إرسال رسالتك إلى فريق Leafio.`,
      sendAnother: "إرسال رسالة أخرى",
      errors: {
        captchaLoad: "تعذّر تحميل التحقق الأمني.",
        requestFailed: "تعذّر إكمال الطلب. يُرجى المحاولة مرة أخرى.",
        notConfigured: "نموذج التواصل غير متاح مؤقتًا.",
        submitAgain: "يُرجى إرسال النموذج مرة أخرى.",
        checkFields: "يُرجى مراجعة حقول النموذج والمحاولة مرة أخرى.",
        captchaExpired: "انتهت صلاحية التحقق الأمني. يُرجى المحاولة مرة أخرى.",
        captchaIncorrect:
          "رمز التحقق غير صحيح أو انتهت صلاحيته. يُرجى المحاولة مرة أخرى.",
        sendFailed:
          "تعذّر إرسال رسالتك الآن. يُرجى المحاولة لاحقًا.",
        sendTryAgain: "تعذّر إرسال رسالتك. يُرجى المحاولة مرة أخرى.",
      },
    },
    faq: {
      title: "الأسئلة الشائعة حول التعرّف على النباتات",
      description:
        "اعثر على إجابات حول التعرّف على النباتات بالذكاء الاصطناعي وجودة الصور وصحة النباتات وإرشادات العناية بها.",
      imageAlt: "زنبق السلام في أصيص",
      items: [
        {
          question: "ما تطبيق التعرّف على النباتات؟",
          answer:
            "يحلل تطبيق التعرّف على النباتات صورة ويقترح اسم النبات أو نوعه المحتمل. كما يقدم Leafio معلومات مفيدة عن النبات ومؤشرات صحته ونصائح العناية به.",
        },
        {
          question: "كيف يعمل تطبيق التعرّف على النباتات بالذكاء الاصطناعي؟",
          answer:
            "يقارن الذكاء الاصطناعي التفاصيل الظاهرة في الصورة، مثل شكل الأوراق ولونها وملمسها ونمط نمو النبات، بمعلومات النباتات لاقتراح نتيجة محتملة.",
        },
        {
          question: "هل يستطيع Leafio التعرّف على نبات من خلال صورة؟",
          answer:
            "نعم. التقط صورة واضحة للأوراق أو الزهرة أو النبات كاملًا، أو حمّل صورة مناسبة. يحلل Leafio الصورة ويقترح اسم النبات مع معلومات مفيدة عنه.",
        },
        {
          question: "هل يستطيع فحص صحة النبات اكتشاف علامات المرض؟",
          answer:
            "يمكن لـLeafio إبراز علامات محتملة لمشكلات شائعة في النباتات من خلال صورة واضحة وتقديم إرشادات عامة. تحقّق من النتائج قبل استخدام المبيدات أو أي علاج آخر.",
        },
        {
          question: "ما مدى دقة التعرّف على النباتات من الصور؟",
          answer:
            "تعتمد النتائج على جودة الصورة وزاويتها وإضاءتها ومدى وضوح خصائص النبات. استخدم صورة واضحة وجيدة الإضاءة، ثم قارن السمات المقترحة بالنبات.",
        },
        {
          question: "هل يقدم Leafio نصائح للعناية بالنباتات؟",
          answer:
            "نعم. بعد التعرّف على النبات، يمكنك الاطلاع على إرشادات الري والإضاءة ودرجة الحرارة والعناية العامة لمساعدته على النمو بصحة جيدة.",
        },
      ],
    },
    footer: {
      title: "تعرّف على نباتك وساعده على النمو",
      description:
        "حمّل تطبيق Leafio للتعرّف على النباتات بالذكاء الاصطناعي، واكتشف النباتات من الصور ومعلومات صحتها ونصائح العناية العملية.",
      download: "حمّل Leafio",
      home: "الرئيسية",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والأحكام",
      contact: "تواصل معنا",
      copyrightPrefix: "صُنع بكل ",
      copyrightSuffix: " بواسطة Devsrank Pvt. Ltd. جميع الحقوق محفوظة.",
    },
    seo: {
      title: "تطبيق للتعرّف على النباتات بالذكاء الاصطناعي من الصور | Leafio",
      description:
        "تعرّف على النباتات من الصور واكتشف المشكلات الصحية المحتملة واحصل على نصائح عملية للعناية بها مع Leafio. حمّل التطبيق وابدأ الزراعة.",
      keywords: [
        "تطبيق التعرّف على النباتات",
        "التعرّف على النباتات بالذكاء الاصطناعي",
        "التعرّف على النباتات من الصور",
        "تطبيق تحديد النباتات",
        "اكتشاف أمراض النباتات",
        "تطبيق العناية بالنباتات",
      ],
      imageAlt:
        "تطبيق Leafio للتعرّف على النباتات بالذكاء الاصطناعي — تعرّف على النباتات وافهمها وساعدها على النمو بصحة جيدة",
      appName: "Leafio: تطبيق التعرّف على النباتات بالذكاء الاصطناعي",
      appDescription:
        "يجمع Leafio بين التعرّف على النباتات بالذكاء الاصطناعي ومعلومات صحتها ونصائح العناية العملية للمبتدئين وهواة الزراعة ذوي الخبرة.",
      howToTitle: "كيف يعمل تطبيق التعرّف على النباتات",
    },
    og: {
      title: "التعرّف على النباتات",
      tagline: "لا تخمّن اسم النبات بعد الآن.",
      promise: "تعرّف • افهم • ازرع",
    },
  },
};

export function normalizeHomeLocale(locale) {
  return supportedHomeLocales.includes(locale) ? locale : "us";
}

export function getHomeLocaleFromPath(pathname) {
  const firstSegment = pathname?.split("/")[1];
  return normalizeHomeLocale(firstSegment);
}

export function getHomePath(locale) {
  const normalizedLocale = normalizeHomeLocale(locale);
  return normalizedLocale === "us" ? "/" : `/${normalizedLocale}`;
}

export function getHomeContent(locale = "us") {
  const normalizedLocale = normalizeHomeLocale(locale);
  const content = translations[normalizedLocale];
  const reviews = plantIdentifierReviews.map((review, index) => ({
    ...review,
    ...(content.reviews.texts
      ? { text: content.reviews.texts[index] }
      : {}),
    imageAlt: content.reviews.imageAlts[index],
  }));

  return {
    ...content,
    steps: content.how.steps
      ? content.how.steps.map((step, index) => ({
          ...plantIdentifierSteps[index],
          ...step,
        }))
      : plantIdentifierSteps,
    faqs: content.faq.items ?? plantIdentifierFaqs,
    reviews: {
      ...content.reviews,
      items: reviews,
    },
  };
}
