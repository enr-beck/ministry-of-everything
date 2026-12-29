/* What softcapgames.com says about the game. Numbers come from the rules, so they are always right.
   Nothing here should give away what players should find out themselves. */
import { COLOURS } from '../src/colours.ts';
import type { LanguageId } from '../src/lang/index.ts';
import { LEVELS, MAX_COMPLAINTS, REQUESTS, SPECIES } from '../src/rules.ts';

const species = SPECIES.length;
const requests = REQUESTS.length;
const levels = Object.keys(LEVELS).length;
const colours = COLOURS.length;

interface WebsiteTexts {
  /* On the start page of the website, too */
  text: string;
  facts: string[];
  /* Describes the first picture */
  alt: string;
  features: { title: string; text: string }[];
  /* Captions of the pictures in the size of a phone */
  screens: { counter: string; archive: string; certificate: string };
  gallery: { title: string; text: string };
}

export const texts: Record<LanguageId, WebsiteTexts> = {
  de: {
    text: 'Eine Person sitzt am Schalter und sieht, wer da steht. Die anderen kennen die Vorschriften. Richtig stempeln könnt ihr nur, wenn ihr miteinander redet.',
    facts: [
      'Kooperatives Partyspiel',
      '2 bis 4 Personen, jede am eigenen Gerät',
      'Früher Prototyp',
    ],
    alt: 'Amtsstube mit Wanduhr: Am Schalter stehen eine Hexe mit Blumenkranz und ein Huhn.',
    features: [
      {
        title: 'Reden ist Vorschrift',
        text: 'Der Schalter sieht Gesicht und Formular, das Archiv hat Regeln und Akten. Ein Sprachchat genügt, ihr müsst nicht im selben Raum sitzen.',
      },
      {
        title: 'In einer Minute dabei',
        text: 'Alle öffnen dieselbe Adresse, der Schalter liest einen Code vor. Es braucht kein Konto und keine Installation.',
      },
      {
        title: 'Niemand sagt, was er will',
        text: `${requests} Anliegen gibt es, und viele klingen fast gleich. Welches gemeint ist, müsst ihr aus der Geschichte am Schalter heraushören.`,
      },
      {
        title: 'Immer kommt etwas dazwischen',
        text: 'Das Faxgerät brennt, der Strom fällt aus, und ein Rundschreiben ändert mitten in der Schicht die Regeln.',
      },
      {
        title: `${MAX_COMPLAINTS} Beschwerden, dann ist Schluss`,
        text: `Ihr wählt aus ${levels} Schwierigkeiten, vom Praktikum bis zur Amtsleitung. Regeln und Akten sind in jeder Schicht neu.`,
      },
      {
        title: 'Mit Dienstzeugnis',
        text: `Nach der Schicht gibt es eine Note und einen Titel für das Team. Wem das Amt zu grau ist, der wählt aus ${colours} Farben.`,
      },
    ],
    screens: {
      counter: 'Der Schalter sieht, wer da steht',
      archive: 'Das Archiv kennt die Vorschriften',
      certificate: 'Das Dienstzeugnis nach der Schicht',
    },
    gallery: {
      title: `${species} Arten von Kundschaft`,
      text: 'Alle haben ihre Macken. Welche das sind, merkt ihr früh genug.',
    },
  },
  en: {
    text: 'One of you sits at the counter and sees who is standing there. The others know the rules. You can only stamp correctly if you talk to each other.',
    facts: ['Cooperative party game', '2 to 4 people, each on their own device', 'Early prototype'],
    alt: 'Public office with a wall clock: a witch with a flower crown and a chicken stand at the counter.',
    features: [
      {
        title: 'Talking is mandatory',
        text: 'The counter sees the face and the form, the archive has the rules and the files. A voice chat is enough, you don’t have to be in the same room.',
      },
      {
        title: 'Ready in a minute',
        text: 'Everyone opens the same address and the counter reads out a code. No account, nothing to install.',
      },
      {
        title: 'Nobody says what they want',
        text: `There are ${requests} requests, and many sound almost the same. Which one it is, you have to work out from the story at the counter.`,
      },
      {
        title: 'Something always gets in the way',
        text: 'The fax machine burns, the power goes out, and a circular changes the rules in the middle of the shift.',
      },
      {
        title: `${MAX_COMPLAINTS} complaints and you’re out`,
        text: `Choose from ${levels} levels, from an internship to head of office. Rules and files are new in every shift.`,
      },
      {
        title: 'Certificate included',
        text: `After the shift there is a grade and a title for the team. If the office is too grey for you, choose from ${colours} colours.`,
      },
    ],
    screens: {
      counter: 'The counter sees who is there',
      archive: 'The archive knows the rules',
      certificate: 'The certificate after the shift',
    },
    gallery: {
      title: `${species} kinds of applicants`,
      text: 'All of them have their quirks. You will notice soon enough.',
    },
  },
};
