import {LangCode} from './types';

export type LegalTab = 'terms' | 'privacy';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalContent {
  modalTitle: string;
  termsTab: string;
  privacyTab: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  footerTermsLink: string;
  footerPrivacyLink: string;
  plusLegalPrefix: string;
  plusLegalAnd: string;
  termsIntro: string;
  termsSections: LegalSection[];
  privacyIntro: string;
  privacySections: LegalSection[];
}

export const LEGAL_CONTENT: Record<LangCode, LegalContent> = {
  sv: {
    modalTitle: 'Villkor & Integritet',
    termsTab: 'Användarvillkor',
    privacyTab: 'Integritetspolicy',
    lastUpdatedLabel: 'Senast uppdaterad',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Användarvillkor',
    footerPrivacyLink: 'Integritetspolicy',
    plusLegalPrefix: 'Genom köp godkänner du våra',
    plusLegalAnd: 'och',
    termsIntro:
      'Dessa användarvillkor gäller när du använder webbappen Crazy Camper: Campingköket (koket.crazycamper.org). Genom att använda appen accepterar du villkoren nedan.',
    termsSections: [
      {
        heading: '1. Om tjänsten',
        body: 'Crazy Camper: Campingköket är en digital receptsamling och måltidsplanerare (PWA) för husbil, plåtis, husvagn, tält och friluftsliv. Grundversionen ger fri tillgång till 8 utvalda campingrecept, alla 10 bonustips, portionsomräknare och inköpslista utan kostnad.',
      },
      {
        heading: '2. Campingköket Plus (engångsköp)',
        body: 'Du kan välja att låsa upp alla 44 campingrecept, utskriftsvänlig PDF-receptbok och egna familjerecept via ett engångsköp (49 kr – inget abonnemang). Betalning sker via Stripe. Eftersom det digitala innehållet levereras och låses upp omedelbart efter genomförd betalning upphör lagstadgad ångerrätt när leveransen påbörjats. Upplåsningen sparas lokalt i din webbläsare – spara gärna ditt kvitto från Stripe om du byter enhet eller rensar webbläsardata.',
      },
      {
        heading: '3. Upphovsrätt & personligt bruk',
        body: 'Alla recept, texter, bonustips, utformning och den utskriftsvänliga PDF-receptboken tillhör Crazy Camper eller respektive rättighetsinnehavare och är avsedda enbart för personligt, icke-kommersiellt bruk. Du får spara och skriva ut receptboken för eget bruk på resan, men innehållet får inte kopieras, säljas vidare eller publiceras kommersiellt utan tillstånd.',
      },
      {
        heading: '4. Livsmedels-, allergi- & brandsäkerhet',
        body: 'Recept, tillagningstider och campingtips tillhandahålls som inspiration. Du ansvarar själv för att kontrollera ingredienser mot allergier och överkänslighet, hantera och förvara livsmedel säkert vid camping samt använda öppen eld, grill, gasolspis, stormkök och Omnia-ugn på ett säkert sätt med god ventilation och med hänsyn till lokala eldningsförbud.',
      },
      {
        heading: '5. Tillgänglighet & ansvarsbegränsning',
        body: 'Appen tillhandahålls i befintligt skick. Vi strävar efter hög tillgänglighet och smidig offline-användning, men kan inte garantera avbrottsfri drift och ansvarar inte för förlust av lokalt sparad webbläsardata eller innehåll på externa webbplatser som appen länkar till.',
      },
      {
        heading: '6. Ändringar & kontakt',
        body: 'Vi kan uppdatera dessa användarvillkor vid behov. Den senaste versionen finns alltid tillgänglig direkt i appen. Har du frågor om tjänsten, köp eller villkor når du Crazy Camper via crazycamper.org.',
      },
    ],
    privacyIntro:
      'Din integritet är viktig för oss. Crazy Camper: Campingköket är byggt för att fungera utan konton, utan spårningscookies och med minimal databehandling.',
    privacySections: [
      {
        heading: '1. Inga konton, inga spårningscookies & inga annonser',
        body: 'Du behöver aldrig skapa ett konto eller logga in för att använda appen. Vi använder inga tredjeparts spårningscookies, inga annonsnätverk och samlar inte in någon central databas över dina recept, favoriter eller inköpslistor.',
      },
      {
        heading: '2. Lokal lagring på din egen enhet',
        body: 'Dina favoritrecept, din inköpslista, valda portioner, språkval, egna familjerecept samt status för Campingköket Plus sparas enbart lokalt i din egen webbläsare (localStorage) och i appens lokala offline-cache (Service Worker) för att appen ska fungera även utan mobiltäckning. Denna information lämnar inte din enhet.',
      },
      {
        heading: '3. Betalningar via Stripe',
        body: 'Om du köper Campingköket Plus hanteras betalningen av vår externa betalleverantör Stripe (Stripe Payments Europe, Ltd.). Crazy Camper ser eller lagrar aldrig dina kortuppgifter. Stripe behandlar betalningsuppgifter och din e-postadress för att genomföra betalningen, skicka kvitto och leverera eventuell bonuskod (t.ex. för Campsite Swe Pro) i enlighet med Stripes integritetspolicy.',
      },
      {
        heading: '4. Externa webbresurser & länkar',
        body: 'För att visa typsnitt och vissa receptbilder hämtar webbläsaren filer från externa tjänster (t.ex. Google Fonts och externa bildservrar, där receptbilder laddas med no-referrer). Vid laddning av webbresurser överförs din IP-adress tekniskt för att skicka filerna till din webbläsare. Appen innehåller även länkar till övriga appar från Crazy Camper (crazycamper.org).',
      },
      {
        heading: '5. Dina rättigheter enligt GDPR & radering av data',
        body: 'Eftersom din appdata lagras lokalt på din egen enhet har du full kontroll över den. Du kan när som helst rensa inköpslistan eller ta bort egna recept i appen, eller radera all lagrad webbplatsdata via inställningarna i din webbläsare. För frågor om GDPR, dina rättigheter eller köpkvitton via Stripe är du välkommen att kontakta Crazy Camper via crazycamper.org.',
      },
    ],
  },

  en: {
    modalTitle: 'Terms & Privacy',
    termsTab: 'Terms of Use',
    privacyTab: 'Privacy Policy',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Terms of Use',
    footerPrivacyLink: 'Privacy Policy',
    plusLegalPrefix: 'By purchasing, you agree to our',
    plusLegalAnd: 'and',
    termsIntro:
      'These Terms of Use apply when using the web app Crazy Camper: Camping Kitchen (koket.crazycamper.org). By using the app, you accept the terms below.',
    termsSections: [
      {
        heading: '1. About the Service',
        body: 'Crazy Camper: Camping Kitchen is a digital recipe collection and meal planner (PWA) for motorhomes, campervans, caravans, tents, and outdoor cooking. The free version includes 8 selected camping recipes, all 10 bonus tips, a portion scaler, and a shopping list at no cost.',
      },
      {
        heading: '2. Camping Kitchen Plus (One-Time Purchase)',
        body: 'You may optionally unlock all 44 camping recipes, the printable PDF recipe book, and custom family recipes via a one-time purchase (~4,99 € / 49 SEK – no subscription). Payments are processed by Stripe. Because digital content is delivered and unlocked immediately upon payment, the statutory 14-day right of withdrawal ends once delivery begins under EU consumer law. Unlock status is stored locally in your browser – please keep your Stripe receipt if you switch devices or clear browser data.',
      },
      {
        heading: '3. Copyright & Personal Use',
        body: 'All recipes, texts, bonus tips, design, and the printable PDF recipe book belong to Crazy Camper or their respective rights holders and are intended for personal, non-commercial use only. You may save and print the recipe book for your own trips, but content may not be copied, resold, or republished commercially without permission.',
      },
      {
        heading: '4. Food Safety, Allergies & Fire Safety',
        body: 'Recipes, cooking times, and camping tips are provided for inspiration. You are solely responsible for checking ingredients for allergies or intolerances, storing and handling food safely while camping, and operating open fires, grills, gas stoves, camp stoves, and Omnia ovens safely with proper ventilation and in compliance with local fire regulations.',
      },
      {
        heading: '5. Availability & Limitation of Liability',
        body: 'The app is provided “as is”. While we aim for high reliability and smooth offline support, we cannot guarantee uninterrupted service and are not liable for loss of locally stored browser data or content on external websites linked from the app.',
      },
      {
        heading: '6. Changes & Contact',
        body: 'We may update these Terms of Use when needed. The latest version is always available directly inside the app. For questions about the service, purchases, or terms, contact Crazy Camper via crazycamper.org.',
      },
    ],
    privacyIntro:
      'Your privacy matters to us. Crazy Camper: Camping Kitchen is designed to work without user accounts, without tracking cookies, and with minimal data processing.',
    privacySections: [
      {
        heading: '1. No Accounts, No Tracking Cookies & No Ads',
        body: 'You never need to create an account or sign in to use the app. We do not use third-party tracking cookies, advertising networks, or any central database tracking your recipes, favorites, or shopping lists.',
      },
      {
        heading: '2. Local Storage on Your Own Device',
        body: 'Your favorite recipes, shopping list, serving size preference, selected language, custom family recipes, and Plus unlock status are stored strictly locally in your browser (localStorage) and in the app’s offline cache (Service Worker) so the app works without mobile coverage. This data never leaves your device.',
      },
      {
        heading: '3. Payments via Stripe',
        body: 'If you purchase Camping Kitchen Plus, payment is handled entirely by our payment processor Stripe (Stripe Payments Europe, Ltd.). Crazy Camper never sees or stores your card details. Stripe processes payment details and your email address to complete the transaction, send your receipt, and deliver any bonus code (e.g., for Campsite Swe Pro) in accordance with Stripe’s privacy policy.',
      },
      {
        heading: '4. External Web Resources & Links',
        body: 'To display fonts and certain recipe photos, your browser fetches files from external servers (such as Google Fonts and image hosts, with recipe images loaded using no-referrer). As part of standard web requests, your IP address is technically transmitted to deliver those assets. The app also links to other Crazy Camper apps (crazycamper.org).',
      },
      {
        heading: '5. Your GDPR Rights & Deleting Data',
        body: 'Because your app data is stored locally on your own device, you remain in full control of it. You can clear your shopping list or delete custom recipes inside the app at any time, or wipe all stored site data via your browser settings. For GDPR inquiries or questions about Stripe receipts, contact Crazy Camper via crazycamper.org.',
      },
    ],
  },

  de: {
    modalTitle: 'Nutzungsbedingungen & Datenschutz',
    termsTab: 'Nutzungsbedingungen',
    privacyTab: 'Datenschutz',
    lastUpdatedLabel: 'Zuletzt aktualisiert',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Nutzungsbedingungen',
    footerPrivacyLink: 'Datenschutz',
    plusLegalPrefix: 'Mit dem Kauf akzeptierst du unsere',
    plusLegalAnd: 'und',
    termsIntro:
      'Diese Nutzungsbedingungen gelten für die Web-App Crazy Camper: Campingküche (koket.crazycamper.org). Mit der Nutzung der App stimmst du diesen Bedingungen zu.',
    termsSections: [
      {
        heading: '1. Über den Dienst',
        body: 'Crazy Camper: Campingküche ist eine digitale Rezeptsammlung und ein Mahlzeitenplaner (PWA) für Wohnmobil, Kastenwagen, Wohnwagen, Zelt und Outdoor-Küche. Die kostenlose Version umfasst 8 ausgewählte Campingrezepte, alle 10 Bonustipps, den Portionsrechner und die Einkaufsliste.',
      },
      {
        heading: '2. Campingküche Plus (Einmalkauf)',
        body: 'Optional kannst du alle 44 Campingrezepte, das druckfreundliche PDF-Rezeptbuch und eigene Familienrezepte per Einmalkauf (~4,99 € / 49 SEK – kein Abo) freischalten. Die Zahlung erfolgt über Stripe. Da digitale Inhalte unmittelbar nach Zahlung bereitgestellt und freigeschaltet werden, erlischt das gesetzliche Widerrufsrecht mit Beginn der Ausführung gemäß EU-Verbraucherrecht. Die Freischaltung wird lokal im Browser gespeichert – bewahre deinen Stripe-Beleg gut auf, falls du das Gerät wechselst oder Browserdaten löschst.',
      },
      {
        heading: '3. Urheberrecht & private Nutzung',
        body: 'Alle Rezepte, Texte, Bonustipps, das Design sowie das druckfreundliche PDF-Rezeptbuch gehören Crazy Camper bzw. den jeweiligen Rechteinhabern und sind ausschließlich für den privaten, nicht-kommerziellen Gebrauch bestimmt. Du darfst das Rezeptbuch für eigene Reisen speichern und ausdrucken, jedoch nicht ohne Erlaubnis kommerziell weiterverbreiten oder verkaufen.',
      },
      {
        heading: '4. Lebensmittel-, Allergie- & Brandsicherheit',
        body: 'Rezepte, Garzeiten und Tipps dienen zur Inspiration. Du bist selbst verantwortlich für die Prüfung von Zutaten auf Allergien und Unverträglichkeiten, die sichere Lagerung von Lebensmitteln beim Camping sowie den sicheren Umgang mit offenem Feuer, Grill, Gaskocher, Campingkocher und Omnia-Ofen inklusive Belüftung und Beachtung lokaler Feuerverbote.',
      },
      {
        heading: '5. Verfügbarkeit & Haftungsausschluss',
        body: 'Die App wird im vorhandenen Zustand („as is“) bereitgestellt. Wir bemühen uns um hohe Zuverlässigkeit und Offline-Fähigkeit, können jedoch keinen unterbrechungsfreien Betrieb garantieren und haften nicht für den Verlust lokal gespeicherter Browserdaten oder Inhalte verlinkter externer Websites.',
      },
      {
        heading: '6. Änderungen & Kontakt',
        body: 'Wir können diese Nutzungsbedingungen bei Bedarf aktualisieren. Die aktuelle Fassung ist jederzeit direkt in der App abrufbar. Bei Fragen zum Dienst oder zu Käufen erreichst du Crazy Camper über crazycamper.org.',
      },
    ],
    privacyIntro:
      'Der Schutz deiner Daten ist uns wichtig. Crazy Camper: Campingküche funktioniert ohne Benutzerkonto, ohne Tracking-Cookies und mit minimaler Datenverarbeitung.',
    privacySections: [
      {
        heading: '1. Keine Konten, keine Tracking-Cookies & keine Werbung',
        body: 'Für die Nutzung der App ist weder eine Registrierung noch ein Login erforderlich. Wir setzen keine Drittanbieter-Tracking-Cookies, keine Werbenetzwerke und keine zentrale Datenbank für deine Rezepte, Favoriten oder Einkaufslisten ein.',
      },
      {
        heading: '2. Lokale Speicherung auf deinem Gerät',
        body: 'Deine Favoriten, Einkaufsliste, Portionswahl, Spracheinstellung, eigenen Rezepte sowie dein Plus-Status werden ausschließlich lokal in deinem Browser (localStorage) und im Offline-Cache (Service Worker) gespeichert, damit die App auch ohne Netzempfang funktioniert. Diese Daten verlassen dein Gerät nicht.',
      },
      {
        heading: '3. Zahlungen über Stripe',
        body: 'Beim Kauf von Campingküche Plus wird die Zahlung vollständig über unseren Zahlungsdienstleister Stripe (Stripe Payments Europe, Ltd.) abgewickelt. Crazy Camper erhält oder speichert niemals deine Kartendaten. Stripe verarbeitet Zahlungsdaten und deine E-Mail-Adresse zur Zahlungsabwicklung, Quittungszustellung und Bereitstellung eventueller Bonuscodes (z. B. für Campsite Swe Pro) gemäß der Datenschutzerklärung von Stripe.',
      },
      {
        heading: '4. Externe Webressourcen & Links',
        body: 'Zur Darstellung von Schriftarten und bestimmten Rezeptfotos lädt dein Browser Dateien von externen Servern (z. B. Google Fonts und Bildserver; Rezeptfotos mit no-referrer). Technisch bedingt wird dabei deine IP-Adresse zur Auslieferung übertragen. Zudem verlinkt die App auf weitere Crazy Camper Apps (crazycamper.org).',
      },
      {
        heading: '5. Deine DSGVO-Rechte & Datenlöschung',
        body: 'Da deine App-Daten ausschließlich lokal auf deinem Gerät liegen, hast du jederzeit die volle Kontrolle darüber. Du kannst Einkaufsliste oder eigene Rezepte direkt in der App löschen oder alle gespeicherten Websitedaten in den Browsereinstellungen entfernen. Bei Fragen zur DSGVO oder zu Stripe-Belegen kontaktiere Crazy Camper über crazycamper.org.',
      },
    ],
  },

  nl: {
    modalTitle: 'Voorwaarden & Privacy',
    termsTab: 'Gebruiksvoorwaarden',
    privacyTab: 'Privacybeleid',
    lastUpdatedLabel: 'Laatst bijgewerkt',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Gebruiksvoorwaarden',
    footerPrivacyLink: 'Privacybeleid',
    plusLegalPrefix: 'Door te kopen ga je akkoord met onze',
    plusLegalAnd: 'en ons',
    termsIntro:
      'Deze gebruiksvoorwaarden zijn van toepassing op de webapp Crazy Camper: Campingkeuken (koket.crazycamper.org). Door de app te gebruiken ga je akkoord met onderstaande voorwaarden.',
    termsSections: [
      {
        heading: '1. Over de dienst',
        body: 'Crazy Camper: Campingkeuken is een digitale receptenverzameling en maaltijdplanner (PWA) voor campers, buscampers, caravans, tenten en buitenkoken. De gratis versie biedt 8 geselecteerde kampeerrecepten, alle 10 bonustips, portieberekening en een boodschappenlijst.',
      },
      {
        heading: '2. Campingkeuken Plus (eenmalige aankoop)',
        body: 'Je kunt optioneel alle 44 kampeerrecepten, het printvriendelijke PDF-receptenboek en eigen familierecepten ontgrendelen via een eenmalige aankoop (~4,99 € / 49 SEK – geen abonnement). Betalingen verlopen via Stripe. Omdat digitale inhoud direct na betaling wordt geleverd en ontgrendeld, vervalt het wettelijke herroepingsrecht zodra de levering start volgens de EU-consumentenregels. De ontgrendeling wordt lokaal in je browser opgeslagen – bewaar je Stripe-bon als je van apparaat wisselt of browsergegevens wist.',
      },
      {
        heading: '3. Auteursrecht & persoonlijk gebruik',
        body: 'Alle recepten, teksten, bonustips, het ontwerp en het printvriendelijke PDF-receptenboek behoren toe aan Crazy Camper of de betreffende rechthebbenden en zijn uitsluitend bedoeld voor persoonlijk, niet-commercieel gebruik. Je mag het receptenboek opslaan en uitprinten voor eigen reizen, maar inhoud mag niet zonder toestemming commercieel worden gekopieerd of doorverkocht.',
      },
      {
        heading: '4. Voedsel-, allergie- & brandveiligheid',
        body: 'Recepten, bereidingstijden en tips zijn bedoeld ter inspiratie. Je bent zelf verantwoordelijk voor het controleren van ingrediënten op allergieën, het veilig bewaren van voedsel tijdens het kamperen en het veilig gebruiken van open vuur, barbecue, gasstel, kampeerbrander en Omnia-oven met goede ventilatie en volgens lokale stookverboden.',
      },
      {
        heading: '5. Beschikbaarheid & aansprakelijkheid',
        body: 'De app wordt geleverd in de huidige staat („as is“). We streven naar hoge betrouwbaarheid en goede offline werking, maar kunnen geen ononderbroken werking garanderen en zijn niet aansprakelijk voor verlies van lokaal opgeslagen browsergegevens of inhoud op externe websites waarnaar wordt verwezen.',
      },
      {
        heading: '6. Wijzigingen & contact',
        body: 'We kunnen deze voorwaarden indien nodig bijwerken. De meest recente versie is altijd direct in de app te bekijken. Voor vragen over de app, aankopen of voorwaarden kun je contact opnemen met Crazy Camper via crazycamper.org.',
      },
    ],
    privacyIntro:
      'Jouw privacy is belangrijk voor ons. Crazy Camper: Campingkeuken werkt zonder accounts, zonder trackingcookies en met minimale gegevensverwerking.',
    privacySections: [
      {
        heading: '1. Geen accounts, geen trackingcookies & geen advertenties',
        body: 'Je hoeft geen account aan te maken of in te loggen. We gebruiken geen trackingcookies van derden, geen advertentienetwerken en geen centrale database met jouw recepten, favorieten of boodschappenlijst.',
      },
      {
        heading: '2. Lokale opslag op je eigen apparaat',
        body: 'Je favoriete recepten, boodschappenlijst, portiekeuze, taalvoorkeur, eigen recepten en Plus-status worden uitsluitend lokaal in je eigen browser (localStorage) en in de offline cache (Service Worker) opgeslagen zodat de app ook zonder mobiel bereik werkt. Deze gegevens verlaten je apparaat niet.',
      },
      {
        heading: '3. Betalingen via Stripe',
        body: 'Als je Campingkeuken Plus koopt, wordt de betaling volledig verwerkt door Stripe (Stripe Payments Europe, Ltd.). Crazy Camper ziet of bewaart nooit je kaartgegevens. Stripe verwerkt betaalgegevens en je e-mailadres om de betaling af te ronden, de bon te sturen en een eventuele bonuscode (zoals voor Campsite Swe Pro) te leveren volgens het privacybeleid van Stripe.',
      },
      {
        heading: '4. Externe webbronnen & links',
        body: 'Voor het tonen van lettertypen en bepaalde receptfoto’s haalt je browser bestanden op van externe servers (zoals Google Fonts en afbeeldingservers, waarbij receptfoto’s met no-referrer worden geladen). Daarbij wordt je IP-adres technisch doorgegeven om de bestanden te leveren. De app bevat ook links naar andere Crazy Camper-apps (crazycamper.org).',
      },
      {
        heading: '5. Jouw AVG/GDPR-rechten & gegevens wissen',
        body: 'Omdat je appgegevens lokaal op je eigen apparaat staan, heb je er zelf volledige controle over. Je kunt je boodschappenlijst of eigen recepten op elk moment in de app verwijderen, of alle sitegegevens wissen via je browserinstellingen. Voor AVG-vragen of vragen over Stripe-bonnen neem je contact op met Crazy Camper via crazycamper.org.',
      },
    ],
  },

  fr: {
    modalTitle: 'Conditions & Confidentialité',
    termsTab: 'Conditions d’utilisation',
    privacyTab: 'Confidentialité',
    lastUpdatedLabel: 'Dernière mise à jour',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Conditions d’utilisation',
    footerPrivacyLink: 'Politique de confidentialité',
    plusLegalPrefix: 'En achetant, vous acceptez nos',
    plusLegalAnd: 'et notre',
    termsIntro:
      'Les présentes conditions d’utilisation s’appliquent à l’application web Crazy Camper : Cuisine Camping (koket.crazycamper.org). En utilisant l’application, vous acceptez ces conditions.',
    termsSections: [
      {
        heading: '1. À propos du service',
        body: 'Crazy Camper : Cuisine Camping est un recueil de recettes et planificateur de repas (PWA) pour camping-car, van, caravane, tente et bivouac. La version gratuite offre 8 recettes sélectionnées, les 10 astuces bonus, le calculateur de portions et la liste de courses.',
      },
      {
        heading: '2. Cuisine Camping Plus (achat unique)',
        body: 'Vous pouvez débloquer les 44 recettes de camping, le livre de recettes PDF imprimable et l’ajout de recettes familiales par un achat unique (~4,99 € / 49 SEK – sans abonnement). Le paiement est traité par Stripe. Le contenu numérique étant livré et débloqué immédiatement après le paiement, le droit légal de rétractation prend fin dès l’exécution conformément au droit européen. Le déblocage est enregistré localement dans votre navigateur – conservez votre reçu Stripe en cas de changement d’appareil ou d’effacement des données du navigateur.',
      },
      {
        heading: '3. Droits d’auteur & usage personnel',
        body: 'Toutes les recettes, textes, astuces, le design et le livre PDF imprimable appartiennent à Crazy Camper ou à leurs ayants droit et sont réservés à un usage personnel et non commercial. Vous pouvez enregistrer et imprimer le livre pour vos voyages, mais toute reproduction ou revente commerciale sans autorisation est interdite.',
      },
      {
        heading: '4. Sécurité alimentaire, allergies & feu',
        body: 'Les recettes, temps de cuisson et astuces sont fournis à titre d’inspiration. Vous êtes seul responsable de la vérification des allergènes, de la conservation sûre des aliments en camping ainsi que de l’utilisation sécurisée du feu ouvert, du barbecue, du réchaud à gaz et du four Omnia avec une ventilation adaptée et dans le respect des interdictions locales de feu.',
      },
      {
        heading: '5. Disponibilité & limitation de responsabilité',
        body: 'L’application est fournie en l’état. Nous visons une grande fiabilité et un fonctionnement hors ligne fluide, mais ne pouvons garantir l’absence d’interruptions et déclinons toute responsabilité en cas de perte de données locales du navigateur ou concernant le contenu des sites externes liés.',
      },
      {
        heading: '6. Modifications & contact',
        body: 'Nous pouvons mettre à jour ces conditions si nécessaire. La version la plus récente est toujours consultable directement dans l’application. Pour toute question, contactez Crazy Camper via crazycamper.org.',
      },
    ],
    privacyIntro:
      'Votre vie privée compte pour nous. Crazy Camper : Cuisine Camping fonctionne sans compte utilisateur, sans cookies de suivi et avec un traitement minimal des données.',
    privacySections: [
      {
        heading: '1. Aucun compte, aucun cookie de suivi & aucune publicité',
        body: 'Aucune inscription ni connexion n’est requise. Nous n’utilisons aucun cookie de suivi tiers, aucun réseau publicitaire et aucune base de données centrale enregistrant vos recettes, favoris ou listes de courses.',
      },
      {
        heading: '2. Stockage local sur votre appareil',
        body: 'Vos favoris, liste de courses, nombre de portions, langue choisie, recettes personnelles et statut Plus sont stockés uniquement localement dans votre navigateur (localStorage) et dans le cache hors ligne (Service Worker) afin que l’application fonctionne sans réseau mobile. Ces données ne quittent pas votre appareil.',
      },
      {
        heading: '3. Paiements via Stripe',
        body: 'Si vous achetez Cuisine Camping Plus, le paiement est entièrement géré par Stripe (Stripe Payments Europe, Ltd.). Crazy Camper ne voit ni ne stocke jamais vos coordonnées bancaires. Stripe traite vos données de paiement et votre e-mail pour finaliser l’achat, envoyer le reçu et fournir un éventuel code bonus (p. ex. pour Campsite Swe Pro) selon la politique de confidentialité de Stripe.',
      },
      {
        heading: '4. Ressources web externes & liens',
        body: 'Pour afficher les polices et certaines photos de recettes, votre navigateur charge des fichiers depuis des serveurs externes (comme Google Fonts et des hébergeurs d’images, avec no-referrer pour les photos). Techniquement, votre adresse IP est transmise pour délivrer ces fichiers. L’application contient également des liens vers d’autres apps Crazy Camper (crazycamper.org).',
      },
      {
        heading: '5. Vos droits RGPD & suppression des données',
        body: 'Vos données étant stockées localement sur votre appareil, vous en gardez le contrôle total. Vous pouvez vider votre liste de courses ou supprimer vos recettes personnelles à tout moment dans l’application, ou effacer toutes les données du site via les paramètres de votre navigateur. Pour toute demande RGPD ou liée aux reçus Stripe, contactez Crazy Camper via crazycamper.org.',
      },
    ],
  },

  it: {
    modalTitle: 'Termini & Privacy',
    termsTab: 'Termini di utilizzo',
    privacyTab: 'Informativa sulla privacy',
    lastUpdatedLabel: 'Ultimo aggiornamento',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Termini di utilizzo',
    footerPrivacyLink: 'Privacy',
    plusLegalPrefix: 'Acquistando accetti i nostri',
    plusLegalAnd: 'e la nostra',
    termsIntro:
      'I presenti Termini di utilizzo regolano l’uso dell’app web Crazy Camper: Cucina da Campeggio (koket.crazycamper.org). Utilizzando l’app accetti questi termini.',
    termsSections: [
      {
        heading: '1. Informazioni sul servizio',
        body: 'Crazy Camper: Cucina da Campeggio è un ricettario digitale e pianificatore di pasti (PWA) per camper, van, roulotte, tenda e cucina all’aperto. La versione gratuita include 8 ricette selezionate, tutti i 10 consigli bonus, il calcolo delle porzioni e la lista della spesa.',
      },
      {
        heading: '2. Cucina da Campeggio Plus (acquisto unico)',
        body: 'Puoi sbloccare tutte le 44 ricette da campeggio, il ricettario PDF stampabile e le tue ricette di famiglia con un acquisto unico (~4,99 € / 49 SEK – nessun abbonamento). Il pagamento è gestito da Stripe. Poiché il contenuto digitale viene fornito e sbloccato immediatamente dopo il pagamento, il diritto di recesso di 14 giorni decade all’avvio della fornitura ai sensi della normativa UE. Lo sblocco è salvato localmente nel browser: conserva la ricevuta Stripe se cambi dispositivo o cancelli i dati del browser.',
      },
      {
        heading: '3. Copyright & uso personale',
        body: 'Tutte le ricette, i testi, i consigli, il design e il ricettario PDF stampabile appartengono a Crazy Camper o ai rispettivi titolari e sono destinati esclusivamente a uso personale e non commerciale. Puoi salvare e stampare il ricettario per i tuoi viaggi, ma non è consentito copiarlo o rivenderlo commercialmente senza autorizzazione.',
      },
      {
        heading: '4. Sicurezza alimentare, allergie & fuoco',
        body: 'Ricette, tempi di cottura e consigli hanno scopo di ispirazione. Sei responsabile di verificare gli ingredienti per allergie o intolleranze, conservare correttamente gli alimenti in campeggio e usare fuoco vivo, griglia, fornello a gas e forno Omnia in sicurezza, con adeguata ventilazione e rispettando i divieti locali di accensione fuochi.',
      },
      {
        heading: '5. Disponibilità & limitazione di responsabilità',
        body: 'L’app è fornita così com’è („as is“). Pur puntando alla massima affidabilità e al funzionamento offline, non possiamo garantire un servizio privo di interruzioni e non siamo responsabili per la perdita di dati locali del browser o per i contenuti di siti esterni collegati.',
      },
      {
        heading: '6. Modifiche & contatti',
        body: 'Possiamo aggiornare questi termini quando necessario. La versione più recente è sempre disponibile direttamente nell’app. Per domande su servizio, acquisti o termini, contatta Crazy Camper tramite crazycamper.org.',
      },
    ],
    privacyIntro:
      'La tua privacy è importante per noi. Crazy Camper: Cucina da Campeggio funziona senza account, senza cookie di tracciamento e con un trattamento minimo dei dati.',
    privacySections: [
      {
        heading: '1. Nessun account, nessun cookie di tracciamento & nessuna pubblicità',
        body: 'Non è necessaria alcuna registrazione o accesso. Non utilizziamo cookie di tracciamento di terze parti, reti pubblicitarie o database centrali che raccolgano le tue ricette, preferiti o liste della spesa.',
      },
      {
        heading: '2. Archiviazione locale sul tuo dispositivo',
        body: 'Preferiti, lista della spesa, porzioni scelte, lingua, ricette personali e stato Plus vengono salvati esclusivamente in locale nel tuo browser (localStorage) e nella cache offline (Service Worker) per consentire l’uso senza segnale mobile. Questi dati non lasciano mai il tuo dispositivo.',
      },
      {
        heading: '3. Pagamenti tramite Stripe',
        body: 'Se acquisti Cucina da Campeggio Plus, il pagamento viene elaborato interamente da Stripe (Stripe Payments Europe, Ltd.). Crazy Camper non vede né conserva mai i dati della tua carta. Stripe tratta i dati di pagamento e la tua email per completare l’acquisto, inviare la ricevuta e fornire eventuali codici bonus (es. per Campsite Swe Pro) secondo la propria informativa privacy.',
      },
      {
        heading: '4. Risorse web esterne & link',
        body: 'Per visualizzare i font e alcune foto delle ricette, il browser carica file da server esterni (come Google Fonts e host di immagini, caricando le foto con no-referrer). Come in ogni connessione web, l’indirizzo IP viene trasmesso tecnicamente per ricevere i file. L’app contiene anche collegamenti ad altre app Crazy Camper (crazycamper.org).',
      },
      {
        heading: '5. I tuoi diritti GDPR & cancellazione dei dati',
        body: 'Poiché i dati dell’app sono salvati solo sul tuo dispositivo, hai sempre il pieno controllo su di essi. Puoi svuotare la lista della spesa o eliminare le ricette personali in qualsiasi momento nell’app, oppure cancellare tutti i dati del sito dalle impostazioni del browser. Per richieste GDPR o ricevute Stripe, contatta Crazy Camper tramite crazycamper.org.',
      },
    ],
  },

  es: {
    modalTitle: 'Términos y Privacidad',
    termsTab: 'Términos de uso',
    privacyTab: 'Política de privacidad',
    lastUpdatedLabel: 'Última actualización',
    lastUpdatedDate: '2026',
    footerTermsLink: 'Términos de uso',
    footerPrivacyLink: 'Privacidad',
    plusLegalPrefix: 'Al comprar aceptas nuestros',
    plusLegalAnd: 'y nuestra',
    termsIntro:
      'Estos Términos de uso se aplican al utilizar la aplicación web Crazy Camper: Cocina Camper (koket.crazycamper.org). Al usar la app aceptas los términos siguientes.',
    termsSections: [
      {
        heading: '1. Sobre el servicio',
        body: 'Crazy Camper: Cocina Camper es un recetario digital y planificador de comidas (PWA) para autocaravana, furgo camper, caravana, tienda y cocina al aire libre. La versión gratuita incluye 8 recetas seleccionadas, los 10 trucos extra, escalado de raciones y lista de la compra.',
      },
      {
        heading: '2. Cocina Camper Plus (pago único)',
        body: 'Opcionalmente puedes desbloquear las 44 recetas camper, el libro de recetas PDF imprimible y tus recetas familiares mediante un pago único (~4,99 € / 49 SEK – sin suscripción). El pago se procesa a través de Stripe. Dado que el contenido digital se entrega y desbloquea al instante tras el pago, el derecho legal de desistimiento de 14 días finaliza al iniciarse la entrega conforme a la normativa europea. El desbloqueo se guarda localmente en tu navegador; conserva tu recibo de Stripe si cambias de dispositivo o borras datos del navegador.',
      },
      {
        heading: '3. Propiedad intelectual y uso personal',
        body: 'Todas las recetas, textos, consejos, diseño y el libro PDF imprimible pertenecen a Crazy Camper o a sus respectivos titulares y están destinados únicamente a uso personal y no comercial. Puedes guardar e imprimir el recetario para tus viajes, pero no copiarlo ni revenderlo comercialmente sin permiso.',
      },
      {
        heading: '4. Seguridad alimentaria, alergias y fuego',
        body: 'Las recetas, tiempos de cocción y trucos se ofrecen como inspiración. Eres responsable de comprobar los ingredientes frente a alergias o intolerancias, conservar los alimentos de forma segura en acampada y usar fuego abierto, parrilla, cocina de gas, hornillo y horno Omnia con seguridad, buena ventilación y respetando las normativas locales contra incendios.',
      },
      {
        heading: '5. Disponibilidad y limitación de responsabilidad',
        body: 'La aplicación se ofrece tal cual („as is“). Buscamos una alta fiabilidad y uso sin conexión fluido, pero no podemos garantizar un funcionamiento ininterrumpido ni nos hacemos responsables de la pérdida de datos locales del navegador o del contenido de sitios externos enlazados.',
      },
      {
        heading: '6. Cambios y contacto',
        body: 'Podemos actualizar estos términos cuando sea necesario. La versión más reciente está siempre disponible en la app. Si tienes dudas sobre el servicio, compras o términos, contacta con Crazy Camper en crazycamper.org.',
      },
    ],
    privacyIntro:
      'Tu privacidad es importante para nosotros. Crazy Camper: Cocina Camper funciona sin cuentas de usuario, sin cookies de seguimiento y con un tratamiento mínimo de datos.',
    privacySections: [
      {
        heading: '1. Sin cuentas, sin cookies de seguimiento ni anuncios',
        body: 'No necesitas crear ninguna cuenta ni iniciar sesión. No utilizamos cookies de seguimiento de terceros, redes publicitarias ni ninguna base de datos central con tus recetas, favoritos o listas de la compra.',
      },
      {
        heading: '2. Almacenamiento local en tu dispositivo',
        body: 'Tus recetas favoritas, lista de la compra, raciones, idioma elegido, recetas propias y estado de Plus se guardan exclusivamente de forma local en tu navegador (localStorage) y en la caché sin conexión (Service Worker) para que la app funcione sin cobertura. Estos datos no salen de tu dispositivo.',
      },
      {
        heading: '3. Pagos mediante Stripe',
        body: 'Si compras Cocina Camper Plus, el pago lo gestiona íntegramente Stripe (Stripe Payments Europe, Ltd.). Crazy Camper nunca ve ni almacena los datos de tu tarjeta. Stripe procesa los datos de pago y tu correo electrónico para completar la compra, enviar el recibo y entregar cualquier código de bonificación (p. ej. para Campsite Swe Pro) conforme a la política de privacidad de Stripe.',
      },
      {
        heading: '4. Recursos web externos y enlaces',
        body: 'Para mostrar tipografías y algunas fotos de recetas, el navegador descarga archivos de servidores externos (como Google Fonts y servidores de imágenes, cargando fotos con no-referrer). Como en cualquier solicitud web, tu dirección IP se transmite técnicamente para recibir esos archivos. La app también enlaza con otras apps de Crazy Camper (crazycamper.org).',
      },
      {
        heading: '5. Tus derechos RGPD y borrado de datos',
        body: 'Como los datos de la app se almacenan únicamente en tu dispositivo, tienes control total sobre ellos. Puedes vaciar la lista de la compra o eliminar recetas propias en cualquier momento desde la app, o borrar todos los datos del sitio en los ajustes de tu navegador. Para consultas RGPD o recibos de Stripe, contacta con Crazy Camper en crazycamper.org.',
      },
    ],
  },
};
