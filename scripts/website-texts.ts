/* What softcapgames.com says about the game. Numbers come from the rules, so they are always right.
   Nothing here should give away what players should find out themselves. */
import type { LanguageId } from '../src/lang/index.ts';
import { LEVELS, MAX_COMPLAINTS, REQUESTS, SPECIES } from '../src/rules.ts';

const species = SPECIES.length;
const requests = REQUESTS.length;
const levels = Object.keys(LEVELS).length;

interface WebsiteTexts {
  /* On the start page of the website, too */
  text: string;
  facts: string[];
  /* Describes the first picture */
  alt: string;
  features: { title: string; text: string }[];
  /* Captions of the pictures in the size of a phone */
  screens: { counter: string; archive: string; certificate: string };
  /* The captions are the titles of the faults in the game */
  events: { title: string; text: string };
  gallery: { title: string; text: string };
}

export const texts: Record<LanguageId, WebsiteTexts> = {
  de: {
    text: 'Das Amt ist für alles zuständig, nur weiß niemand allein Bescheid. Eine Person sieht am Schalter, wer da steht, die anderen kennen die Vorschriften. Richtig gestempelt wird nur, wenn ihr miteinander redet.',
    facts: [
      'Kooperatives Partyspiel',
      '2 bis 4 Personen, jede am eigenen Gerät',
      'Früher Prototyp',
    ],
    alt: 'Amtsstube mit Wanduhr: Am Schalter stehen eine Hexe mit Blumenkranz und ein Huhn.',
    features: [
      {
        title: 'Reden ist Vorschrift',
        text: 'Der Schalter sieht Gesicht und Formular, das Archiv hat Vorschriften und Akten. Bildschirme zeigen ist untersagt, ein Sprachchat ist genehmigt.',
      },
      {
        title: 'Dienstantritt sofort',
        text: 'Alle öffnen dieselbe Adresse, der Schalter liest einen Code vor. Konto und Installation sind nicht erforderlich.',
      },
      {
        title: 'Anliegen bitte heraushören',
        text: `${requests} Anliegen bearbeitet das Amt, und viele klingen fast gleich. Beim Namen nennt seines niemand, es steckt in der Geschichte am Schalter.`,
      },
      {
        title: 'Störungen im Betriebsablauf',
        text: 'Das Faxgerät brennt, der Strom fällt aus, und ein Rundschreiben ändert mitten in der Schicht die Vorschriften. Der Dienst geht weiter.',
      },
      {
        title: 'Probebetrieb: verbundene Geräte',
        text: 'Auf Wunsch verbindet der Schalter eure Geräte. Dann verschickt ihr Formulare per Rohrpost, Störungen treffen auch die anderen Plätze, und zur nächsten Schicht tauscht ihr die Rollen.',
      },
      {
        title: `Laufbahn in ${levels} Stufen`,
        text: `Vom Praktikum bis zur Amtsleitung, mit neuen Fällen in jeder Schicht. Bei ${MAX_COMPLAINTS} Beschwerden ist Schluss. Ein Dienstzeugnis mit Note und Titel bekommt ihr trotzdem.`,
      },
    ],
    screens: {
      counter: 'Der Schalter sieht, wer da steht',
      archive: 'Das Archiv kennt die Vorschriften',
      certificate: 'Das Dienstzeugnis nach der Schicht',
    },
    events: {
      title: 'Außer Betrieb',
      text: 'Im Praktikum bleibt es ruhig. Danach bringt ab dem zweiten Fall jeder eine Störung mit. Schubladen klemmen nur, wenn eure Geräte verbunden sind.',
    },
    gallery: {
      title: `${species} Arten von Antragstellern`,
      text: 'Alle haben eine Nummer gezogen, und alle haben ihre Macken. Welche das sind, merkt ihr früh genug.',
    },
  },
  en: {
    text: 'The Ministry is responsible for everything, but nobody there knows everything. One of you sits at the counter and sees who is standing there, the others know the rules. You can only stamp correctly if you talk to each other.',
    facts: ['Cooperative party game', '2 to 4 people, each on their own device', 'Early prototype'],
    alt: 'Public office with a wall clock: a witch with a flower crown and a chicken stand at the counter.',
    features: [
      {
        title: 'Talking is mandatory',
        text: 'The counter sees the face and the form, the archive has the rules and the files. Showing your screen is prohibited, a voice chat is approved.',
      },
      {
        title: 'Start work immediately',
        text: 'Everyone opens the same address and the counter reads out a code. No account or installation is required.',
      },
      {
        title: 'Requests are not stated clearly',
        text: `The Ministry handles ${requests} requests, and many sound almost the same. Nobody calls theirs by its name, it is hidden in the story at the counter.`,
      },
      {
        title: 'Disruptions to normal service',
        text: 'The fax machine burns, the power goes out, and a circular changes the rules in the middle of the shift. Work continues.',
      },
      {
        title: 'On trial: connected devices',
        text: 'If you like, the counter connects your devices. You then send forms by tube post, faults hit the other desks as well, and you swap roles for the next shift.',
      },
      {
        title: `A career in ${levels} steps`,
        text: `From an internship to head of office, with new cases in every shift. ${MAX_COMPLAINTS} complaints and you’re out. You still get a service certificate with a grade and a title.`,
      },
    ],
    screens: {
      counter: 'The counter sees who is there',
      archive: 'The archive knows the rules',
      certificate: 'The certificate after the shift',
    },
    events: {
      title: 'Out of order',
      text: 'The internship is quiet. After that, everyone from the second case on brings a disruption. Drawers only jam if your devices are connected.',
    },
    gallery: {
      title: `${species} kinds of applicants`,
      text: 'All of them have taken a number, and all of them have their quirks. You will notice soon enough.',
    },
  },
};
