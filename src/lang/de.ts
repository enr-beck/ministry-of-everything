/* German texts. en.ts has the same structure, tests/check.ts compares the two. */
import type { Players } from '../desks.ts';
import type { Species } from '../rules.ts';

/* A desk as it is called in the middle and at the beginning of a sentence */
export type DeskName = { name: string; the: string; The: string; toThe: string };
type Talk = { title: string; lines: ['counter' | 'archive', string][]; note: string };

const de = {
  locale: 'de-DE',
  name: 'Deutsch',
  title: 'Amt für Alles',
  start: {
    intro:
      'Ein Spiel für zwei bis vier Leute, jeder an einem eigenen Gerät. Einer sieht, wer vor dem Schalter steht. Die anderen kennen die Vorschriften. Redet miteinander, am selben Tisch oder per Sprachchat. Zeigt euch nicht die Bildschirme.',
    waitingRoom:
      'Ein Wartesaal: Auf einer Stuhlreihe sitzen Wesen mit Wartenummern, darunter ein Zwerg, ein Vampir mit Bauhelm und ein Gespenst. Aufgerufen ist erst Nummer 4.',
    howToPlay: 'So wird gespielt, mit Beispiel',
    notice: 'Bekanntmachung',
    hoursTitle: 'Öffnungszeiten',
    hours: [
      ['Mo', '8:00 bis 8:05 Uhr'],
      ['Di', 'Mittagspause'],
      ['Mi', 'siehe Dienstag'],
      ['Do', 'nur mit Termin'],
      ['Fr', 'keine Termine'],
    ] satisfies [day: string, open: string][],
    memo: 'Hausmitteilung',
    counterForm: 'Formular 17-S: Antrag auf Dienstantritt',
    officeForm: 'Formular 17-A: Antrag auf einen Sitzplatz',
    official: 'Nur vom Amt auszufüllen',
    received: 'Eingegangen',
    receivedWhere: 'am falschen Schalter',
    players: 'Wie viele spielt ihr?',
    language: 'Sprache',
    colours: 'Farben',
    version: (v: string) => `Version ${v}. Sie muss auf allen Geräten gleich sein.`,
    counter: 'Schalter',
    counterIntro:
      'Du beschreibst, wer da steht, liest vor, was die Person erzählt, und gibst das Formular durch. Dann stempelst du. Bei drei Beschwerden ist Schluss.',
    level: 'Wie schwer soll es sein?',
    levels: {
      internship: {
        name: 'Praktikum',
        text: (cases: number) => `${cases} Fälle ohne Störungen. Gut für die erste Runde.`,
      },
      clerk: {
        name: 'Sachbearbeitung',
        text: (cases: number) => `${cases} Fälle mit Störungen.`,
      },
      headOfOffice: {
        name: 'Amtsleitung',
        text: (cases: number) => `${cases} Fälle in weniger Zeit und mit noch mehr Störungen.`,
      },
    },
    time: 'Wie viel Zeit wollt ihr haben?',
    times: { tight: 'Knapp', normal: 'Normal', plenty: 'Viel', none: 'Ohne Uhr' },
    minutes: (n: number) => `${n} Min.`,
    quirks: 'Antragsteller haben Macken',
    room: 'Geräte verbinden (Probebetrieb): Alle sehen, wer da ist, die Uhr und am Ende die Auswertung. Störungen treffen auch die anderen Plätze, und die nächste Schicht startet für alle mit getauschten Rollen. Braucht Internet.',
    roomFeaturesTitle: 'Was soll an den anderen Plätzen passieren?',
    roomFeatures: {
      tubePost: {
        name: 'Rohrpost',
        text: 'Manche Formulare brauchen ein Siegel von einem anderen Platz.',
      },
      stationFaults: {
        name: 'Störungen an einzelnen Plätzen',
        text: 'Eine Schublade klemmt, ein Spind klemmt, oder die Gebührentabelle zerreißt.',
      },
      boss: { name: 'Chef an allen Plätzen', text: 'Sonst kommt er nur zum Schalter.' },
      powerCut: {
        name: 'Stromausfall an allen Plätzen',
        text: 'Sonst wird es nur am Schalter dunkel.',
      },
    },
    openCounter: 'Schalter besetzen',
    office: 'Archiv, Kasse und mehr',
    officeIntro:
      'Du hast Vorschriften, Akten und Gebühren. Ab drei Leuten teilt ihr sie unter euch auf. Den Schichtcode sagt dir der Schalter. Er bestimmt auch die Sprache.',
    code: 'Schichtcode',
    enterOffice: 'Platz nehmen',
    badCode: 'Diesen Code gibt es nicht. Lass ihn dir noch einmal buchstabieren.',
    olderCode:
      'Der Schalter hat eine ältere Version als dieses Gerät, die Fälle würden nicht zusammenpassen. Dort muss jemand die Schicht verlassen, neu laden und dir den neuen Code sagen.',
    newerCode:
      'Der Schalter hat eine neuere Version als dieses Gerät, die Fälle würden nicht zusammenpassen. Lade hier neu und gib den Code dann noch einmal ein.',
  },
  legal: { imprint: 'Impressum', privacy: 'Datenschutz' },
  /* The page at the old address, see src/move */
  move: {
    title: 'Das Amt ist umgezogen',
    text: 'Das Spiel hat jetzt eine eigene Adresse. Diese App gehört noch zur alten. Öffne die neue im Browser, installiere das Spiel dort noch einmal und entferne dann diese App.',
    iphone: 'Auf iPhone und iPad geht das in Safari unter „Teilen“ und „Zum Home-Bildschirm“.',
  },
  update: {
    now: 'Es gibt eine neue Version. Alle müssen dieselbe haben, sonst passen die Fälle nicht zusammen.',
    later: 'Es gibt eine neue Version. Spielt diese Schicht noch zu Ende, danach laden alle neu.',
    reload: 'Neu laden',
  },
  /* The entries themselves are in CHANGELOG.de.md */
  changelog: {
    title: 'Was ist neu?',
    back: 'Zurück',
    unread: 'Ungelesen',
    unreadCount: (n: number) => `${n} ungelesen`,
    today: 'Heute',
    yesterday: 'Gestern',
    newer: 'Neuere',
    older: 'Ältere',
    page: (n: number, all: number) => `Seite ${n} von ${all}`,
  },
  howToPlay: {
    title: 'So wird gespielt',
    toGame: 'Zum Spiel',
    intro:
      'Ihr seid zusammen ein überfordertes Amt. Eine Person sitzt am Schalter und sieht, wer da steht. Die anderen kennen die Vorschriften. Richtig stempelt nur, wer miteinander redet. Hier seht ihr, wie das geht, mit einem ganzen Fall als Beispiel.',
    start: {
      title: 'So fangt ihr an',
      steps: [
        'Alle öffnen das Spiel auf ihrem eigenen Gerät. Ihr sitzt an einem Tisch oder seid im Sprachchat. Die Bildschirme zeigt ihr euch nicht.',
        'Eine Person besetzt den Schalter, stellt ein, wie viele ihr seid, wie schwer es wird und wie viel Zeit ihr habt, und liest den Schichtcode vor.',
        'Die anderen geben den Code ein. Ab drei Leuten sucht sich jeder noch einen Platz aus.',
        'Wenn alle sitzen, ruft der Schalter den Ersten herein. Erst dann läuft die Uhr.',
        'Zu jedem Fall gehören drei Angaben: Stempel, Gebühr und Papierfarbe. Die anderen finden sie heraus, der Schalter stempelt.',
        'Meistens sind es fünf Fälle in zehn Minuten, dann ist Feierabend. Jeder falsche Versuch gibt eine Beschwerde, und bei der dritten ist die Schicht vorbei.',
      ],
    },
    desks: {
      title: 'Wer was weiß',
      text: 'Je mehr ihr seid, desto weniger weiß jeder Einzelne.',
      players: (n: Players) => `Zu ${{ 2: 'zweit', 3: 'dritt', 4: 'viert' }[n]}`,
      counter: 'Antragsteller, Formular, Stempel',
    },
    example: {
      title: 'Ein Fall als Beispiel',
      text: 'Ihr spielt zu zweit und seid beim zweiten Fall der Schicht. Am Schalter steht Wilma, und sie will etwas. Was genau, sagt sie nicht.',
      counterSees: 'Das sieht nur der Schalter',
      talk: 'So redet ihr darüber',
      steps: {
        request: {
          title: 'Wer steht da, und worum geht es?',
          lines: [
            [
              'counter',
              'Grüne Haut mit dunklen Flecken, lange Nase, Warze. Blumenkranz auf dem Kopf, Huhn auf der Theke. Sie sagt, er mäht immer noch sonntags, und das vom letzten Jahr läuft jetzt aus.',
            ],
            [
              'archive',
              'Also eine Hexe. Und was läuft aus, ein Vertrag? Ach, ein Fluch! Erstantrag oder Verlängerung? Läuft aus, also Verlängerung.',
            ],
          ],
          note: 'Niemand nennt seinen Antrag beim Namen. Zu jedem gibt es einen ähnlichen mit anderen Vorschriften, deshalb zählt der genaue Wortlaut.',
        },
        file: {
          title: 'Welche Akte ist die richtige?',
          lines: [
            ['counter', 'Sie heißt Wilma Schmidt.'],
            ['archive', 'Oje. Drei Mahnungen und Hausverbot. Moment, mit dt oder mit zwei t?'],
            ['counter', 'Mit dt!'],
            ['archive', 'Andere Akte. Nur eine Mahnung, kein Hausverbot.'],
          ],
          note: 'Lasst euch Namen immer buchstabieren. Mit der falschen Akte wären hier Zimmer 404 und 13 Taler herausgekommen, und dafür gibt es eine Beschwerde.',
        },
        stamp: {
          title: 'Welcher Stempel?',
          lines: [
            [
              'archive',
              'Hexe mit höchstens einer Mahnung, das ist gleich die erste Zeile. Genehmigt.',
            ],
          ],
          note: 'Es gilt immer die erste Zeile, die passt. Die rote Unterschrift in der zweiten spielt deshalb keine Rolle mehr.',
        },
        feeAndPaper: {
          title: 'Welche Gebühr, welches Papier?',
          lines: [
            ['archive', 'Hexen zahlen 13 Taler. Wie alt ist sie?'],
            ['counter', '212.'],
            ['archive', 'Dann eine Stufe weniger, also 5. Und die Unterschrift?'],
            ['counter', 'Rot. Es tropft noch.'],
            ['archive', 'Dann gelbes Papier. Das Huhn ist egal.'],
          ],
          note: 'Ohne die rote Unterschrift hätte das Huhn entschieden, und das Papier wäre blau.',
        },
        circular: {
          title: 'Gilt ein Rundschreiben?',
          lines: [
            ['counter', 'Halt, hier ist noch ein Rundschreiben. Kennwort Tintenfisch.'],
            ['archive', 'Moment … Genehmigt und Abgelehnt sind vertauscht. Also doch Abgelehnt.'],
          ],
          note: 'Ein Rundschreiben ändert meist das fertige Ergebnis und gilt ab jetzt bis zum Schluss, auch für alle weiteren Fälle.',
        },
        curse: {
          title: 'Und welcher Stempel ist das jetzt?',
          lines: [
            [
              'counter',
              'Sie hat die Stempel verflucht. Hier stehen Krötenschleim, Krötenbein und Krötenstein.',
            ],
            ['archive', 'Abgelehnt ist Krötenbein.'],
            ['counter', 'Krötenbein, 5 Taler, gelb. Sie guckt böse. Das Huhn auch.'],
          ],
          note: 'Das ist die Macke der Hexe. Fast jedes Wesen hat eine eigene.',
        },
      } satisfies Record<string, Talk>,
      feeAndPaper: (fee: number, paper: string) => `${fee} Taler, ${paper}`,
      result: 'Richtig gestempelt, auch wenn Wilma das anders sieht. Der Nächste, bitte.',
    },
    trouble: {
      title: 'Was euch dazwischenkommt',
      applicants: {
        title: 'Antragsteller und ihre Macken',
        text: 'Die Macken könnt ihr vor dem Spiel abschalten.',
      },
      faults: {
        title: 'Störungen',
        text: 'Ab dem zweiten Fall bringt jeder eine mit, in jeder Schicht andere. Im Praktikum gibt es keine.',
      },
      more: 'Und außerdem',
      species: {
        vampire:
          'Muss vor Sonnenaufgang weg. Nach 90 Sekunden zerfällt er zu Asche, und ihr habt eine Beschwerde. Ohne Uhr bleiben die Vorhänge zu.',
        ghost:
          'Das Formular verblasst und ist nach 20 Sekunden leer. Also schnell vorlesen und mitschreiben.',
        robot:
          'Auf dem Formular fehlt die Hälfte, und er antwortet nur mit Ja und Nein. Nach drei Fragen überhitzt er. Klärt vorher, was ihr wissen müsst.',
        witch:
          'Verflucht die Stempel. Darauf stehen dann andere Wörter, und nur im Archiv steht, welches wofür gilt.',
        dwarf:
          'Reicht kaum über die Theke. Beschreibt, was herausschaut, dann weiß das Archiv, welcher Hocker passt.',
        alien:
          'Schreibt Zahlen in eigenen Zeichen. Das Archiv hat ein Wörterbuch, aber eine Ziffer ist herausgerissen.',
        dragon:
          'Niest Löcher ins Formular. Vom Namen fehlen Buchstaben, und das Archiv findet aus dem Rest die richtige Akte heraus.',
        troll:
          'Die beiden Köpfe widersprechen sich bei Alter und Unterschrift. Das Archiv weiß, woran man den ehrlichen erkennt.',
        shapeshifter:
          'Gibt sich als Vampir oder Hexe aus und macht sogar deren Macke nach. Nur ein Detail stimmt nicht. Wer es übersieht, verlangt die falsche Gebühr.',
        medusa:
          'Man darf sie nur im Spiegel ansehen, deshalb ist das ganze Formular in Spiegelschrift. Lest langsam, ein b sieht aus wie ein d.',
        mermaid:
          'Sitzt in einer undichten Badewanne. Ist sie nach 60 Sekunden leer, wird erst nachgefüllt und dann gestempelt. Das Archiv weiß, welches Wasser hineingehört.',
        werewolf:
          'Will je nach Mondphase einen Knochen, eine Bürste oder einen Ball. Bekommt er 45 Sekunden lang nichts oder das Falsche, frisst er das Formular.',
      },
      fax: 'Bis zu zweimal pro Schicht. Der Schalter sieht Lampe und Symbol, das Archiv kennt die zwei Handgriffe. Vorher wird nicht gestempelt.',
      powerCut:
        'Höchstens einmal pro Schicht, für die Amtsleitung bis zu zweimal. Am Schalter ist es für einen Fall dunkel, und nur eine Taschenlampe hilft. Fahrt mit dem Finger oder der Maus über das Bild und sucht Kopf, Hut und Mitbringsel. Auch der Kalender hängt im Dunkeln.',
      lunchBreak:
        'Der Schalter hat 30 Sekunden lang den Mund voll und sagt nur „mhm“ für Ja und „mm-mm“ für Nein. Die anderen müssen die richtigen Fragen stellen.',
      blockedTube:
        'Das Formular steckt fest. Zählt laut herunter und zieht an zwei Geräten gleichzeitig den Hebel. Zwei Sekunden Abstand sind in Ordnung. Ob es geklappt hat, verrät der Druck am anderen Hebel.',
      intern:
        'Er sortiert alle Akten nach Augenfarbe und kleckert Kaffee auf die Namen. Ab dann muss der Schalter bis zum Ende der Schicht genau hinsehen, wer welche Augen hat.',
      boss: 'Er kommt irgendwann im Lauf des Falls und bleibt zehn Sekunden. So lange müssen alle beschäftigt wirken: Der Schalter tippt ohne Pause und stempelt auf keinen Fall, die anderen diktieren. Sind die Geräte verbunden, steht er an jedem Platz, und auch die anderen müssen schnell einen Knopf drücken.',
      motto:
        'Ein Motto wie Vollmond oder Betriebsprüfung bringt eine Sonderregel für alle Fälle der Schicht. Der Schalter sieht, welches heute gilt, das Archiv weiß, was es bedeutet. Im Praktikum gibt es keins.',
      circulars:
        'Zwei Stück pro Schicht. Der Schalter bekommt nur ein Kennwort, das Archiv öffnet damit den Text. In der Regel gelten beide bis zum Schluss.',
      regulars: {
        title: 'Stammgäste',
        text: 'Wer abgelehnt wurde, steht manchmal später in derselben Schicht noch einmal da, mit demselben Antrag und beleidigt. Dafür gibt es eine Mahnung mehr, als in der Akte steht. Mitbringsel und Wartenummer sind neu, also rechnet noch einmal nach.',
      },
      post: {
        title: 'Echte Rohrpost',
        text: 'Nur mit verbundenen Geräten: Manche Formulare brauchen ein Siegel von einem anderen Platz. Der Schalter schickt das Formular los und beschreibt das richtige Siegel, der andere Platz stempelt und schickt es zurück.',
        label: 'Siegel mit einer Schnecke',
      },
    },
    tips: {
      title: 'Für die erste Runde',
      list: [
        'Wählt auf dem Startbildschirm das Praktikum und stellt die Uhr und die Macken ab. Alles drei könnt ihr später dazunehmen.',
        'Ab drei Leuten sind Störungen, Rundschreiben und Macken nicht mehr Sache des Archivs. Wer sich kümmert, steht am Schalter dabei.',
        'Auf jedem Platz erklärt der Reiter „Ablauf“, was in welcher Reihenfolge zu tun ist.',
        'Nach der Schicht zeigt der Schalter zu jedem Fall die Dauer, eure Fehler und die richtige Lösung. Schaut euch gemeinsam an, wo es gehakt hat.',
        'Tauscht nach jeder Schicht die Rollen. Vorschriften, Gebühren, Akten und Störungen sind dann neu.',
      ],
    },
  },
  colours: {
    greyGreen: 'Graugrün',
    cream: 'Creme',
    pink: 'Rosa',
    doveBlue: 'Taubenblau',
    lilac: 'Flieder',
    mint: 'Mint',
    apricot: 'Apricot',
    stoneGrey: 'Steingrau',
    nightShift: 'Nachtschicht',
  },
  bar: {
    code: 'Code',
    caseOf: (n: number, all: number) => `Fall ${n}/${all}`,
    complaints: (n: number, all: number) => `Beschwerden ${n} von ${all}`,
    leave: 'Verlassen',
    sure: 'Wirklich?',
    noClock: 'Ohne Uhr',
    sounds: 'Geräusche',
  },
  /* Only if the counter has connected the devices */
  room: {
    connected: (n: number, all: number) => `Verbunden: ${n} von ${all}`,
    lost: 'Keine Verbindung',
    counterAway: 'Schalter nicht verbunden',
    closed: 'Raum geschlossen',
    over: 'Schicht zu Ende',
    taken:
      'Diesen Code benutzt gerade jemand anders. Verlass die Schicht und öffne den Schalter noch einmal.',
    powerCut: 'Stromausfall! Deine Taschenlampe folgt dem Finger oder der Maus.',
    /* The waiting room, before the first case */
    crew: {
      title: 'Warteraum',
      you: 'du',
      there: 'ist da',
      free: 'noch frei',
      standing: (n: number) =>
        n === 1 ? 'Jemand sucht noch einen Platz.' : `${n} Leute suchen noch einen Platz.`,
      text: 'Es geht los, sobald der Schalter den Ersten hereinruft.',
      counterSwapped:
        'Rollen getauscht: Du sitzt jetzt am Schalter. Die anderen kommen von selbst nach, den Code brauchen sie nicht.',
      deskSwapped: (who: DeskName) => `Rollen getauscht: Dein Platz ist jetzt ${who.the}`,
    },
    /* What the other desks see while the boss is at every desk */
    boss: {
      idle: 'Schnell, sieh beschäftigt aus!',
      button: 'Beschäftigt aussehen',
      busy: 'Er nickt zufrieden. Diktier dem Schalter etwas Amtliches.',
      caught: 'Erwischt! Du hast nur dagesessen.',
    },
  },
  waiting: {
    title: 'Gib diesen Code weiter',
    others: (desks: string[]) => `Außer dir gibt es: ${desks.join(', ')}.`,
    text: 'Die Uhr läuft erst, wenn du den Ersten hereinrufst. Wartet, bis alle auf ihrem Platz sind.',
    next: 'Der Nächste, bitte',
  },
  counter: {
    scene: 'Eine Gestalt am Schalter',
    form: 'Formular',
    quote: (t: string) => `„${t}“`,
    fields: {
      request: 'Antrag',
      name: 'Name',
      number: 'Wartenummer',
      age: 'Alter',
      species: 'Art des Wesens',
      signature: 'Unterschrift',
    },
    requestAnswer: 'weiß ich nicht mehr',
    speciesAnswer: 'geht Sie nichts an',
    years: (n: string | number) => `${n} Jahre`,
    signature: { blue: 'Unterschrift in Blau', red: 'Unterschrift in Rot' },
    stamp: 'Stempel',
    fee: 'Gebühr in Talern',
    paper: 'Papier für den Durchschlag',
    submit: 'Stempeln',
    incomplete: 'Es fehlt noch Stempel, Gebühr oder Papier.',
    wrong: [
      '',
      'Beschwerde! Eine Angabe war falsch.',
      'Beschwerde! Zwei Angaben waren falsch.',
      'Beschwerde! Alle drei Angaben waren falsch.',
    ],
    right: (request: string) => `Richtig gestempelt: ${request}.`,
    motto: {
      title: (motto: string) => `Motto der Schicht: ${motto}`,
      text: (who: DeskName) =>
        `Sag es weiter. ${who.The} kennt die Sonderregel, sie gilt für alle Fälle.`,
    },
    circulars: [
      (who: DeskName) => `Ein Rundschreiben ist da. Nur ${who.the} kann es öffnen.`,
      (who: DeskName) => `Es gibt zwei Rundschreiben. Nur ${who.the} kann sie öffnen.`,
    ],
    password: 'Kennwort',
    /* What somebody says first who was rejected earlier in the shift */
    grumbles: [
      'Ich schon wieder. Vorhin haben Sie mich abgelehnt, das merke ich mir!',
      'Abgelehnt! Mich! Und dann schicken Sie mir auch noch eine Mahnung. Also noch mal von vorn:',
      'Schauen Sie nicht so, Sie wissen genau, wer ich bin. Diesmal hören Sie mir gefälligst zu!',
    ],
  },
  fax: {
    title: 'Das Faxgerät brennt',
    text: (who: DeskName) =>
      `Erst löschen, dann stempeln. ${who.The} kennt die zwei Handgriffe und ihre Reihenfolge.`,
    label: 'Brennendes Faxgerät mit Lampe und Symbol',
    first: (grip: string) => `Erster Handgriff: ${grip}.`,
    worse: 'Es brennt mehr als vorher. Nochmal.',
    worseTimed: 'Es brennt mehr als vorher. 15 Sekunden verloren.',
  },
  faults: {
    powerCut: {
      title: 'Stromausfall',
      text: 'Nur deine Taschenlampe geht noch. Fahr damit über das Bild und such, wer da steht. Beim nächsten Fall ist das Licht wieder an.',
    },
    lunchBreak: {
      title: 'Mittagspause',
      text: 'Du hast den Mund voll. Sag nur „mhm“ für Ja und „mm-mm“ für Nein, bis die Zeit um ist. Die anderen müssen dich ausfragen.',
      label: 'Angebissenes Käsebrot',
      doneTitle: 'Runtergeschluckt',
      doneText: 'Du darfst wieder reden. Die Krümel auf dem Formular gehören jetzt zur Akte.',
    },
    blockedTube: {
      title: 'Die Rohrpost ist verstopft',
      text: (who: DeskName) =>
        `Das Formular steckt fest. ${who.The} hat unter „Störung“ auch einen Hebel. Zählt laut herunter und zieht beide gleichzeitig.`,
      label: 'Rohrpost, in der eine Akte feststeckt',
      pull: 'Hebel ziehen',
      question: (who: DeskName) =>
        `Welchen Druck zeigt der andere Hebel? ${who.The} kann es dir sagen.`,
      check: 'Prüfen',
      apart: 'Das war nicht gleichzeitig. Zählt noch einmal.',
      lost: ' 10 Sekunden verloren.',
      doneTitle: 'Die Rohrpost läuft wieder',
      together: 'Plopp! Das Formular ist da.',
      byItself:
        'Auch das war nicht gleichzeitig, aber das Formular hatte genug und kam von allein.',
    },
    intern: {
      title: 'Der Praktikant hat sortiert',
      text: (who: DeskName) =>
        `Alle Akten liegen bis zum Ende der Schicht nach Augenfarbe, und auf den Namen ist Kaffee. Sag ${who.toThe} Bescheid und schau genau hin: Welche Augenfarbe hat, wer da steht?`,
      stain: 'Kaffeefleck',
      reminder: 'Sag dazu, welche Augenfarbe du siehst.',
    },
    boss: {
      title: 'Der Chef geht durch',
      text: 'Gleich schaut er bei dir vorbei. Dann tippst du ohne Pause, bis er weg ist, und stempelst nichts. Warn die anderen, sie sollen dir etwas diktieren.',
      label: 'Der Chef mit Brille, Schnurrbart und Kaffeetasse',
      hereTitle: 'Der Chef ist da!',
      hereText: 'Tippen, tippen, tippen! Und nichts stempeln.',
      type: 'Tippen',
      letter:
        'Betreff: Ihr Betreff vom Betreff. Sehr geehrte Betreffende, betreffs des Betreffs teilen wir mit, dass wir mitteilen. ',
      caught: 'Erwischt! Er bleibt noch. Weitertippen!',
      givesUp: 'Er geht kopfschüttelnd weiter. Arbeit hat er hier keine gesehen.',
      lost: ' 10 Sekunden verloren.',
      doneTitle: 'Der Chef ist weg',
      doneText: 'Er war beeindruckt. Ihr dürft wieder arbeiten.',
      doneLate: 'Von dir war er beeindruckt, von den anderen nicht. Ihr dürft wieder arbeiten.',
      /* With connected devices: how many of the other desks were too late */
      late: (n: number) =>
        n === 1
          ? 'An einem anderen Platz hat er jemanden beim Nichtstun erwischt.'
          : `An ${n} anderen Plätzen hat er jemanden beim Nichtstun erwischt.`,
      lateLost: (s: number) => ` ${s} Sekunden verloren.`,
    },
  },
  quirks: {
    price: (s: number) => ` (${s} Sekunden)`,
    vampire: {
      title: 'Sonnenaufgang in',
      text: 'Bis dahin muss gestempelt sein, sonst zerfällt der Antragsteller.',
      noClockTitle: 'Die Vorhänge sind zu',
      noClockText: 'Ohne Uhr geht auch die Sonne nicht auf. Lasst euch Zeit.',
      ashesTitle: 'Nur noch Asche',
      ashesText:
        'Die Sonne war schneller. Das gibt eine Beschwerde. Der Antrag gilt trotzdem weiter, und Zeitdruck macht er jetzt keinen mehr.',
      unharmedTitle: 'Die Sonne ist aufgegangen',
      unharmedText: 'Er steht immer noch da und zerfällt kein bisschen. Seltsam für einen Vampir.',
    },
    ghost: {
      fading: 'Das Formular verblasst',
      empty: 'Das Formular ist leer',
      text: 'Gib das Formular schnell durch. Wer zuhört, schreibt am besten mit.',
      refill: 'Neu ausfüllen lassen',
    },
    robot: {
      title: 'Antwortet nur mit Ja und Nein',
      text: (n: number) =>
        `Drei Fragen, dann überhitzt er. Klärt vorher gemeinsam, was ihr wirklich wissen müsst. Noch ${n} übrig.`,
      error: 'FEHLER 17',
      yes: 'JA',
      no: 'NEIN',
      restart: 'Neustart für drei weitere Fragen',
      questions: {
        old: 'Sind Sie 100 Jahre oder älter?',
        signed: 'Haben Sie unterschrieben?',
        signedRed: 'Haben Sie rot unterschrieben?',
        evenNumber: 'Ist Ihre Wartenummer gerade?',
        byThree: 'Ist Ihre Wartenummer durch 3 teilbar?',
      },
    },
    witch: {
      title: 'Die Stempel sind verflucht',
      text: (who: DeskName) =>
        `Auf den Stempeln stehen jetzt andere Wörter. ${who.The} weiß, welches wofür steht.`,
      words: ['Krötenschleim', 'Krötenbein', 'Krötenstein'],
    },
    dwarf: {
      title: 'Da steht jemand hinter der Theke',
      text: (who: DeskName) =>
        `Man sieht kaum etwas. Beschreib ${who.toThe}, was herausschaut. Dort steht, welcher Hocker passt.`,
      doneTitle: 'Jetzt sieht man etwas',
      stools: ['Dreibein', 'Klapptritt', 'Melkschemel', 'Bierkasten'],
      fits: (stool: string) => `${stool} passt.`,
      wobbles: (stool: string) => `${stool} wackelt, er steigt wieder ab.`,
      lost: ' 10 Sekunden verloren.',
    },
    alien: {
      title: 'Fremde Zahlen',
      text: (who: DeskName) =>
        `Jedes Zeichen ist eine Ziffer. Beschreib sie ${who.toThe}. Dort gibt es ein Wörterbuch.`,
      sign: 'Fremdes Zeichen',
    },
    dragon: {
      title: 'Löcher im Formular',
      text: (who: DeskName) =>
        `Er musste niesen. Buchstabier ${who.toThe} den Namen und sag die Löcher mit an. Jedes Loch war ein Buchstabe.`,
      hole: 'Brandloch',
    },
    troll: {
      title: 'Zwei Köpfe, zwei Meinungen',
      text: (who: DeskName) =>
        `Einer der beiden lügt, bei Alter und Unterschrift. Beschreib ${who.toThe} beide Köpfe. Dort steht, welcher ehrlich ist.`,
      heads: ['links', 'rechts'],
      unsigned: 'nichts',
      marks: {
        noseRing: 'Nasenring',
        eyePatch: 'Augenklappe',
        plaster: 'Pflaster auf der Wange',
        monocle: 'Monokel',
      },
    },
    medusa: {
      title: 'Alles in Spiegelschrift',
      text: 'Direkt hinsehen wäre ungesund, deshalb gibt es alles nur im Spiegel. Lies von rechts nach links und buchstabier den Namen besonders langsam.',
    },
    mermaid: {
      title: 'Die Wanne ist leer in',
      text: (who: DeskName) =>
        `Sie ist undicht. Beschreib ${who.toThe}, was darin schwimmt. Dort steht, mit welchem Wasser du nachfüllst.`,
      emptyTitle: 'Die Wanne ist leer',
      emptyText: (who: DeskName) =>
        `Auf dem Trockenen wird nicht gestempelt. Beschreib ${who.toThe}, was in der Wanne liegt, und füll das richtige Wasser nach.`,
      waters: ['Meerwasser', 'Regenwasser', 'Sprudelwasser', 'Leitungswasser'],
      fits: (water: string) =>
        `${water} ist genau richtig. Die Wanne ist wieder voll, aber immer noch undicht.`,
      wrong: (water: string) => `${water}? Davon bekommt sie Schuppen. Alles wieder raus.`,
      lost: ' 10 Sekunden verloren.',
    },
    werewolf: {
      title: 'Er frisst das Formular in',
      text: (who: DeskName) =>
        `Es sei denn, er bekommt das Richtige. Das hängt vom Mond im Fenster über der Tür ab. Beschreib ihn ${who.toThe}.`,
      treats: ['Knochen', 'Bürste', 'Ball'],
      fits: (treat: string) => `${treat} war richtig. Er wedelt.`,
      wrong: (treat: string) => `${treat} war falsch.`,
      calmTitle: 'Er ist jetzt ganz brav',
      eatenTitle: 'Er hat das Formular gefressen',
      eatenText: 'Lass ein neues ausfüllen. Hungrig ist er danach immer noch.',
      refill: 'Neues Formular',
    },
  },
  end: {
    stamp: { done: 'Feierabend', time: 'Amt geschlossen', complaints: 'Dienstaufsicht' },
    title: {
      done: 'Alle Fälle erledigt.',
      time: 'Die Zeit ist um.',
      complaints: 'Drei Beschwerden waren zu viel.',
    },
    solved: (n: number, all: number) => `Erledigt habt ihr ${n} von ${all} Fällen.`,
    used: (time: string, n: number) => `Gebraucht: ${time} Minuten, Beschwerden: ${n}.`,
    wanted: (name: string, request: string) => `${name} wollte: <b>${request}</b>.`,
    motto: ({ title, rule }: { title: string; rule: string }) =>
      `Motto der Schicht: <b>${title}</b>. ${rule}`,
    /* The tab at the connected desks */
    tab: 'Auswertung',
    review: 'Fall für Fall',
    case: (n: number, species: string) => `Fall ${n}: ${species}`,
    took: (time: string) => `${time} Minuten`,
    open: 'nicht erledigt',
    fault: (title: string) => `Störung: ${title}.`,
    fee: (n: number) => `${n} Taler`,
    correct: (answer: string) => `Richtig: <b>${answer}</b>`,
    cameBack: (n: number) =>
      `Wurde schon bei Fall ${n} abgelehnt und hatte deshalb eine Mahnung mehr als in der Akte.`,
    shapeshifter: (as: string) => `Hat sich als ${as} ausgegeben.`,
    mistakes: {
      answer: (parts: string) => `Falsch gestempelt: ${parts}`,
      grips: 'Falsche Handgriffe am Faxgerät',
      stool: (stool: string) => `Falscher Hocker: ${stool}`,
      water: (water: string) => `Falsches Wasser: ${water}`,
      treat: (treat: string) => `Formular gefressen, falsch war: ${treat}`,
      ashes: 'Zu Asche zerfallen',
      tube: 'Hebel der Rohrpost nicht gleichzeitig gezogen',
      boss: 'Vom Chef erwischt',
      seal: (seal: string) => `Falsches Siegel: ${seal}`,
      recall: 'Formular ohne Siegel zurückgeholt',
      late: (n: number) =>
        n === 1 ? 'Ein Platz vom Chef erwischt' : `${n} Plätze vom Chef erwischt`,
    },
    noMistakes: 'Keine Fehler.',
    swap: 'Tauscht für die nächste Schicht die Rollen. Vorschriften, Gebühren und Akten sind dann neu.',
    /* With connected devices. The first one sits at the counter next, the second one is for this device. */
    swapRoles: 'Nächste Schicht mit getauschten Rollen',
    swapText: (counter: DeskName, own: DeskName) =>
      `Startet für alle zugleich. ${counter.The} wechselt an den Schalter, dein Platz ist dann ${own.the}.`,
    swapSoon:
      'Der Schalter kann die nächste Schicht mit getauschten Rollen für alle starten. Dann geht es hier von selbst weiter.',
    again: 'Nochmal am Schalter',
    home: 'Zur Rollenwahl',
  },
  certificate: {
    heading: 'Dienstzeugnis',
    file: 'dienstzeugnis.png',
    share: 'Zeugnis teilen',
    save: 'Zeugnis speichern',
    reference: (code: string, date: string) => `Aktenzeichen ${code}, ${date}`,
    gradeLabel: 'Das Team führt ab sofort den Titel',
    /* From the best to the worst grade, each with a few titles to choose from */
    grades: [
      {
        mark: '1',
        name: 'sehr gut',
        sentence: 'Das Team hat alle Aufgaben stets zu unserer vollsten Zufriedenheit erledigt.',
        titles: ['Oberste Stempelinstanz', 'Lebende Dienstvorschrift', 'Legende der Registratur'],
      },
      {
        mark: '2',
        name: 'gut',
        sentence: 'Das Team hat alle Aufgaben stets zu unserer vollen Zufriedenheit erledigt.',
        titles: [
          'Stempelkraft mit Auszeichnung',
          'Beinahe unfehlbare Amtsperson',
          'Fachkraft für Aktenflüstern',
        ],
      },
      {
        mark: '3',
        name: 'befriedigend',
        sentence: 'Das Team hat alle Aufgaben zu unserer vollen Zufriedenheit erledigt.',
        titles: [
          'Solide Stempelkraft',
          'Fachkraft für Dienst nach Vorschrift',
          'Geprüfte Kaffeepausenaufsicht',
        ],
      },
      {
        mark: '4',
        name: 'ausreichend',
        sentence: 'Das Team hat alle Aufgaben erledigt. Zur Zufriedenheit äußern wir uns nicht.',
        titles: [
          'Stempelkraft auf Probe',
          'Aushilfe mit Stempelerlaubnis',
          'Fachkraft für kreative Vorschriftenauslegung',
        ],
      },
      {
        mark: '5',
        name: 'mangelhaft',
        sentence:
          'Das Team hat sich im Großen und Ganzen bemüht, unseren Erwartungen zu entsprechen.',
        titles: [
          'Stempelkraft unter Aufsicht',
          'Vertretung der Zimmerpflanze',
          'Leitung der Warteschlange',
        ],
      },
      {
        mark: '6',
        name: 'ungenügend',
        sentence: 'Das Team war gesellig und stets pünktlich in der Mittagspause.',
        titles: [
          'Sicherheitsrisiko mit Stempel',
          'Ehrengast in Zimmer\u00a0404',
          'Dauerleihgabe ans Fundbüro',
        ],
      },
    ],
    remarkLabel: 'Besondere Bemerkung',
    /* About the worst thing that happened */
    remarks: {
      ashes: 'Ein Antragsteller musste zusammengekehrt werden.',
      treat: 'Ein Formular wurde gefressen. Es soll geschmeckt haben.',
      boss: 'Der Chef hat das Team beim Nichtstun erwischt.',
      late: 'Der Schalter hat getippt, der Rest des Amtes hat zugesehen.',
      tube: 'Beim Herunterzählen kam jeder auf eine andere Zahl.',
      recall: 'Ein Formular hat nie ein Siegel gesehen.',
      seal: 'Ein Formular trug kurz das Siegel einer fremden Behörde.',
      grips: 'Das Faxgerät spricht nicht mehr mit dem Team.',
      water: 'Über die Wasserqualität liegt eine Beschwerde vor.',
      stool: 'Der Hocker wackelt bis heute.',
      answer: 'Der Stempel war zeitweise schneller als die Vorschrift.',
      none: 'Kein einziger Fehler. Die Dienstaufsicht ist misstrauisch.',
    },
    cases: (n: number, all: number) => `Fälle: ${n} von ${all}`,
    complaints: (n: number) => `Beschwerden: ${n}`,
    witnessLabel: 'Bezeugt von',
    witness: (name: string, species: string) => `${name}, ${species}`,
    /* Read out instead of the picture */
    alt: (mark: string, grade: string, title: string, sentence: string, remark: string) =>
      `Dienstzeugnis mit der Note ${mark}, ${grade}. Titel: ${title}. ${sentence} ${remark}`,
  },
  /* Störungen, die bei verbundenen Geräten einen einzelnen Platz treffen */
  /* Forms that need a seal from another desk, while the devices are connected */
  post: {
    title: 'Dieses Formular braucht ein Siegel',
    text: (who: DeskName) =>
      `Schick es mit der Rohrpost weg. Lass dir von ${who.toThe} vorlesen, für welches Referat es ist, und beschreib das Siegel dazu. Solange es weg ist, siehst du nicht, was darauf steht.`,
    send: (who: DeskName) => `${who.toThe[0]!.toUpperCase()}${who.toThe.slice(1)} schicken`,
    awayTitle: 'Das Formular ist unterwegs',
    awayText: (who: DeskName) =>
      `Lass dir von ${who.toThe} das Referat vorlesen und beschreib das Siegel dazu.`,
    recall: 'Ohne Siegel zurückholen',
    /* They sound alike in every language */
    offices: ['Ablage', 'Auflage', 'Anlage', 'Umlage'],
    animals: ['Schnecke', 'Ente'],
    seal: (animal: string, left: boolean, crown: boolean) =>
      `${animal} ${crown ? 'mit' : 'ohne'} Krone, schaut nach ${left ? 'links' : 'rechts'}`,
    wrong: (seal: string) => `Falsches Siegel: ${seal}. Schick das Formular noch einmal los.`,
    lost: ' 10 Sekunden verloren.',
    doneTitle: 'Das Formular ist zurück',
    right: 'Plopp! Das Siegel stimmt.',
    recalled: 'Ohne Siegel. Hoffentlich fragt keiner nach.',
    nobody: 'Am anderen Ende sitzt gerade keiner. Heute geht es auch ohne Siegel.',
    /* At the desk that has the form */
    deskTitle: 'Rohrpost vom Schalter',
    deskText:
      'Lies dem Schalter vor, für welches Referat das Formular ist. Er beschreibt dir das Siegel dazu.',
    again: 'Das Siegel war falsch.',
    slip: 'Zu siegeln für das Referat',
    choose: 'Welches Siegel nimmst du?',
    sendBack: 'Zurückschicken',
    sent: 'Und ab durch die Röhre, zurück zum Schalter.',
  },
  stations: {
    counter: { name: 'Schalter', the: 'der Schalter', The: 'Der Schalter', toThe: 'dem Schalter' },
    jammedDrawer: {
      title: 'Im Archiv klemmt eine Schublade',
      own: (who: DeskName) =>
        `Du kommst nicht an deine Akten. ${who.The} hat die Schlüsselliste. Unter „Akten“ siehst du, was auf dem Schloss steht.`,
      others: (who: DeskName) =>
        `An die Akten kommt gerade keiner. ${who.The} hat die Schlüsselliste.`,
      lock: 'Die Schublade klemmt',
    },
    jammedLocker: {
      title: 'Beim Hausmeister klemmt der Spind',
      own: (who: DeskName) =>
        `Du kommst nicht an die Rundschreiben. ${who.The} hat die Schlüsselliste. Unter „Rundschreiben“ siehst du, was auf dem Schloss steht.`,
      others: (who: DeskName) =>
        `An die Rundschreiben kommt gerade keiner. ${who.The} hat die Schlüsselliste.`,
      lock: 'Der Spind klemmt',
    },
    tornFees: {
      title: 'Die Gebührentabelle ist zerrissen',
      own: (who: DeskName) =>
        `Unter „Gebühr“ fehlt ein Stück der Tabelle. ${who.The} hat es gefunden. Sag, was du an der Risskante siehst.`,
      others: (who: DeskName) => `Der Kasse fehlt ein Stück davon. ${who.The} hat es gefunden.`,
      help: (who: DeskName) =>
        `Das fehlende Stück liegt bei dir, aber ohne die Namen der Wesen. Frag, welcher Fleck an der Risskante ist, und sag ${who.toThe} die Taler dazu.`,
      head: ['Fleck an der Kante', 'Taler'],
    },
    keyHelp: (who: DeskName) =>
      `Du hast die Schlüsselliste. Lass dir von ${who.toThe} sagen, was auf dem Schloss steht, und hör genau hin.`,
    keyHead: ['Auf dem Schloss', 'Schlüssel'],
    keys: ['Herz', 'Stern', 'Kleeblatt', 'Brezel'],
    lockText: 'Auf dem Schloss steht:',
    keyText: 'Welchen Schlüssel nimmst du?',
    stuck: 'Falscher Schlüssel. Er steckt fest, und du ruckelst ein paar Sekunden daran.',
    marks: ['Kaffeefleck', 'Teefleck', 'Fettfleck', 'Tintenfleck'],
    torn: (mark: string) => `abgerissen, ${mark}`,
  },
  archive: {
    choose: {
      title: 'Welcher Platz ist deiner?',
      text: (n: Players) =>
        `Ihr spielt zu ${{ 2: 'zweit', 3: 'dritt', 4: 'viert' }[n]}. Sprecht euch ab, jeden Platz gibt es nur einmal.`,
      /* With connected devices */
      taken: 'Schon vergeben',
      occupied: 'Da war jemand schneller. Such dir einen anderen Platz aus.',
      full: 'Alle Plätze sind vergeben. Sobald einer frei wird, kannst du ihn nehmen.',
    },
    /* On a phone, opens the tabs that do not fit into the bar */
    more: 'Mehr',
    tabs: {
      steps: 'Ablauf',
      motto: 'Motto',
      rules: 'Vorschriften',
      files: 'Akten',
      fees: 'Gebühr',
      papers: 'Papier',
      fax: 'Störung',
      circulars: 'Rundschreiben',
      quirks: 'Macken',
    },
    steps: {
      title: 'So wird ein Fall bearbeitet',
      motto:
        'Frag den Schalter zuerst nach dem Motto der Schicht und sag allen, welche Sonderregel damit gilt.',
      lists: {
        2: {
          archive: [
            'Lass dir vorlesen, was die Person erzählt, und finde heraus, welchen Antrag sie stellen will.',
            'Finde heraus, was für ein Wesen am Schalter steht.',
            'Lass dir den Namen buchstabieren und such die Akte.',
            'Bestimme Stempel, Gebühr und Papier.',
            'Wende geöffnete Rundschreiben an.',
            'Sag dem Schalter alle drei Ergebnisse.',
          ],
        },
        3: {
          archive: [
            'Lass dir vorlesen, was die Person erzählt, und finde heraus, welchen Antrag sie stellen will.',
            'Finde heraus, was für ein Wesen am Schalter steht.',
            'Lass dir den Namen buchstabieren und such die Akte.',
            'Sag der Kasse, welches Wesen es ist und wie viele Mahnungen es hat.',
            'Bestimme den Stempel und sag ihn der Kasse.',
          ],
          cashier: [
            'Hilf dem Schalter, wenn ein Wesen Ärger macht oder es eine Störung gibt.',
            'Frag das Archiv nach Wesen und Mahnungen, den Schalter nach Alter, Mitbringsel und Unterschrift.',
            'Bestimme Gebühr und Papier und lass dir vom Archiv den Stempel sagen.',
            'Wende geöffnete Rundschreiben auf alle drei Ergebnisse an.',
            'Sag dem Schalter alle drei Ergebnisse.',
          ],
        },
        4: {
          archive: [
            'Lass dir vorlesen, was die Person erzählt, und finde heraus, welchen Antrag sie stellen will.',
            'Finde heraus, was für ein Wesen am Schalter steht.',
            'Lass dir den Namen buchstabieren und such die Akte.',
            'Sag der Kasse, welches Wesen es ist und wie viele Mahnungen es hat.',
            'Bestimme den Stempel und sag ihn dem Hausmeister.',
          ],
          cashier: [
            'Frag das Archiv nach dem Wesen und seinen Mahnungen.',
            'Frag den Schalter nach Alter, Mitbringsel und Unterschrift.',
            'Bestimme Gebühr und Papier und sag beides dem Hausmeister.',
          ],
          caretaker: [
            'Hilf dem Schalter, wenn ein Wesen Ärger macht oder es eine Störung gibt.',
            'Öffne die Rundschreiben. Das Kennwort hat der Schalter.',
            'Lass dir vom Archiv den Stempel sagen, von der Kasse Gebühr und Papier.',
            'Wende die Rundschreiben auf alle drei Ergebnisse an.',
            'Sag dem Schalter alle drei Ergebnisse.',
          ],
        },
      },
      speciesTitle: 'Wesen erkennen',
      speciesText: 'Was die Wesen anstellen, steht unter Macken.',
      head: ['Wesen', 'Merkmale'],
    },
    motto: {
      title: 'Motto der Schicht',
      text: 'Welches heute gilt, sieht nur der Schalter. Die Sonderregel gilt für alle Fälle dieser Schicht.',
      head: ['Motto', 'Sonderregel'],
      order: 'Erst kommt das Motto, danach kommen die Rundschreiben.',
    },
    rules: {
      how: 'So liest du die Vorschriften',
      text: 'Die Leute sagen am Schalter nicht, wie ihr Antrag heißt. Wähl den, der zu ihrer Geschichte passt. Zu jedem gibt es einen ähnlichen, also achtet auf die Einzelheiten.',
      order:
        'Geh die Liste von oben nach unten durch. Die erste Zeile, die passt, gilt. In der nächsten Schicht können andere Vorschriften gelten, also verlass dich nicht auf dein Gedächtnis.',
    },
    files: {
      text: 'Achte auf die genaue Schreibweise.',
      again:
        'Wer heute schon abgelehnt wurde und noch einmal kommt, hat <b>eine Mahnung mehr</b>, als hier steht.',
      head: ['Name', 'Mahnungen', 'Hausverbot'],
      yes: 'ja',
      no: 'nein',
      sort: 'Der Praktikant hat sortiert',
      unsort: 'Doch nach Namen sortieren',
      sortedText:
        'Alles liegt jetzt nach Augenfarbe. Frag bei jedem Fall danach, denn die Namen auf den Formularen sind nicht mehr ganz zu lesen.',
      eyes: { blue: 'Blaue Augen', yellow: 'Gelbe Augen', red: 'Rote Augen' },
    },
    fees: {
      title: 'Gebühr nach Wesen',
      head: ['Wesen', 'Taler'],
      text: 'Die Stufen sind 0, 5, 13 und 40. Danach in dieser Reihenfolge:',
      list: [
        '100 Jahre oder älter: eine Stufe niedriger, 0 bleibt 0.',
        'Zwei oder mehr Mahnungen: eine Stufe höher, 40 bleibt 40.',
      ],
    },
    papers: {
      title: 'Papier nach Mitbringsel',
      head: ['Hat dabei', 'Papier'],
      text: 'Ausnahme: Bei roter Unterschrift immer <b>gelb</b>, egal was mitgebracht wurde.',
    },
    fax: {
      title: 'Wenn das Faxgerät brennt',
      text: 'Frag nach der Farbe der Lampe und dem Symbol auf der Anzeige.',
      head: ['Lampe', 'Symbol', 'Erst, dann'],
      then: ', dann ',
      blockedTube: 'Wenn die Rohrpost verstopft ist',
      blockedTubeText:
        'Zählt laut herunter und zieht gleichzeitig, du hier und der Schalter bei sich. Sag ihm danach, welchen Druck dein Hebel zeigt.',
      pull: 'Hebel ziehen',
      pressure: (n: number) => `Druck: <b>${n}</b>`,
      boss: 'Wenn der Chef durchgeht',
      bossText:
        'Dann muss der Schalter zehn Sekunden lang tippen und darf nicht stempeln. Wirk auch du beschäftigt und diktier ihm mit ernster Stimme irgendetwas Amtliches. Sind eure Geräte verbunden, steht er auch bei dir. Dann drück sofort den Knopf, sonst verliert ihr Zeit.',
      powerCut: 'Bei Stromausfall',
      powerCutText:
        'Der Schalter sieht nur, was gerade im Licht der Taschenlampe liegt. Frag einzeln nach Gesicht, Hut und Mitbringsel, und wenn nötig nach dem Kalender.',
      lunchBreak: 'Wenn der Schalter nur noch „mhm“ sagt',
      lunchBreakText:
        'Dann ist Mittagspause, und er hat 30 Sekunden lang den Mund voll. „Mhm“ heißt Ja, „mm-mm“ heißt Nein. Frag schon einmal ab, was damit geht: Ist es ein Geist? Trägt er einen Hut? Ist die Unterschrift rot?',
    },
    circulars: {
      title: 'Rundschreiben öffnen',
      text: 'Das Kennwort steht beim Schalter. Ein Rundschreiben gilt ab dem Fall, bei dem es eintrifft, bis zum Schluss.',
      password: 'Kennwort',
      open: 'Öffnen',
      unknown: 'Kennwort unbekannt. Prüft die Schreibweise und ob ihr denselben Schichtcode habt.',
      both: 'Geh sie von oben nach unten durch.',
    },
    quirks: {
      text: 'Fast jedes Wesen macht auf seine Art Ärger. Hier steht, wie du dem Schalter hilfst.',
      dwarf: 'Zwerg: der passende Hocker',
      dwarfText: 'Frag, was über die Theke schaut.',
      dwarfHead: ['Zu sehen', 'Hocker'],
      bald: 'Nur eine Glatze',
      witch: 'Hexe: verfluchte Stempel',
      witchHead: ['Auf dem Stempel steht', 'Er stempelt'],
      witchText:
        'Bestimm erst das Ergebnis samt Rundschreiben, dann sag dem Schalter das passende Wort.',
      alien: 'Alien: Wörterbuch der Zahlen',
      alienText: 'Eine Ziffer ist herausgerissen. Passt kein Zeichen, ist es die.',
      alienHead: ['Zeichen', 'Ziffer'],
      mermaid: 'Nixe: das richtige Wasser',
      mermaidText:
        'Die Wanne ist nach 60 Sekunden leer, auch nach dem Nachfüllen. Frag, was darin schwimmt.',
      mermaidHead: ['In der Wanne', 'Wasser'],
      floats: {
        duck: 'Gummiente',
        boat: 'Papierschiffchen',
        bottle: 'Flaschenpost',
        lily: 'Seerose',
      },
      werewolf: 'Werwolf: der Mond entscheidet',
      werewolfText:
        'Nach 45 Sekunden frisst er das Formular, beim falschen Gegenstand sofort. Frag, wie der Mond im Fenster über der Tür aussieht. Er bleibt die ganze Schicht gleich.',
      werewolfHead: ['Mond', 'Er will'],
      moons: {
        new: 'Neumond, ganz dunkel',
        waxing: 'Zunehmend, rechte Hälfte hell',
        full: 'Vollmond, ganz hell',
        waning: 'Abnehmend, linke Hälfte hell',
      },
      troll: 'Troll: der ehrliche Kopf',
      trollText:
        'Alter und Unterschrift gibt es doppelt, aber nur ein Kopf ist ehrlich. Lass dir beide beschreiben und geh die Liste von oben nach unten durch. Wer das erste Merkmal hat, das vorkommt, sagt die Wahrheit.',
      shapeshifter: 'Gestaltwandler: falscher Vampir, falsche Hexe',
      shapeshifterText:
        'Er macht alles nach, auch die Macke, aber ein Merkmal ist falsch. Frag bei jedem Vampir und jeder Hexe alle drei ab. Stimmt eines nicht, gelten Gebühr und Vorschriften für Gestaltwandler.',
      shapeshifterHead: ['Echt', 'Nur mit allen drei Merkmalen'],
      dragon: 'Drache: Löcher im Formular',
      dragonText:
        'Lass dir vom Namen jeden Buchstaben und jedes Loch ansagen. Ein Loch ist genau ein Buchstabe. Es passt immer nur eine Akte.',
      medusa: 'Medusa: Spiegelschrift',
      medusaText:
        'Das ganze Formular ist spiegelverkehrt. Lass dir den Namen buchstabieren und frag bei b und d, p und q lieber noch einmal nach.',
      robot: 'Roboter: nur Ja und Nein',
      robotText:
        'Der Schalter darf drei Fragen stellen, zu Alter, Unterschrift und Wartenummer. Drei reichen immer, wenn ihr vorher klärt, worauf es ankommt.',
      ghost: 'Geist: verblassendes Formular',
      ghostText:
        'Nach 20 Sekunden ist es leer. Schreibt Name, Alter, Wartenummer und Unterschrift sofort mit.',
      vampire: 'Vampir: Sonnenaufgang',
      vampireText:
        'Ihr habt 90 Sekunden, danach gibt es eine Beschwerde. Am besten sucht ihr zuerst die Akte.',
    },
  },
  desks: {
    archive: { name: 'Archiv', the: 'das Archiv', The: 'Das Archiv', toThe: 'dem Archiv' },
    cashier: { name: 'Kasse', the: 'die Kasse', The: 'Die Kasse', toThe: 'der Kasse' },
    caretaker: {
      name: 'Hausmeister',
      the: 'der Hausmeister',
      The: 'Der Hausmeister',
      toThe: 'dem Hausmeister',
    },
  },
  stamps: ['Genehmigt', 'Abgelehnt', 'Zimmer 404'],
  papers: ['rosa', 'gelb', 'blau'],
  species: {
    vampire: ['Vampir', 'Sehr blass, spitze Eckzähne, hoher Kragen'],
    ghost: ['Geist', 'Weißes Laken, keine Füße, leicht durchsichtig'],
    robot: ['Roboter', 'Eckiger Kopf, Nieten, Gitter statt Mund'],
    witch: ['Hexe', 'Grüne Haut mit dunklen Flecken, lange Nase, Warze'],
    dwarf: ['Zwerg', 'Kaum über der Theke, manchmal gar nicht zu sehen, riesiger Bart'],
    alien: ['Alien', 'Violett, drei Augen'],
    dragon: ['Drache', 'Türkise Schuppen, Hörner, Rauchwölkchen'],
    troll: ['Troll', 'Zwei Köpfe auf einem Körper'],
    shapeshifter: [
      'Gestaltwandler',
      'Grau und glatt wie Knete, oder ein Vampir oder eine Hexe mit einem falschen Merkmal',
    ],
    medusa: ['Medusa', 'Schlangen statt Haare, nur im Spiegel zu sehen'],
    mermaid: ['Nixe', 'Sitzt mit Fischschwanz in einer Badewanne'],
    werewolf: ['Werwolf', 'Braunes Fell, spitze Ohren, Schnauze'],
  } satisfies Record<Species, [name: string, looks: string]>,
  hats: { none: 'ohne', topHat: 'Zylinder', hardHat: 'Bauhelm', flowers: 'Blumenkranz' },
  items: { umbrella: 'Regenschirm', chicken: 'Huhn', suitcase: 'Koffer', plant: 'Topfpflanze' },
  /* As short as on the calendar at the counter */
  days: { monday: 'Mo', tuesday: 'Di', wednesday: 'Mi', thursday: 'Do', friday: 'Fr' },
  lamps: { red: 'rot', white: 'weiß', blue: 'blau' },
  symbols: { snail: 'Schnecke', pretzel: 'Brezel', anchor: 'Anker' },
  grips: ['Stecker ziehen', 'Gut zureden', 'Papier füttern', 'Dagegen treten'],
  /* Groups of three that sound alike. A shift uses five of the groups. */
  names: [
    ['Ottokar Meier', 'Ottokar Maier', 'Ottokar Meyer'],
    ['Wilma Schmitt', 'Wilma Schmidt', 'Wilma Schmied'],
    ['Kunibert Raabe', 'Kunibert Rabe', 'Kunibert Rahbe'],
    ['Gerda Stahl', 'Gerda Stal', 'Gerda Staal'],
    ['Philipp Huber', 'Philip Huber', 'Filip Huber'],
    ['Edeltraut Kohl', 'Edeltraud Kohl', 'Edeltraud Kool'],
    ['Adelheid Fischer', 'Adelheit Fischer', 'Adelheid Vischer'],
    ['Albrecht Lorenz', 'Albrecht Lorentz', 'Albrecht Lohrenz'],
    ['Berthold Wolf', 'Bertold Wolf', 'Berthold Wolff'],
    ['Brunhilde Götz', 'Brunhilde Goetz', 'Brunhilde Götze'],
    ['Clemens Busch', 'Klemens Busch', 'Clemens Pusch'],
    ['Cornelia Schwarz', 'Cornelia Schwartz', 'Kornelia Schwarz'],
    ['Detlef Lehmann', 'Detlev Lehmann', 'Detlef Leemann'],
    ['Dorothea Kramer', 'Dorothea Cramer', 'Dorotea Kramer'],
    ['Eckhard Neumann', 'Eckhart Neumann', 'Eckart Neumann'],
    ['Frieda Köhler', 'Frida Köhler', 'Frieda Koehler'],
    ['Fritz Schröder', 'Fritz Schroeder', 'Fritz Schröter'],
    ['Günther Krüger', 'Günter Krüger', 'Günter Krueger'],
    ['Hannelore Walter', 'Hannelore Walther', 'Hanelore Walter'],
    ['Hartmut Lang', 'Hartmuth Lang', 'Hartmut Lange'],
    ['Ingo Brandt', 'Ingo Brand', 'Ingo Brant'],
    ['Irmgard Weiss', 'Irmgard Weis', 'Irmgart Weis'],
    ['Joachim Arndt', 'Joachim Arnt', 'Joachim Ahrendt'],
    ['Jutta Behrens', 'Jutta Berens', 'Juta Behrens'],
    ['Kasimir Seifert', 'Casimir Seifert', 'Kasimir Seiffert'],
    ['Lieselotte Kunze', 'Liselotte Kunze', 'Lieselotte Kuntze'],
    ['Lothar Böhm', 'Lotar Böhm', 'Lothar Boehm'],
    ['Manfred Herrmann', 'Manfred Hermann', 'Manfred Herman'],
    ['Mathilde Bauer', 'Matilde Bauer', 'Mathilde Baur'],
    ['Nathalie Simon', 'Natalie Simon', 'Nathalie Siemon'],
    ['Norbert Thiele', 'Norbert Tiele', 'Norbert Thile'],
    ['Ottilie Pohl', 'Otilie Pohl', 'Ottilie Pool'],
    ['Petronella Haase', 'Petronella Hase', 'Petronela Haase'],
    ['Roswitha Jansen', 'Roswitha Janssen', 'Roswita Jansen'],
    ['Rüdiger Schäfer', 'Rüdiger Schaefer', 'Rüdiger Schäffer'],
    ['Siegfried Schulz', 'Siegfried Schultz', 'Siegfried Schulze'],
    ['Sieglinde Vogt', 'Sieglinde Voigt', 'Sieglinde Voogt'],
    ['Thekla Franke', 'Tekla Franke', 'Thekla Francke'],
    ['Theodor Fuchs', 'Teodor Fuchs', 'Theodor Fux'],
    ['Ulrich Bayer', 'Ulrich Baier', 'Ulrich Beyer'],
    ['Ursula Winkler', 'Ursula Winckler', 'Ursula Winkeler'],
    ['Viktoria Engel', 'Victoria Engel', 'Viktoria Engl'],
    ['Volkmar Dietrich', 'Volkmar Dittrich', 'Volkmar Diedrich'],
    ['Walter Hofmann', 'Walter Hoffmann', 'Walther Hofmann'],
    ['Yannick Kurz', 'Yannik Kurz', 'Yannick Kurtz'],
    ['Yvonne Pfeiffer', 'Yvonne Pfeifer', 'Ivonne Pfeiffer'],
    ['Zacharias Moser', 'Zacharias Mooser', 'Zacharias Mohser'],
    ['Zita Roth', 'Zita Rot', 'Zitta Roth'],
    /* From here on they sound like the office or a fairy tale. Anyone can have any name, so it gives nothing away. */
    ['Graf Zahnstein', 'Graf Zahnstain', 'Graf Zahnsteyn'],
    ['Knut Knochenmeier', 'Knut Knochenmaier', 'Knut Knochenmayer'],
    ['Schnurzius Pfropf', 'Schnurzius Pfropp', 'Schnurzius Propf'],
    ['Adele von Aktendeckel', 'Adele von Aktendekel', 'Adele von Acktendeckel'],
    ['Balduin Moder', 'Balduin Mohder', 'Balduin Modder'],
    ['Hildegunde Stempel', 'Hildegunde Stämpel', 'Hildegunde Stempl'],
    ['Griselda Grusel', 'Griselda Gruhsel', 'Griselda Grussel'],
    ['Traugott Formular', 'Traugott Formulahr', 'Traugott Formulaar'],
    ['Isidor Siegellack', 'Isidor Siegelack', 'Isidor Sigellack'],
    ['Fridolin Spuk', 'Fridolin Spuck', 'Fridolin Spuhk'],
    ['Walpurga Krähenfuß', 'Walpurga Krehenfuß', 'Walpurga Krähenfuss'],
    ['Baron Blutwurst', 'Baron Bluthwurst', 'Baron Blutwurscht'],
    ['Eusebius Gruft', 'Eusebius Grufft', 'Eusebius Kruft'],
    ['Rosalinde Rostlaube', 'Rosalinde Rosstlaube', 'Rosalinde Rostlaupe'],
    ['Leopold Lindwurm', 'Leopold Lintwurm', 'Leopold Lindtwurm'],
    ['Tusnelda Tintenklecks', 'Tusnelda Tintenkleks', 'Tusnelda Tintenklex'],
    ['Kuno Kleingeld', 'Kuno Kleingelt', 'Kuno Kleingeldt'],
    ['Xaver Feierabend', 'Xaver Feyerabend', 'Xaver Feierabent'],
    ['Quirin Quengel', 'Quirin Quängel', 'Quirin Kwengel'],
    ['Ehrenfried Paragraf', 'Ehrenfried Paragraph', 'Ehrenfried Parragraf'],
  ],
  /* Only letters from A to Z, because they are typed in */
  passwords: [
    'TINTENFISCH',
    'KLAMMERAFFE',
    'AKTENSTAUB',
    'GUMMIBAUM',
    'STEMPELKISSEN',
    'LOCHERKONFETTI',
  ],
  mottos: {
    fullMoon: {
      title: 'Vollmond',
      rule: 'Die Nacht gehört ihnen: Vampire, Geister, Hexen und Werwölfe zahlen 0 Taler.',
    },
    openDay: {
      title: 'Tag der offenen Tür',
      rule: 'Heute wird niemand weggeschickt. Wo Abgelehnt herauskommt, wird Zimmer 404 gestempelt.',
    },
    inspection: {
      title: 'Betriebsprüfung',
      rule: 'Jede Mahnung zählt doppelt, beim Stempel und bei der Gebühr.',
    },
    savingsWeek: {
      title: 'Sparwoche',
      rule: 'Kein Extrapapier für rote Unterschriften. Beim Papier zählt immer das Mitbringsel.',
    },
    anniversary: {
      title: '100 Jahre Amt',
      rule: 'Zur Feier zahlt auch jeder unter 100 Jahren am Ende eine Stufe weniger, 0 bleibt 0.',
    },
  },
  circulars: {
    stampsSwapped:
      'Neue Stempelfarbe, alte Stempel: Genehmigt und Abgelehnt sind vertauscht. Wo Genehmigt herauskommt, wird Abgelehnt gestempelt, und umgekehrt.',
    coffeePrice: 'Der Kaffee ist teurer geworden. Jede Gebühr steigt um eine Stufe, 40 bleibt 40.',
    noPink: 'Rosa Papier ist aus. Wo rosa herauskommt, wird blau genommen.',
    no404: 'Zimmer 404 wurde nicht gefunden. Wer dorthin müsste, wird abgelehnt.',
    noYellow:
      'Gelbes Papier ist nur noch für die Chefetage. Wo gelb herauskommt, wird rosa genommen.',
    secondSignature:
      'Genehmigungen brauchen eine zweite Unterschrift, und die gibt es in Zimmer 404. Wo Genehmigt herauskommt, wird Zimmer 404 gestempelt.',
    plantsWelcome:
      'Topfpflanzen verbessern das Raumklima. Wer eine dabeihat, wird immer genehmigt.',
    sale: 'Gebührenschlussverkauf! Jede Gebühr sinkt um eine Stufe, 0 bleibt 0.',
    rejectionFee: 'Ablehnen macht Arbeit. Wer abgelehnt wird, zahlt eine Stufe mehr, 40 bleibt 40.',
    chickenFee:
      'Hühner gelten ab sofort als Begleitperson. Wer eins dabeihat, zahlt eine Stufe mehr, 40 bleibt 40.',
    blueWashed:
      'Das blaue Papier wurde zu heiß gewaschen. Wo blau herauskommt, wird rosa genommen.',
    approvedYellow:
      'Gute Nachrichten sollen leuchten. Wer genehmigt wird, bekommt immer gelbes Papier.',
    hatsOff:
      'Im Amt gelten Hüte, Helme und Kränze als abgenommen. Wer die Regeln nachschlägt, tut so, als hätte niemand etwas auf dem Kopf. Nur beim Hocker für den Zwerg zählt es weiter.',
    warningsExpired:
      'Alle Mahnungen sind verjährt. Bei den Regeln und bei der Gebühr zählt jede Akte, als stünden dort 0 Mahnungen.',
    joke: 'Das vorige Rundschreiben war ein Scherz der Poststelle. Es gilt ab sofort nicht mehr.',
  },
  requests: {
    coffinParking: {
      title: 'Nachtparkausweis für einen Sarg',
      stories: [
        'Ich stehe wirklich nur bis Sonnenaufgang da. Und das ist kein Auto, da liegt man drin.',
        'Mein Bett steht nachts zwischen zwei Kombis. Ich will nur, dass es da stehen bleiben darf.',
        'Er ist aus Eiche, zwei Meter lang, und tagsüber brauche ich den Platz nicht.',
      ],
      versions: [
        ['Hausverbot in der Akte', 'Vampir', 'Jünger als 100 Jahre', 'Alle anderen'],
        [
          'Hat einen Koffer dabei (will wohl länger bleiben)',
          'Vampir (hat einen Stellplatz in der Gruft)',
          'Rote Unterschrift',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          '100 Jahre oder älter (Stammparker)',
          'Mindestens zwei Mahnungen in der Akte (parkt in zweiter Reihe)',
          'Trägt Bauhelm (stellt das Schild selbst auf)',
          'Alle anderen',
        ],
      ],
    },
    coffinReturn: {
      title: 'Herausgabe eines abgeschleppten Sargs',
      stories: [
        'Gestern stand mein Bett noch zwischen zwei Kombis. Heute stehen da nur noch die Kombis.',
        'Ihre Leute haben ihn mitgenommen. Ich lag drin! Ich bin zu Fuß zurückgekommen.',
        'Eiche, zwei Meter lang, mit Kissen. Ich muss vor Sonnenaufgang wieder rein, wo steht er?',
      ],
      versions: [
        [
          'Mindestens zwei Mahnungen in der Akte',
          'Unterschrift fehlt',
          'Hat eine Topfpflanze dabei (Grabschmuck)',
          'Alle anderen',
        ],
        [
          'Vampir (muss ihn erst wiedererkennen)',
          'Hausverbot in der Akte',
          'Unterschrift fehlt (der Stift liegt noch im Sarg)',
          'Trägt Zylinder (das ist der Bestatter)',
          'Alle anderen',
        ],
        [
          'Hat einen Koffer dabei (hat lange genug daraus gelebt)',
          'Mindestens eine Mahnung in der Akte (erst zahlen)',
          '100 Jahre oder älter (hat die Abholfrist verschlafen)',
          'Alle anderen',
        ],
      ],
    },
    hauntingPermit: {
      title: 'Spukgenehmigung für Mietwohnungen',
      stories: [
        'Die neuen Mieter schreien immer so. Jetzt wollen sie es schriftlich, dass ich das darf.',
        'Ich rassle nur mit den Ketten, und das auch erst nach 22 Uhr. Dritter Stock, Altbau.',
        'Ich will nachts durch fremde Wände gehen, aber bitte ganz legal.',
      ],
      versions: [
        [
          'Geist ohne Unterschrift (kann keinen Stift halten)',
          'Unterschrift fehlt',
          'Trägt Zylinder',
          'Alle anderen',
        ],
        [
          'Geist (soll erst einmal Miete zahlen)',
          'Trägt Blumenkranz (erschreckt niemanden)',
          '100 Jahre oder älter (spukt schon länger, als es Mieter gibt)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Trägt keinen Hut (Spuken nur mit Kopfbedeckung)',
          'Rote Unterschrift (gruselig genug)',
          'Hausverbot in der Akte (käme durch die Wand trotzdem herein)',
          'Alle anderen',
        ],
      ],
    },
    hauntingComplaint: {
      title: 'Beschwerde über Spuk in Mietwohnungen',
      stories: [
        'Nachts geht jemand durch meine Wand. Ohne anzuklopfen.',
        'Über mir rasselt es ab 22 Uhr mit Ketten. Da wohnt seit 1890 keiner mehr.',
        'Meine Teller fliegen. Ich habe sie nicht geworfen, und ich will, dass das aufhört.',
      ],
      versions: [
        [
          'Geist (befangen)',
          '100 Jahre oder älter (hört ohnehin schlecht)',
          'Trägt Bauhelm (wegen der Teller)',
          'Alle anderen',
        ],
        [
          'Hat ein Huhn dabei (das war das Geräusch)',
          'Geist (zeigt sich selbst an)',
          'Unterschrift fehlt (zittert noch)',
          'Alle anderen',
        ],
        [
          'Hausverbot in der Akte',
          '100 Jahre oder älter (kannte den Geist noch persönlich)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
      ],
    },
    dragonUpstairs: {
      title: 'Drachenhaltung im dritten Stock',
      stories: [
        'Er ist stubenrein. Meistens. Nur die vielen Treppen runter schafft er es nicht immer.',
        'Haustiere sind erlaubt, von Flügeln stand da nichts. Er startet vom Balkon, unten erschrecken sich die Leute.',
        'Er braucht nur einen Balkon zum Starten, möglichst weit oben. Und einen Feuerlöscher.',
      ],
      versions: [
        [
          'Trägt Bauhelm (vorbildlich)',
          'Hat ein Huhn dabei (Lebendfutter)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Drache (zieht selbst ein)',
          'Trägt Bauhelm (gehört zur Baustelle im vierten Stock)',
          'Hat eine Topfpflanze dabei (brennt sofort)',
          'Alle anderen',
        ],
        [
          'Hat ein Huhn dabei (die beiden verstehen sich)',
          'Rote Unterschrift (sieht nach Bisswunde aus)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
      ],
    },
    dragonGroundFloor: {
      title: 'Drachenhaltung im Erdgeschoss',
      stories: [
        'Er geht durch die Terrassentür in den Garten. Also, seit gestern durch die Wand daneben.',
        'Treppen mag er nicht, da bleibt er mit den Flügeln hängen. Deshalb wohnen wir ganz unten.',
        'Die Post kommt nicht mehr. Er liegt direkt hinter der Haustür und raucht durch den Briefschlitz.',
      ],
      versions: [
        [
          'Hat ein Huhn dabei (Futter ist gesichert)',
          'Trägt Blumenkranz (Brandgefahr)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          'Drache (meint vielleicht sich selbst)',
          'Hat ein Huhn dabei (zu gefährlich für das Huhn)',
          'Hat einen Regenschirm dabei (hilft gegen Funken)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Trägt Blumenkranz (hat also einen Garten)',
          'Trägt keinen Hut (ist wohl schon verbrannt)',
          'Unterschrift fehlt (verkohlt)',
          'Alle anderen',
        ],
      ],
    },
    curseRenewal: {
      title: 'Verlängerung eines Nachbarschaftsfluchs',
      stories: [
        'Er mäht immer noch sonntags. Das vom letzten Jahr läuft jetzt aus, und es wirkt gerade so schön.',
        'Die Warzen gehen bei ihm schon zurück. Ich brauche noch mal zwölf Monate.',
        'Der von nebenan quakt seit gestern nicht mehr. Das muss weitergehen.',
      ],
      versions: [
        [
          'Hexe mit höchstens einer Mahnung',
          'Rote Unterschrift',
          'Hausverbot in der Akte',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          'Hexe (kann das selbst verlängern)',
          'Mindestens zwei Mahnungen in der Akte',
          'Hat ein Huhn dabei (das war einmal der Nachbar)',
          'Rote Unterschrift',
          'Alle anderen',
        ],
        [
          '100 Jahre oder älter (will das Ende noch erleben)',
          'Unterschrift fehlt',
          'Trägt Zylinder (flucht mit Stil)',
          'Alle anderen',
        ],
      ],
    },
    curseFirst: {
      title: 'Erstantrag auf einen Nachbarschaftsfluch',
      stories: [
        'Seit heute hat er eine Trompete. Bisher war ich immer nett.',
        'Er mäht sonntags. Ich dachte an Warzen, aber ich habe so etwas noch nie gemacht.',
        'Der von nebenan soll quaken. Geht das bis Freitag?',
      ],
      versions: [
        [
          'Hexe (darf das ohne Antrag)',
          'Rote Unterschrift (ist es ernst)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Hexe (endlich jemand vom Fach)',
          'Trägt Blumenkranz (viel zu nett)',
          'Hausverbot in der Akte',
          'Alle anderen',
        ],
        [
          'Rote Unterschrift (bitte nicht mit Blut)',
          'Hat eine Topfpflanze dabei (war das schon ein Nachbar?)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
      ],
    },
    gravityExemption: {
      title: 'Befreiung von der Schwerkraft',
      stories: [
        'Mir fällt ständig alles runter. Ich möchte da nicht mehr mitmachen, wenigstens werktags.',
        'Ich möchte an der Decke schlafen, aber ich komme immer wieder unten an.',
        'Seit Newton wird man ja zu allem gezwungen. Ich will da raus.',
      ],
      versions: [
        [
          'Hat einen Regenschirm dabei',
          'Geist oder Alien (schwebt schon)',
          '100 Jahre oder älter',
          'Alle anderen',
        ],
        [
          'Hat einen Koffer dabei (zieht wieder nach unten)',
          'Alien (ist es so gewohnt)',
          'Trägt keinen Hut (es kann keiner herunterfallen)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Drache (hat schon Flügel)',
          'Hat einen Regenschirm dabei (hat das aus einem Film)',
          'Unterschrift fehlt (der Stift ist heruntergefallen)',
          'Alle anderen',
        ],
      ],
    },
    gravityReturn: {
      title: 'Rückkehr zur Schwerkraft',
      stories: [
        'Ich klebe nachts an der Decke. Es war lustig, aber jetzt will ich wieder ins Bett.',
        'Meine Suppe bleibt nicht mehr im Teller. Früher ging das doch.',
        'Wenn ich hochspringe, komme ich nicht mehr runter. Machen Sie das bitte rückgängig.',
      ],
      versions: [
        [
          'Hat einen Koffer dabei (schwer genug)',
          'Roboter (zu teuer für den Boden)',
          'Trägt keinen Hut',
          'Alle anderen',
        ],
        [
          'Hat einen Koffer dabei (muss erst gewogen werden)',
          'Geist oder Alien (war noch nie richtig unten)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
        [
          'Trägt Bauhelm (ist auf die Landung vorbereitet)',
          'Hat ein Huhn dabei (das will oben bleiben)',
          '100 Jahre oder älter (Landung nur mit Attest)',
          'Alle anderen',
        ],
      ],
    },
    shadowExchange: {
      title: 'Umtausch eines Schattens',
      stories: [
        'Der hier läuft immer in die falsche Richtung. Haben Sie noch einen anderen?',
        'Er ist mir zu lang, vor allem abends. Den Kassenzettel habe ich nicht mehr.',
        'Er macht mir alles nach, auch das Peinliche. Ich will einen mit mehr Taktgefühl.',
      ],
      versions: [
        [
          'Vampir (hat gar keinen)',
          'Hat einen Koffer dabei (Schatten liegt bei)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
        [
          'Vampir (bekommt einen zum Üben)',
          'Trägt Zylinder (macht ihn selbst so lang)',
          'Jünger als 100 Jahre (hat noch Garantie)',
          'Alle anderen',
        ],
        [
          'Geist (war schon immer durchsichtig)',
          'Rote Unterschrift',
          'Hat einen Regenschirm dabei (macht sich selbst Schatten)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
      ],
    },
    shadowLoss: {
      title: 'Verlustmeldung für einen Schatten',
      stories: [
        'Mittags war er noch da, ganz klein, direkt an meinen Füßen. Jetzt ist der Boden leer.',
        'Ich stehe in der Sonne, und neben mir passiert nichts.',
        'Vielleicht ist er mit jemand anderem mitgegangen. Er ist dunkel und so groß wie ich, meistens.',
      ],
      versions: [
        [
          'Vampir (hatte nie einen)',
          'Trägt Zylinder (nachsehen, ob er darunter ist)',
          'Jünger als 100 Jahre',
          'Alle anderen',
        ],
        [
          'Vampir (netter Versuch)',
          'Hat einen Regenschirm dabei (soll ihn erst einmal zuklappen)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          'Gestaltwandler (welche Form hatte er denn?)',
          'Hat eine Topfpflanze dabei (hat alles gesehen)',
          'Mindestens zwei Mahnungen in der Akte (verliert ständig etwas)',
          'Unterschrift fehlt',
          'Alle anderen',
        ],
      ],
    },
    mondayAbolition: {
      title: 'Abschaffung des Montags',
      stories: [
        'Kaum habe ich mich vom Sonntag erholt, geht es schon wieder los. Der Tag danach muss weg.',
        'Sechs Tage pro Woche reichen völlig. Den einen, an dem alle so gucken wie Sie gerade, brauche ich nicht.',
        'Auf Sonntag könnte doch gleich Dienstag folgen. Das merkt keiner, und alle wären netter.',
      ],
      versions: [
        [
          'Heute ist Montag (steht auf dem Kalender am Schalter)',
          'Trägt Blumenkranz',
          'Roboter (merkt keinen Unterschied)',
          'Alle anderen (gilt ab Dienstag)',
        ],
        [
          'Heute ist Montag (steht auf dem Kalender am Schalter)',
          'Hat einen Koffer dabei (will nur länger verreisen)',
          '100 Jahre oder älter (hat schon Tausende überstanden)',
          'Alle anderen',
        ],
        [
          'Heute ist Freitag (steht auf dem Kalender am Schalter)',
          'Roboter (hat ihn schon gelöscht)',
          'Trägt Bauhelm (Abriss nur mit Gutachten)',
          'Alle anderen',
        ],
      ],
    },
    weekendExtension: {
      title: 'Verlängerung des Wochenendes',
      stories: [
        'Bis ich ausgeschlafen habe, ist es Sonntagabend. Zwei Tage sind zu kurz, ich brauche drei.',
        'Der Sonntag war gerade so schön. Kann man da hinten nicht noch etwas dranhängen?',
        'Ich will niemandem einen Tag wegnehmen. Ich will nur einen mehr, an dem ich nichts muss.',
      ],
      versions: [
        [
          'Heute ist Freitag (steht auf dem Kalender am Schalter)',
          'Hausverbot in der Akte',
          'Hat einen Koffer dabei (ist schon halb weg)',
          'Alle anderen',
        ],
        [
          'Heute ist Freitag (steht auf dem Kalender am Schalter)',
          'Vampir (der Sonntag hat ihm zu viel Sonne)',
          'Trägt Blumenkranz (sieht schon nach Sonntag aus)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Heute ist Montag (steht auf dem Kalender am Schalter)',
          'Hat einen Regenschirm dabei (am Wochenende regnet es sowieso)',
          'Jünger als 100 Jahre (hat noch genug Wochenenden vor sich)',
          'Alle anderen',
        ],
      ],
    },
    timeTravelPast: {
      title: 'Zeitreise in die Vergangenheit',
      stories: [
        'Ich habe 1987 den Herd angelassen. Ich müsste nur kurz hin und nachsehen.',
        'Meine Uroma hat das Kuchenrezept nie aufgeschrieben. Ich frage sie schnell, 1912 war sie noch gut zu Fuß.',
        'Gestern habe ich etwas Dummes gesagt. Ich möchte vorher da sein und mir den Mund zuhalten.',
      ],
      versions: [
        [
          'Troll (die Köpfe wollen in verschiedene Jahre)',
          '100 Jahre oder älter (war schon dort)',
          'Trägt Zylinder (fällt dort nicht auf)',
          'Unterschrift fehlt',
          'Alle anderen',
        ],
        [
          'Roboter (dort gibt es keine Steckdosen)',
          '100 Jahre oder älter (kennt sich dort aus)',
          'Hat ein Huhn dabei (war dort noch ein Dinosaurier)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Trägt Zylinder (kommt offenbar gerade von dort)',
          'Hat eine Topfpflanze dabei (war dort noch ein Samenkorn)',
          'Rote Unterschrift',
          'Alle anderen',
        ],
      ],
    },
    timeTravelFuture: {
      title: 'Zeitreise in die Zukunft',
      stories: [
        'Auf meinem Joghurt steht ein Datum. Ich will nachsehen, was an dem Tag passiert.',
        'Mein anderer Antrag dauert noch neun Jahre. Ich würde gern gleich dorthin, wo er fertig ist.',
        'Ich habe heute einen Baum gepflanzt und will in seinem Schatten sitzen. Am liebsten noch vor dem Abendessen.',
      ],
      versions: [
        [
          'Gestaltwandler (dort erkennt ihn keiner wieder)',
          '100 Jahre oder älter (hat Übung mit der Zeit)',
          'Hat eine Topfpflanze dabei (wer gießt sie so lange?)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
        [
          'Roboter (kommt von dort)',
          '100 Jahre oder älter (hat schon genug Zukunft hinter sich)',
          'Hat einen Koffer dabei (will wohl dort bleiben)',
          'Alle anderen',
        ],
        [
          'Hat eine Topfpflanze dabei (ist dort schon ein Baum)',
          'Mindestens zwei Mahnungen in der Akte (dort sind es noch mehr)',
          'Trägt keinen Hut (dort ist Hutpflicht)',
          'Alle anderen',
        ],
      ],
    },
    treasureBurial: {
      title: 'Vergraben eines Schatzes',
      stories: [
        'Zu Hause liegt zu viel Gold herum. Es soll unter die Erde, aber so, dass ich es wiederfinde.',
        'Ich brauche ein tiefes Loch im Stadtpark und jemanden, der nicht fragt, was hineinkommt.',
        'Die Karte mit dem Kreuz habe ich schon gezeichnet. Jetzt muss nur noch die Truhe an die Stelle.',
      ],
      versions: [
        [
          'Drache (legt sich lieber obendrauf)',
          'Hat ein Huhn dabei (scharrt alles wieder frei)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Zwerg (gräbt ihn gleich wieder aus)',
          'Hat ein Huhn dabei (verwischt die Spuren)',
          'Unterschrift fehlt',
          'Alle anderen',
        ],
        [
          'Drache (bewacht ihn selbst)',
          'Hat einen Koffer dabei (das ist die Beute)',
          'Trägt Bauhelm',
          'Wartenummer gerade',
          'Alle anderen',
        ],
      ],
    },
    treasureDig: {
      title: 'Ausgraben eines Schatzes',
      stories: [
        'Auf meiner Karte ist ein Kreuz, und genau da steht jetzt Ihr Parkhaus. Das müsste kurz weg.',
        'Mein Urgroßvater hat im Stadtpark eine Truhe gelassen. Ich habe seine Karte und einen Spaten.',
        'Es liegt seit Jahren unter der alten Eiche, einen Meter tief. Jetzt hätte ich es gern wieder.',
      ],
      versions: [
        [
          'Zwerg (gräbt ohnehin schon)',
          'Mindestens zwei Mahnungen in der Akte',
          'Trägt Bauhelm (vorschriftsmäßig)',
          'Alle anderen',
        ],
        [
          'Zwerg (findet sonst nicht mehr heraus)',
          'Hat ein Huhn dabei (scharrt kostenlos)',
          '100 Jahre oder älter (hat ihn wohl selbst vergraben)',
          'Alle anderen',
        ],
        [
          'Trägt Bauhelm (will wohl das ganze Parkhaus)',
          'Trägt Blumenkranz (das Blumenbeet ist nebenan)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
      ],
    },
    /* From here on only one species makes each request, so all three stories are in its voice */
    humanRecognition: {
      title: 'Anerkennung als Mensch',
      stories: [
        'Ich soll alle Ampeln anklicken. Alle Ampeln: angeklickt. Zutritt: trotzdem verweigert. Bitte schriftlich bestätigen, dass ich dazugehöre.',
        'Hobbys: Atmen, Wochenende, über das Wetter reden. Tarnung: 98 Prozent. Es fehlt nur noch der Ausweis.',
        'Gestern: ein Gefühl. Vermutlich Hunger. Bitte aus der Inventarliste streichen und ins Melderegister eintragen.',
      ],
      versions: [
        [
          'Trägt Zylinder (sieht doch ganz danach aus)',
          'Rote Unterschrift (das ist Öl)',
          '100 Jahre oder älter (so lange hält kein Akku)',
          'Alle anderen',
        ],
        [
          'Hat einen Schirm dabei (hat Angst vor Rost)',
          'Trägt keinen Hut',
          'Wartenummer durch 3 teilbar (hat das im Kopf ausgerechnet)',
          'Alle anderen',
        ],
        [
          'Hat ein Huhn dabei (hat ein Herz für Tiere)',
          'Mindestens eine Mahnung in der Akte',
          'Unterschrift fehlt (hat nur piep gesagt)',
          'Alle anderen',
        ],
      ],
    },
    applianceRecognition: {
      title: 'Anerkennung als Haushaltsgerät',
      stories: [
        'Der Toaster hat zwei Jahre Garantie. Ich: keine. Bitte mich in dieselbe Liste eintragen wie den Toaster.',
        'Miete für Bewohner: 900. Miete für Staubsauger: 0. Ich möchte ab sofort zu den Staubsaugern zählen.',
        'Im Büro soll ich Gefühle zeigen. Der Kühlschrank muss das nicht. Bitte mich dem Kühlschrank gleichstellen.',
      ],
      versions: [
        [
          'Hat eine Topfpflanze dabei (gießt sie jeden Tag pünktlich)',
          'Mindestens zwei Mahnungen in der Akte (da erlischt die Garantie)',
          '100 Jahre oder älter (gehört ins Museum)',
          'Alle anderen',
        ],
        [
          'Trägt keinen Hut (passt so in den Küchenschrank)',
          'Hausverbot in der Akte',
          'Rote Unterschrift (läuft aus)',
          'Alle anderen',
        ],
        [
          'Hat einen Koffer dabei (ist wohl ein Reisegerät)',
          '100 Jahre oder älter (damals wurde noch für die Ewigkeit gebaut)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
      ],
    },
    saucerLanding: {
      title: 'Landeerlaubnis für eine Untertasse',
      stories: [
        'Meine Frau kreist seit Dienstag über Ihrem Dach. Sie fragt, wo sie parken darf. Sie fragt inzwischen recht laut.',
        'Beim letzten Mal habe ich ein Maisfeld genommen, da gab es Ärger. Diesmal komme ich von oben und frage vorher.',
        'Meine Eltern kommen zu Besuch, 40 Lichtjahre am Stück. Sie sind gleich da und brauchen einen runden Platz zum Aufsetzen.',
      ],
      versions: [
        [
          'Hat einen Schirm dabei (versperrt die Sicht nach oben)',
          'Trägt Bauhelm (kann selbst einweisen)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          'Heute ist Montag (da ist der Hof voll)',
          'Hat ein Huhn dabei (hat den Hühnerhof schon gefunden)',
          'Mindestens zwei Mahnungen in der Akte',
          'Alle anderen',
        ],
        [
          'Hat einen Koffer dabei (bleibt länger)',
          '100 Jahre oder älter (der Führerschein ist abgelaufen)',
          'Unterschrift fehlt',
          'Alle anderen',
        ],
      ],
    },
    saucerLaunch: {
      title: 'Starterlaubnis für eine Untertasse',
      stories: [
        'Ich stehe seit Wochen auf Ihrem Maisfeld und möchte nach Hause. Es wird beim Abheben kurz sehr hell, ist das erlaubt?',
        'Der Urlaub ist vorbei, die Kühe sind wieder ausgeladen. Jetzt müsste nur noch jemand den Himmel frei machen.',
        'Mein Fahrzeug ist rund, blinkt und steht im Vorgarten. Die Nachbarn möchten, dass es verschwindet. Ich auch, nach oben.',
      ],
      versions: [
        [
          'Hat einen Koffer dabei (hat schon gepackt)',
          'Heute ist Freitag (da ist Reiseverkehr)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
        [
          'Hat eine Topfpflanze dabei (Pflanzen bleiben auf der Erde)',
          'Trägt Blumenkranz (muss sich erst verabschieden)',
          'Rote Unterschrift (es eilt)',
          'Alle anderen',
        ],
        [
          'Hat ein Huhn dabei (das wird doch eine Entführung)',
          'Hausverbot in der Akte (Hauptsache weg)',
          'Mindestens eine Mahnung in der Akte (erst die Strafzettel bezahlen)',
          'Alle anderen',
        ],
      ],
    },
    tollIntroduction: {
      title: 'Erhebung von Brückenzoll',
      stories: [
        'Seit Jahren laufen alle umsonst über unsere Brücke. Er sagt, das ist nett. Ich sage, damit ist jetzt Schluss.',
        'Wir haben ein Schild gemalt: eine Münze pro Nase. Er hat es gehalten, ich habe geschrieben. Dürfen wir es aufhängen?',
        'Bisher haben wir unter der Brücke nur gebrüllt. Das bringt nichts ein. Ab morgen möchten wir auch kassieren.',
      ],
      versions: [
        [
          '100 Jahre oder älter (das ist Gewohnheitsrecht)',
          'Trägt Zylinder (sieht nach Finanzamt aus)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Hat einen Koffer dabei (für die Münzen)',
          'Hausverbot in der Akte',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          'Trägt Bauhelm (die Brücke ist noch gar nicht fertig)',
          'Unterschrift fehlt (beide wollten den Stift)',
          'Hat ein Huhn dabei (will nur auf die andere Seite)',
          'Alle anderen',
        ],
      ],
    },
    tollIncrease: {
      title: 'Erhöhung von Brückenzoll',
      stories: [
        'Eine Münze pro Nase, das war 1820 viel Geld. Heute kriegen wir dafür nicht mal eine Ziege. Wir brauchen zwei.',
        'Wir teilen uns, was die Leute an der Brücke zahlen. Bei einer Münze geht das nicht auf, und dann gibt es Streit.',
        'Alle zahlen brav an unserer Brücke. Er meint, das reicht. Ich meine, die haben noch mehr in der Tasche.',
      ],
      versions: [
        [
          'Hat einen Schirm dabei (erst muss das Brückendach geprüft werden)',
          'Mindestens zwei Mahnungen in der Akte',
          'Trägt keinen Hut (das Geld reicht nicht mal für einen Hut)',
          'Alle anderen',
        ],
        [
          'Heute ist Freitag (da wollen alle nach Hause)',
          '100 Jahre oder älter (früher ging es doch auch)',
          'Trägt Bauhelm',
          'Alle anderen',
        ],
        [
          'Hat ein Huhn dabei (nimmt auch Eier)',
          'Wartenummer durch 3 teilbar',
          'Hausverbot in der Akte',
          'Alle anderen',
        ],
      ],
    },
    statueInstallation: {
      title: 'Aufstellung einer Statue im Park',
      stories: [
        'Der Postbote hat nur kurz aufgeschaut. Jetzt steht er in meinem Flur im Weg. Zwischen den Rosen käme er besser zur Geltung.',
        'Ich habe wieder jemanden aus Stein übrig, sehr lebensecht. Er schaut etwas erschrocken, aber neben dem Brunnen fällt das nicht auf.',
        'Mein Wohnzimmer ist voll, seit ich zur Feier geladen habe. Zwölf Gäste, alles Marmor. Einen würde ich gern draußen hinstellen.',
      ],
      versions: [
        [
          'Hat eine Topfpflanze dabei (kommt gleich daneben)',
          'Trägt Bauhelm (muss erst das Fundament anmelden)',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Rote Unterschrift',
          '100 Jahre oder älter (gilt als antik)',
          'Hat einen Koffer dabei (ist da noch jemand drin?)',
          'Alle anderen',
        ],
        [
          'Hausverbot in der Akte',
          'Trägt Zylinder (fördert die Kunst)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
      ],
    },
    statueRemoval: {
      title: 'Entfernung einer Statue aus dem Park',
      stories: [
        'Der Marmorherr neben dem Brunnen war mein Zahnarzt. Ich habe morgen einen Termin und müsste ihn mitnehmen.',
        'Zwischen den Rosen steht jemand, der mich so vorwurfsvoll ansieht. Ich kann da nicht mehr spazieren gehen. Er muss weg.',
        'Das am Ententeich ist keine Kunst, das ist mein Onkel. Er hat lange genug im Regen gestanden, ich hole ihn heim.',
      ],
      versions: [
        [
          'Trägt Bauhelm (packt selbst mit an)',
          'Hat einen Koffer dabei (da passt sie nie hinein)',
          'Unterschrift fehlt',
          'Alle anderen',
        ],
        [
          '100 Jahre oder älter (Denkmalschutz)',
          'Trägt Blumenkranz (legt Ersatz hin)',
          'Mindestens zwei Mahnungen in der Akte',
          'Alle anderen',
        ],
        [
          'Hat ein Huhn dabei (es sitzt schon auf ihrem Kopf)',
          'Hat eine Topfpflanze dabei (das macht das Gartenamt)',
          'Rote Unterschrift',
          'Alle anderen',
        ],
      ],
    },
    bathingPermit: {
      title: 'Badeerlaubnis für den Stadtsee',
      stories: [
        'Meine Wanne ist mir zu eng. Hinter dem Rathaus ist so viel Wasser, und keiner lässt mich hinein.',
        'Der Bademeister pfeift jedes Mal, wenn ich untertauche. Nach zwei Stunden wird er nervös. Ich brauche etwas Schriftliches für ihn.',
        'Nur ein paar Runden im See, vor dem Frühstück. Ich mache auch keine Wellen, und gesungen wird leise.',
      ],
      versions: [
        [
          'Hat einen Schirm dabei (will offenbar trocken bleiben)',
          'Trägt Zylinder (taucht mit Stil)',
          'Wartenummer durch 3 teilbar',
          'Alle anderen',
        ],
        [
          'Heute ist Freitag (da wird der See geputzt)',
          'Hat ein Huhn dabei (das kann nicht schwimmen)',
          '100 Jahre oder älter (hat das Seepferdchen schon lange)',
          'Alle anderen',
        ],
        [
          'Trägt Blumenkranz (geht als Seerose durch)',
          'Mindestens zwei Mahnungen in der Akte (hat gespritzt)',
          'Unterschrift fehlt (ist verlaufen)',
          'Alle anderen',
        ],
      ],
    },
    bathingBan: {
      title: 'Badeverbot für den Stadtsee',
      stories: [
        'Seit es warm ist, springen mir ständig Leute auf den Kopf. Ich wohne da unten! Der See gehört gesperrt.',
        'Gestern wurde ich zweimal gerettet. Ich wollte gar nicht. Halten Sie die Leute bitte vom Wasser fern.',
        'Das Wasser schmeckt nach Sonnencreme, und überall sind Beine. Ich hätte den See gern wieder für mich und die Karpfen.',
      ],
      versions: [
        [
          '100 Jahre oder älter (war vor dem See da)',
          'Hat einen Koffer dabei',
          'Mindestens eine Mahnung in der Akte',
          'Alle anderen',
        ],
        [
          'Trägt Zylinder (kennt wohl den Bürgermeister)',
          'Hat einen Schirm dabei (bei Regen badet ohnehin niemand)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
        [
          'Hat eine Topfpflanze dabei (das macht der Naturschutz)',
          'Rote Unterschrift (Haialarm!)',
          'Hausverbot in der Akte',
          'Alle anderen',
        ],
      ],
    },
    dogTaxRegistration: {
      title: 'Anmeldung zur Hundesteuer',
      stories: [
        'An drei Nächten im Monat gehöre ich wohl dazu. Ich will ehrlich sein und dafür zahlen. Bekomme ich dann so eine Marke?',
        'Der Postbote sagt, ohne Marke am Halsband darf ich ihn nicht mehr jagen. Also hätte ich gern eine.',
        'Im Park hat mich jemand nach meiner Marke gefragt. Ich hatte nur eine Leine und kein Herrchen. Das möchte ich in Ordnung bringen.',
      ],
      versions: [
        [
          'Hat ein Huhn dabei (das ist kein Hund)',
          'Mindestens zwei Mahnungen in der Akte',
          'Trägt keinen Hut (die Ohren sind gut zu sehen)',
          'Alle anderen',
        ],
        [
          '100 Jahre oder älter (in Hundejahren noch viel älter)',
          'Unterschrift fehlt (ein Pfotenabdruck gilt nicht)',
          'Trägt Blumenkranz (riecht nicht nach Hund)',
          'Alle anderen',
        ],
        [
          'Hat einen Schirm dabei (geht bei jedem Wetter raus)',
          'Hausverbot in der Akte (Hunde müssen draußen bleiben)',
          'Wartenummer gerade',
          'Alle anderen',
        ],
      ],
    },
    dogTaxCancellation: {
      title: 'Abmeldung von der Hundesteuer',
      stories: [
        'Ich zahle seit Jahren für zwölf Monate, dabei belle ich höchstens drei Nächte im Monat. Hier ist die Marke zurück.',
        'Jedes Jahr kommt Ihre Rechnung, und jedes Jahr fresse ich sie auf. Streichen Sie mich bitte, ich gehe jetzt aufrecht.',
        'Meine Freundin sagt, die Marke am Hals muss weg, sonst kommt sie nicht mit ins Restaurant. Ab wann muss ich nicht mehr zahlen?',
      ],
      versions: [
        [
          'Hat einen Koffer dabei (zieht weg)',
          'Heute ist Montag (da ist die Kasse zu)',
          'Mindestens eine Mahnung in der Akte (erst die Schulden bezahlen)',
          'Alle anderen',
        ],
        [
          'Trägt Zylinder (so etwas trägt kein Hund)',
          'Hat ein Huhn dabei (hat es wohl gerade apportiert)',
          'Rote Unterschrift',
          'Alle anderen',
        ],
        [
          'Hat eine Topfpflanze dabei (die ist frisch ausgebuddelt)',
          '100 Jahre oder älter (so alt wird kein Hund)',
          'Mindestens zwei Mahnungen in der Akte',
          'Alle anderen',
        ],
      ],
    },
  },
  /* One story per species and request that everybody makes, told in the voice of that species. A species may be missing here,
     then it tells the stories above. The same rule applies: every story fits only one of two similar
     requests. No story here or above names the species, because in a power cut the counter has to find that out. */
  ownStories: {
    vampire: {
      coffinParking:
        'Während ich nachts zu Tisch bin, muss mein Bett irgendwo stehen. Am liebsten direkt vor der Blutbank.',
      coffinReturn:
        'Ich komme satt vom Essen, und mein Bett ist weg. An der Stelle klebt nur noch Ihr Zettel. Und es wird bald hell!',
      hauntingPermit:
        'Ich möchte nachts in fremden Fluren mit den Türen knarren. Nur knarren, gebissen wird dort niemand.',
      hauntingComplaint:
        'Seit Wochen heult es nachts in meiner Wohnung, und ich bin es nicht. Ich esse um diese Zeit, da möchte ich Ruhe.',
      dragonUpstairs:
        'Meine Fledermäuse haben ihm den Balkon im dritten Stock überlassen. Er startet dort abends und macht unterwegs das Licht an.',
      dragonGroundFloor:
        'Er wohnt bei mir ganz unten, gleich neben der Kellertreppe. Niemand sonst zündet mir die Kerzen so schön aus der Ferne an.',
      curseRenewal:
        'Seit einem Jahr niest mein Nachbar, sobald er Knoblauch anfasst. Das läuft bald ab, und er kocht schon wieder italienisch.',
      curseFirst:
        'Nebenan hängt jetzt Knoblauch am Zaun. Ich habe mich noch nie mit Nachbarn angelegt, aber Haarausfall fände ich angemessen.',
      gravityExemption:
        'Als Fledermaus geht es ja. Aber kaum bin ich wieder ich, falle ich in die Rosen. Ich möchte oben bleiben.',
      gravityReturn:
        'Ich hänge kopfüber an der Decke und komme nicht mehr los. Früher war das freiwillig. Ich will wieder runter.',
      shadowExchange:
        'Meiner ist neulich ohne mich die Treppe hochgeschlichen, mit ganz langen Fingern. Das ist mir zu theatralisch. Haben Sie einen schlichteren?',
      shadowLoss:
        'Im Spiegel war ich ja noch nie zu sehen. Aber jetzt fehlt auch an der Wand etwas, sogar bei Kerzenlicht.',
      mondayAbolition:
        'Ich habe die Ewigkeit vor mir, und jede siebte Nacht davon ist die nach dem Sonntag. Streichen Sie die bitte.',
      weekendExtension:
        'Samstag und Sonntag verschlafe ich bis zur Dämmerung, da bleibt kaum etwas übrig. Hängen Sie bitte noch eine freie Nacht hintendran.',
      timeTravelPast:
        'Auf einem Ball im Jahr 1756 gab es angeblich das beste Buffet aller Zeiten. Ich möchte hin, solange die Gäste noch warm sind.',
      timeTravelFuture:
        'Meine Wohnung hat Fenster nach Osten. Ich möchte gleich in das Jahrhundert, in dem die endlich jemand zugemauert hat.',
      treasureBurial:
        'Vom Familiensilber bekomme ich Ausschlag. Es soll in die Erde, ganz tief. Auf die Karte kommt ein Kreuz, aber bitte ein kleines.',
      treasureDig:
        'Unter der alten Eiche liegt das Gold meiner Familie. Ich hole es selbst herauf, aber nur nachts und nicht mit einem Holzspaten.',
    },
    ghost: {
      coffinParking:
        'Ich bin längst ausgezogen, aber ich hänge an dem Ding. Nachts soll es am Straßenrand stehen dürfen: zwei Meter lang, Eiche, mit Griffen.',
      coffinReturn:
        'Meine letzte Ruhestätte stand im Halteverbot, und Ihre Leute haben sie mitgenommen. Mich haben sie glatt übersehen.',
      hauntingPermit:
        'Huhu machen kann ich, durch Wände gehen auch. Mir fehlt nur noch das Papier, falls der Vermieter fragt.',
      hauntingComplaint:
        'Da rasselt nachts noch jemand in meiner Wohnung, und zwar falsch. Ich war zuerst da. Sorgen Sie bitte für Ruhe.',
      dragonUpstairs:
        'Er ist der Einzige im dritten Stock, der sich nicht vor mir erschreckt. Und wenn er vom Balkon startet, fliege ich ein Stück mit.',
      dragonGroundFloor:
        'Ich passe durch alles, er nicht mal durchs Treppenhaus. Also wohnen wir ganz unten, und er raucht in den Vorgarten.',
      curseRenewal:
        'Dem Nachbarn ist seit einem Jahr kalt im Nacken, sogar im August. Nächste Woche ist es vorbei. Bitte noch ein Jahr.',
      curseFirst:
        'Der Nachbar wollte mich mit dem Staubsauger wegsaugen. Bisher habe ich nur geseufzt, aber jetzt soll er Warzen kriegen.',
      gravityExemption:
        'Schweben kann ich, aber die Ketten ziehen mich immer wieder runter. Dieses Gewicht hätte ich gern amtlich gestrichen.',
      gravityReturn:
        'Ich bin im Schlaf durch die Decke getrieben und über den Wolken aufgewacht. Ich möchte wieder unten bleiben, so wie früher.',
      shadowExchange:
        'Meiner ist viel dunkler als ich, das wirkt neben mir so aufdringlich. Haben Sie einen in Hellgrau?',
      shadowLoss:
        'Durch mich scheint die Sonne einfach durch. Früher lag da wenigstens noch etwas Graues neben mir auf dem Boden. Wo ist es hin?',
      mondayAbolition:
        'Sonntags sind alle zu Hause und kreischen so schön. Am Tag darauf sind sie im Büro, und ich heule vor leeren Stühlen. Der Tag kann weg.',
      weekendExtension:
        'Samstags und sonntags sind die Leute zu Hause, da habe ich Publikum. Zwei Tage reichen mir nicht, hängen Sie bitte einen dran.',
      timeTravelPast:
        'Ich möchte noch einmal kurz vor meinem Treppensturz da sein. Nur um das Licht anzumachen.',
      timeTravelFuture:
        'Irgendwann zieht jemand ein, der an mich glaubt. Ich mag nicht mehr warten, ich möchte gleich in das Jahr, in dem es so weit ist.',
      treasureBurial:
        'Ausgeben kann ich mein Gold nicht mehr, die Münzen fallen durch mich durch. Es soll in die Erde, dann fällt es wenigstens nicht weiter.',
      treasureDig:
        'Ich bewache schon lange eine Truhe unter der Eiche. Jetzt soll sie rauf, aber ich greife immer durch den Spaten.',
    },
    robot: {
      coffinParking:
        'Objekt: Holz, zwei Meter, mit Deckel und Kissen. Standzeit: 22 bis 6 Uhr. Motor: nicht gefunden. Erlaubnis: nicht gefunden.',
      coffinReturn:
        'Objekt: Holz, zwei Meter, mit Deckel und Kissen. Gestern: vorhanden. Heute: abgeschleppt. Bitte Vorgang rückgängig machen.',
      hauntingPermit:
        'Funktion ‚Huhu‘ wurde installiert. Einsatzort: fremde Wohnungen, nachts. Es fehlt: Berechtigung.',
      hauntingComplaint:
        'Nachts fliegen in meiner Wohnung Teller ohne Antrieb. Geräusch: Ketten. Verursacher: durchsichtig. Bitte abstellen.',
      dragonUpstairs:
        'Haustier: fliegt, 900 Grad. Etage: 3. Startrampe: Balkon. Rauchmelder: hat gekündigt.',
      dragonGroundFloor:
        'Haustier: 900 Grad, Flügel breiter als Treppenhaus. Etage: 0. Haustür: Asche. Garten: ebenfalls.',
      curseRenewal:
        'Nachbar quakt seit 364 Tagen wie bestellt. Morgen endet das Abo. Gewünscht: weitere 365 Tage.',
      curseFirst:
        'Nachbar hat ‚Blechbüchse‘ gesagt. Erfahrung mit Rache: 0. Gewünschtes Ergebnis: Nachbar quakt.',
      gravityExemption:
        'Fallhöhe: Tischkante. Stürze heute: 14. Bitte die Funktion ‚Runterfallen‘ für mich abschalten.',
      gravityReturn:
        'Die Funktion ‚Runterfallen‘ wurde abgeschaltet. Das war ein Fehler. Standort: Zimmerdecke. Bitte wieder einschalten.',
      shadowExchange:
        'Dunkles Zubehör am Boden folgt mir mit 0,2 Sekunden Verspätung. Garantiefall. Bitte Ersatzgerät.',
      shadowLoss:
        'Dunkles Zubehör am Boden: nicht gefunden. Lampe: an. Suche unter dem Sofa: erfolglos.',
      mondayAbolition:
        'Der Fehler tritt alle sieben Tage auf, immer direkt nach Sonntag. Lösung: Tag löschen.',
      weekendExtension:
        'Volle Ladung dauert drei Tage. Arbeitsfrei sind nur Samstag und Sonntag. Bitte einen Tag anfügen.',
      timeTravelPast:
        'Gestern wurde versehentlich ‚Alles löschen‘ gedrückt. Bitte mich nach vorgestern schicken. Ich halte dann den Finger fest.',
      timeTravelFuture:
        'Mein nächstes Update erscheint in 40 Jahren. Warten: ineffizient. Bitte direkt dorthin.',
      treasureBurial:
        'Goldmünzen: 4096. Sicherster Speicherort: ein Meter unter dem Stadtpark. Bitte Loch bereitstellen. Koordinaten: geheim.',
      treasureDig:
        'Koordinaten: Stadtpark, alte Eiche, minus ein Meter. Inhalt: Goldmünzen. Status: unten. Gewünschter Status: oben.',
    },
    witch: {
      coffinParking:
        'Der Besen passt in den Schirmständer, mein Bett leider nicht. Eiche, mit Deckel, für eine Person. Darf es nachts am Straßenrand stehen?',
      coffinReturn:
        'Ihr Abschleppwagen war schneller als mein Besen. Hinten drauf lag mein Bett, das mit dem Deckel. Her damit!',
      hauntingPermit:
        'Ich möchte nachts bei fremden Leuten die Töpfe klappern lassen, die Katze macht das Heulen. Alles ist geprobt, es fehlt nur der Zettel.',
      hauntingComplaint:
        'Nachts rührt jemand in meinem Kessel, und durch ihn hindurch sehe ich die Tapete. Der soll ausziehen.',
      dragonUpstairs:
        'Er heizt mir den Kessel, drei Treppen hoch. Und vom Balkon aus fliegen wir um die Wette, ich auf dem Besen.',
      dragonGroundFloor:
        'Er heizt mir den Kessel, und zwar ganz unten, weil er mit den Flügeln nicht um die Treppe kommt. Eine Haustür haben wir nicht mehr.',
      curseRenewal:
        'Der von nebenan war jetzt zwölf Monate ein sehr ordentlicher Frosch. Nächste Woche hält das nicht mehr, und der Teich steht ihm so gut.',
      curseFirst:
        'Bisher habe ich es immer mit Kuchen versucht. Aber der von nebenan hat meine Katze nass gespritzt, und jetzt probiere ich es mal mit Warzen.',
      gravityExemption:
        'Der Besen ist in der Werkstatt, und ohne ihn falle ich wie alle anderen. Das ist mir peinlich. Ich möchte auch so oben bleiben.',
      gravityReturn:
        'Ein Löffel zu viel im Trank, und jetzt klebt mein Frühstück an der Decke. Ich daneben. Holen Sie uns bitte wieder runter.',
      shadowExchange:
        'Meiner hat einen Buckel, dabei stehe ich kerzengerade. So gehe ich nicht unter Leute. Ich nehme auch einen gebrauchten.',
      shadowLoss:
        'Meine Katze hat ihren noch, mein Besen auch. Nur bei mir bleibt abends die Wand leer.',
      mondayAbolition:
        'Ich habe den Tag nach dem Sonntag schon in Krötenschleim ertränkt, und er kommt trotzdem jede Woche wieder. Jetzt sind Sie dran.',
      weekendExtension:
        'Samstagfrüh setze ich den Trank auf, Sonntagabend ist er halb gar. Er braucht noch einen freien Tag, und ich auch.',
      timeTravelPast:
        'Jemand hat 1812 das Dach vom Lebkuchenhaus gegessen. Ich möchte hin, mich danebensetzen und sehen, wer es war.',
      timeTravelFuture:
        'Meine Kristallkugel zeigt nur das Wetter in hundert Jahren. Es wird herrlich. Ich möchte hin.',
      treasureBurial:
        'Aus Blei Gold machen, das kann ich jetzt. Nur aufhören kann ich nicht. Die Truhen müssen unter die Erde, bevor es jemand merkt.',
      treasureDig:
        'Meine Großmutter hat ihr Gold unter drei Fliegenpilzen versteckt. Die Karte habe ich, den Spaten auch. Jetzt soll es ans Licht.',
    },
    dwarf: {
      coffinParking:
        'Selbst gezimmert, massive Eiche, mit Deckel. Nachts will ich mich damit an den Straßenrand legen. Ich brauche nur eine halbe Parklücke.',
      coffinReturn:
        'Drei Wochen habe ich gezimmert, Eiche, mit Deckel und Kissen. Einmal steht er im Halteverbot, schon ist er weg. Ich will ihn wieder.',
      hauntingPermit:
        'Ich passe in jeden Küchenschrank. Da möchte ich nachts bei fremden Leuten drinsitzen und mit Ketten rasseln. Aber ordentlich, mit Schein.',
      hauntingComplaint:
        'Nachts geht einer durch meine Wand. Die habe ich selbst gemauert, da geht man nicht einfach durch!',
      dragonUpstairs:
        'Er schmilzt mir das Erz, gleich neben dem Sofa. Dritter Stock, weil er einen Balkon zum Losfliegen braucht. Den Amboss habe ich schon hochgetragen.',
      dragonGroundFloor:
        'Er schmilzt mir das Erz, gleich neben dem Sofa. Treppen kann er nicht, und mir sind die Stufen zu hoch. Also wohnen wir ganz unten.',
      curseRenewal:
        'Dem Nachbarn wächst seit letztem Jahr kein Bart mehr. Das lässt jetzt nach, ich habe Stoppeln gesehen. Bitte noch mal ein Jahr.',
      curseFirst:
        'Der Nachbar hat mich in sein Blumenbeet gestellt, neben das Reh. Bisher war ich friedlich, aber jetzt soll ihm der Bart ausfallen.',
      gravityExemption:
        'Das obere Regal ist mein Feind. Wenn ich nicht mehr runterfallen kann, brauche ich auch keine Leiter.',
      gravityReturn:
        'Ich arbeite unter Tage, was soll ich an der Decke? Das Schweben war ein Versehen. Holen Sie mich wieder runter.',
      shadowExchange:
        'Meiner ist kürzer als ich. Das muss man erst mal schaffen! Ich gebe ihn zurück und will einen großen.',
      shadowLoss:
        'Im Stollen habe ich es nicht gemerkt, da ist es ja dunkel. Aber hier oben in der Sonne ist neben mir nichts. Er muss noch unten sein.',
      mondayAbolition:
        'Sechs Tage graben, gern. Aber nicht an dem, an dem der Kopf noch vom Sonntag brummt. Den Tag brauchen wir nicht.',
      weekendExtension:
        'Das Fass ist groß, und zwei freie Tage sind kurz. Bis Sonntagabend schaffe ich nur die Hälfte. Geben Sie mir noch einen.',
      timeTravelPast:
        'Mein Urgroßvater ist 1820 falsch abgebogen, seitdem ist der Stollen krumm. Ich will kurz hin und ihm den Weg zeigen.',
      timeTravelFuture:
        'Unser Tunnel ist in hundertzwanzig Jahren fertig. Ich möchte nur schon mal durchlaufen.',
      treasureBurial:
        'Gold rausholen kann jeder. Ich will mal eine volle Truhe runterbringen, schön tief, und dann bleibt sie da.',
      treasureDig:
        'Ich rieche Gold, genau unter Ihrem Parkplatz. Da ist auch das Kreuz auf meiner Karte. Es muss rauf, und der Parkplatz muss weg.',
    },
    alien: {
      coffinParking:
        'Auf meinem Planeten schläft man in Holzkisten mit Deckel. Meine möchte nachts bei Ihren Autos stehen. Sie kommt in Frieden.',
      coffinReturn:
        'Ihre Leute haben meine Schlafkiste entführt! Eiche, mit Deckel, sie stand brav zwischen zwei Autos. Normalerweise entführen wir.',
      hauntingPermit:
        'Ich möchte Erdlinge nachts erschrecken, aber ganz traditionell: Laken, Ketten, durch die Wand. Braucht man dafür einen Schein?',
      hauntingComplaint:
        'In meiner Mietwohnung wohnt etwas Durchsichtiges. Es rasselt nachts und grüßt nicht. Von uns ist es nicht. Bitte entfernen.',
      dragonUpstairs:
        'Man sagte mir, Erdlinge halten Haustiere. Meins speit Feuer und landet auf dem Balkon im dritten Stock. Mache ich es richtig?',
      dragonGroundFloor:
        'Mein Haustier hat Flügel und blieb damit im Treppenhaus stecken. Nun wohnen wir ganz unten. Der Garten ist jetzt schwarz, gehört das so?',
      curseRenewal:
        'Mein Nachbar leuchtet seit einem Erdenjahr grün. Nun wird er blasser, und ich finde nachts nicht mehr nach Hause. Bitte noch ein Jahr.',
      curseFirst:
        'Der Erdling nebenan hat meine Antenne abgesägt. Zu Hause würde ich ihn verdampfen. Hier fängt man eher mit Warzen an, oder?',
      gravityExemption:
        'Auf meinem Planeten fällt man nur, wenn man möchte. Hier wird man gar nicht gefragt. Ich möchte nicht mehr.',
      gravityReturn:
        'Ich wollte es wie zu Hause haben, alles schwebend. Aber Erdsuppe ist dafür nicht gebaut. Bitte wieder alles nach unten.',
      shadowExchange:
        'Bei der Landung hat man mir einen flachen, dunklen Erdling zugeteilt. Er spricht kein Wort. Ich hätte gern einen gesprächigeren.',
      shadowLoss:
        'Seit der Landung klebte ein flacher, dunkler Erdling an meinen Füßen. Er kam überallhin mit. Jetzt ist er fort, und ich mache mir Sorgen.',
      mondayAbolition:
        'Wir haben Ihre Woche untersucht. Sechs Tage sind harmlos. Der nach dem Sonntag macht Erdlinge krank und sollte entfernt werden.',
      weekendExtension:
        'Zwei Tage lang tun Erdlinge nichts, das möchte ich erforschen. Kaum fange ich an, ist der Sonntag vorbei. Ich brauche einen dritten.',
      timeTravelPast:
        '1969 war endlich mal ein Erdling auf dem Mond, und wir waren gerade einkaufen. Ich möchte hin und winken.',
      timeTravelFuture:
        'Ich habe nach Hause gefunkt. Die Antwort kommt in 800 Jahren an. Ich möchte gleich dorthin, wo sie schon da ist.',
      treasureBurial:
        'Das gelbe Metall macht Erdlinge so unruhig. Ich möchte meins tief in den Boden legen und ein Kreuz auf eine Karte malen. So macht man das hier?',
      treasureDig:
        'Auf dieser Karte ist ein Kreuz. Wir haben von oben nachgemessen: eine Truhe voll Gold, einen Meter tief. Ich möchte sie hochholen.',
    },
    dragon: {
      coffinParking:
        'Mein Bett ist aus Eiche, mit Deckel, und fast gar nicht angekokelt. Nachts würde ich es gern am Straßenrand stehen lassen.',
      coffinReturn:
        'Ich habe nur kurz geniest, da war das Halteverbotsschild weg. Und jetzt ist auch mein Bett weg, das mit dem Deckel. Wo haben Sie es hingeschleppt?',
      hauntingPermit:
        'Rauch unter der Tür, Fauchen im Kamin, das kann ich alles. Ich möchte es nachts bei fremden Mietern machen, aber mit Stempel.',
      hauntingComplaint:
        'Nachts stöhnt es in meiner Wand. Wenn ich hinpuste, ist nur die Tapete weg, und der Durchsichtige lacht. Das soll aufhören.',
      dragonUpstairs:
        'Mein Neffe zieht zu mir in den dritten Stock. Er lernt gerade fliegen und braucht den Balkon. Schreiben Sie ‚Haustier‘, das geht schneller.',
      dragonGroundFloor:
        'Mein Neffe zieht zu mir, ganz nach unten. Im Treppenhaus blieb er mit den Flügeln stecken. Schreiben Sie ‚Haustier‘, das geht schneller.',
      curseRenewal:
        'Beim Nachbarn geht seit einem Jahr der Grill nicht mehr an. So ein ruhiger Sommer! Das endet jetzt, und ich hätte gern noch einen.',
      curseFirst:
        'Der Nachbar grillt jeden Abend und sagt, ich soll mal eben pusten. Ich habe noch nie jemandem etwas Böses gewünscht. Geht Frosch?',
      gravityExemption:
        'Ich bin zu schwer zum Fliegen geworden. Es waren die Kekse. Statt einer Diät hätte ich lieber, dass mich nichts mehr nach unten zieht.',
      gravityReturn:
        'Seit Neuestem hänge ich in der Luft, ganz ohne Flügelschlag, und komme nicht mehr runter. Ich will wieder richtig landen können.',
      shadowExchange:
        'Wenn meiner aufs Dorf fällt, rennen alle weg. Dabei fliege ich nur spazieren. Haben Sie einen in Schmetterlingsform?',
      shadowLoss:
        'Früher wurde es auf der Wiese dunkel, wenn ich drüberflog. Jetzt bleiben die Schafe einfach in der Sonne liegen. Da fehlt doch etwas.',
      mondayAbolition:
        'Sonntags schlafe ich so schön, und am Morgen danach klingelt der Wecker. Elf Stück habe ich schon verbrannt. Nehmen Sie lieber den Tag weg.',
      weekendExtension:
        'Ein ordentliches Nickerchen dauert bei mir drei Tage. Samstag und Sonntag sind nur zwei. Da muss noch einer dran.',
      timeTravelPast:
        'Im Jahr 1234 gab es hier noch Ritter, frisch in der Dose. Ich möchte einmal zum Mittagessen hin.',
      timeTravelFuture:
        'Ich habe ein Ei im Backofen, das schlüpft in dreihundert Jahren. Ich möchte schon mal hin und Hallo sagen.',
      treasureBurial:
        'Auf dem Gold liegt es sich hart, und mein Rücken macht das nicht mehr mit. Es soll unter die Erde, mit Karte, damit ich es besuchen kann.',
      treasureDig:
        'Im Stadtpark habe ich so gut geschlafen, da muss Gold darunter liegen. Auf der Karte ist genau dort ein Kreuz. Ich will es raufholen.',
    },
    troll: {
      coffinParking:
        'Betten für zwei Köpfe gibt es nicht, also schlafen wir in Eiche mit Deckel. Darf das nachts am Straßenrand stehen? Einer von uns passt auch auf.',
      coffinReturn:
        'Ich habe gesagt, da ist Halteverbot. Er hat gesagt, das merkt keiner. Jetzt ist unser Bett mit dem Deckel abgeschleppt, und wir wollen es wieder.',
      hauntingPermit:
        'Er macht Huh, ich mache Buh, nachts, in fremden Wohnungen. Zu zweit klingt das richtig gut. Uns fehlt nur noch die Erlaubnis.',
      hauntingComplaint:
        'Nachts flüstert es in der Wohnung. Ich dachte, er ist es, und er dachte, ich bin es. Dann ging es durch die Wand. Das soll aufhören.',
      dragonUpstairs:
        'Er wollte einen Vogel, ich einen Kamin. Jetzt haben wir beides in einem. Es wohnt mit uns im dritten Stock und startet vom Balkon.',
      dragonGroundFloor:
        'Er wollte eine Katze, ich einen Ofen. Jetzt haben wir beides in einem, mit Flügeln. Die Treppe hat es nicht überlebt, also wohnen wir ganz unten.',
      curseRenewal:
        'Der Nachbar redet seit einem Jahr nur noch rückwärts. Darüber lachen wir beide, und das kommt selten vor. Bitte noch ein Jahr.',
      curseFirst:
        'Der Nachbar grüßt immer nur einen von uns. Bisher haben wir das geschluckt. Jetzt haben wir abgestimmt, und er bekommt Warzen.',
      gravityExemption:
        'Zwei Köpfe wiegen doppelt, und die Schultern teilen wir uns. Ab sofort soll uns nichts mehr nach unten ziehen.',
      gravityReturn:
        'Er findet es an der Decke schön, ich stoße mir da ständig den Kopf. Und seinen. Wir möchten wieder auf den Boden.',
      shadowExchange:
        'Unserer hat nur einen Kopf, und jeden Abend streiten wir, wem er gehört. Wir geben ihn zurück und möchten einen mit zwei.',
      shadowLoss:
        'Neben uns liegt nichts Dunkles mehr auf dem Boden, auch nicht in der Sonne. Ich glaube, es ist noch unter der Brücke. Er glaubt, ich bin schuld.',
      mondayAbolition:
        'Wir sind uns nie einig, nur bei einem: Was da jede Woche nach dem Sonntag kommt, muss weg. Lieber gleich Dienstag.',
      weekendExtension:
        'Samstags darf er bestimmen, sonntags ich. Was wir beide wollen, kommt nie dran. Dafür brauchen wir noch einen freien Tag.',
      timeTravelPast:
        'Er sagt, unsere Brücke war 1650 aus Holz. Ich sage, aus Stein. Wir möchten hin und nachsehen, damit endlich Ruhe ist.',
      timeTravelFuture:
        'Wir haben gewettet, wer von uns zuerst eine Glatze bekommt. Wir möchten dreißig Jahre nach vorn und nachsehen.',
      treasureBurial:
        'Er gibt unser Gold immer für Unsinn aus. Es soll tief in die Erde, und beim Zuschaufeln muss er die Augen zumachen.',
      treasureDig:
        'Er hat unser Gold im Stadtpark vergraben und vergessen, wo. Ich habe heimlich hingesehen: alte Eiche, einen Meter tief. Es soll wieder rauf.',
    },
    /* Only without quirks, when it comes undisguised */
    shapeshifter: {
      coffinParking:
        'Gestern habe ich als Kombi am Straßenrand übernachtet, heute wäre ich lieber eine Eichenkiste mit Deckel. Darf ich so stehen bleiben?',
      coffinReturn:
        'Ich habe mich nur kurz als Parkuhr ausgegeben. Als ich fertig war, hatten Ihre Leute mein Bett mit dem Deckel schon am Haken.',
      hauntingPermit:
        'Ich kann ein Laken sein, das nachts durch fremde Wohnungen weht. Oder ein Sessel, der seufzt. Ich möchte nur, dass es erlaubt ist.',
      hauntingComplaint:
        'Ich war nachts ganz in Ruhe eine Stehlampe, da kam jemand durch die Wand und hat mich ausgeknipst. Das soll aufhören.',
      dragonUpstairs:
        'Diesmal bin ich es nicht selbst. Er ist echt, speit Feuer und startet vom Balkon im dritten Stock.',
      dragonGroundFloor:
        'Ich habe ihm eine Tür nachgemacht, die breit genug für seine Flügel ist. Wir wohnen ganz unten. Den Ruß im Garten mache ich nicht nach, der ist echt.',
      curseRenewal:
        'Der von nebenan ist seit einem Jahr ein Frosch, und endlich bin ich nicht mehr allein damit. Bald ist es vorbei. Bitte noch mal zwölf Monate.',
      curseFirst:
        'Der von nebenan sagt, ich soll mich mal für ein Gesicht entscheiden. So etwas habe ich noch nie gemacht, aber seins dürfte jetzt Warzen haben.',
      gravityExemption:
        'Als Wolke sehe ich schon ganz gut aus. Ich falle nur immer noch runter. Das müsste aufhören.',
      gravityReturn:
        'Ich war einen Nachmittag lang ein Luftballon. Jetzt bin ich wieder ich und hänge trotzdem an der Decke. Bitte runterlassen.',
      shadowExchange:
        'Ich ändere mich, er nicht. Seit März sieht er aus wie eine Gießkanne. Haben Sie einen, der mitmacht?',
      shadowLoss:
        'Bei jeder neuen Gestalt kam er hinterher. Bei der letzten wohl nicht. Der Boden neben mir ist leer, sogar mittags in der Sonne.',
      mondayAbolition:
        'Ich kann alles sein, sogar ausgeschlafen. Nur an dem Tag nach dem Sonntag klappt es nie. Schaffen Sie den bitte ab.',
      weekendExtension:
        'Samstag bin ich ein Sofa, Sonntag ein Kissen. Für die Decke bleibt nie Zeit. Ich brauche noch einen freien Tag.',
      timeTravelPast:
        'Ich weiß nicht mehr, wie ich am Anfang ausgesehen habe. Ich möchte kurz zu meiner Einschulung und nachsehen.',
      timeTravelFuture:
        'Ich möchte wissen, was man in zweihundert Jahren trägt. Dann ziehe ich es heute schon an.',
      treasureBurial:
        'Als Sparschwein bin ich voll. Das Gold soll jetzt in ein tiefes Loch, und auf die Karte kommt ein Kreuz.',
      treasureDig:
        'Ich habe mich jahrelang als Baum danebengestellt, um die Stelle nicht zu vergessen. Jetzt soll die Truhe mit dem Gold wieder raus.',
    },
    medusa: {
      coffinParking:
        'Eiche, zwei Meter, mit Deckel. Der Deckel ist das Wichtigste, wegen der Leute, die nachts hineinschauen. Darf er so zwischen den Autos stehen?',
      coffinReturn:
        'Mein Bett mit dem Deckel wurde abgeschleppt. Der Fahrer hat noch kurz zu mir hergesehen. Den dürfen Sie behalten, das Bett nicht.',
      hauntingPermit:
        'Ich möchte nachts in fremden Wohnungen hinter dem Badezimmerspiegel stehen und zischen. Die Augen lasse ich zu, versprochen.',
      hauntingComplaint:
        'Nachts rasselt es in meiner Wohnung mit Ketten. Ich sehe es streng an, aber es wird nicht zu Stein, es ist ja durchsichtig. Bitte abstellen.',
      dragonUpstairs:
        'Meine Haare haben sich einen großen Bruder gewünscht. Er speit Feuer, wohnt mit uns im dritten Stock und startet vom Balkon.',
      dragonGroundFloor:
        'Er ist wie meine Haare, nur größer und mit Flügeln. Die Treppe schafft er damit nicht, also liegt er ganz unten vor der Terrassentür und raucht.',
      curseRenewal:
        'Mein Nachbar steht seit einem Jahr sehr dekorativ im Garten. Nächste Woche wird er wieder weich. Können wir das noch einmal verlängern?',
      curseFirst:
        'Nebenan wohnt einer mit Sonnenbrille, bei dem wirkt mein Blick nicht. Etwas anderes habe ich noch nie versucht. Was nimmt man da, Warzen?',
      gravityExemption:
        'Meine Haare schweben gern, der Rest von mir fällt immer runter. Ich möchte, dass wir alle zusammen oben bleiben.',
      gravityReturn:
        'Ich hänge an der Decke, und alle schauen zu mir hoch. Das ist für niemanden gesund. Ich möchte wieder unten stehen.',
      shadowExchange:
        'Meiner bewegt sich oben herum so viel, dass die Kinder weinen. Haben Sie einen mit glatten Haaren?',
      shadowLoss:
        'Hinter mir an der Wand hat es immer so schön gezappelt. Jetzt ist die Wand leer, dabei ist die Lampe an.',
      mondayAbolition:
        'Nach dem Sonntag muss ich acht Köpfe gleichzeitig wecken, und jeder will noch fünf Minuten. Streichen Sie diesen Tag einfach.',
      weekendExtension:
        'Den Samstag brauche ich zum Haarewaschen, den Sonntag zum Trösten. Für mich selbst bleibt nichts. Ich brauche noch einen freien Tag.',
      timeTravelPast:
        'Vor dreitausend Jahren kam einer mit einem blanken Schild zu Besuch. Ich möchte vorher dort sein und die Tür abschließen.',
      timeTravelFuture:
        'In fünfhundert Jahren stehen meine Bekannten bestimmt alle im Museum. Ich möchte hin und sie besuchen, der Eintritt ist mir egal.',
      treasureBurial:
        'Meine Haare haben das Gold ausgebrütet, und es wird nichts daraus. Es soll jetzt tief in die Erde, mit Kreuz auf der Karte.',
      treasureDig:
        'Den Mann mit der Schatzkarte habe ich leider angesehen. Die Karte ist noch lesbar. Ich möchte die Truhe unter der Eiche jetzt heraufholen.',
    },
    mermaid: {
      coffinParking:
        'Tagsüber liege ich in der Wanne, nachts lieber trocken, in Eiche mit Deckel. Ein Platz am Straßenrand wäre schön, gern neben einem Gully.',
      coffinReturn:
        'Ich war nur kurz im Springbrunnen. Als ich wiederkam, hatten Ihre Leute mein Bett mit dem Deckel abgeschleppt. Und hinterherlaufen kann ich ja schlecht.',
      hauntingPermit:
        'Ich möchte nachts aus fremden Abflüssen singen und mit der Ankerkette rasseln. Die Mieter sollen sich erschrecken, aber mit Genehmigung.',
      hauntingComplaint:
        'Nachts geht jemand durch meine Badezimmerwand und zieht den Stöpsel. Er ist durchsichtig und kichert. Das muss aufhören.',
      dragonUpstairs:
        'Er wärmt mir das Badewasser, im dritten Stock. Vom Balkon startet er zum Meer und bringt mir Algen mit.',
      dragonGroundFloor:
        'Er wärmt mir das Badewasser. Mit den Flügeln kommt er keine Treppe hoch, und ich auch nicht, ganz ohne Beine. Wir wohnen also ganz unten.',
      curseRenewal:
        'Mein Nachbar hat seit einem Jahr Kiemen, und wir verstehen uns prächtig. Bald fallen sie ihm ab. Bitte noch einmal zwölf Monate.',
      curseFirst:
        'Der Nachbar angelt in meinem Gartenteich. Bisher habe ich nur gespritzt, aber jetzt soll er quaken. Wie fängt man so etwas an?',
      gravityExemption:
        'Im Wasser geht es ja. Kaum bin ich draußen, zieht mich alles nach unten. Ich möchte an Land auch einfach schweben.',
      gravityReturn:
        'Mein Badewasser ist an die Decke gestiegen, und ich mit. Von oben tropft es auch viel schlimmer. Bitte lassen Sie alles wieder runter.',
      shadowExchange:
        'Meiner hat neuerdings zwei Beine. Das finde ich taktlos. Ich möchte ihn gegen einen mit Flosse eintauschen.',
      shadowLoss:
        'Er lag sonst immer unter mir auf dem Meeresgrund. Jetzt ist da nur heller Sand. Vielleicht hat ihn die Strömung mitgenommen.',
      mondayAbolition:
        'Jede Woche dasselbe: Nach dem Sonntag gehen alle ins Büro, und das Schwimmbad macht wegen Reinigung zu. Der Tag kann weg.',
      weekendExtension:
        'Bis die Wanne voll ist, ist es Samstagabend, und am Sonntag ist sie schon wieder leer. Ich brauche noch einen freien Tag zum Baden.',
      timeTravelPast:
        '1492 bin ich eingeschlafen, als die drei Schiffe vorbeifuhren. Ich möchte noch einmal hin und diesmal winken.',
      timeTravelFuture:
        'Es heißt, in zweihundert Jahren steht hier alles unter Wasser. Ich möchte schon mal hin und mir eine Wohnung aussuchen.',
      treasureBurial:
        'Im Meer liegt schon so viel Gold herum, da findet jeder etwas. Meins soll an Land in ein tiefes Loch. Graben müsste allerdings jemand anderes.',
      treasureDig:
        'In einer Flasche schwamm eine Karte mit einem Kreuz im Stadtpark. Zum ersten Mal liegt eine Truhe nicht im Wasser. Ich möchte sie heben.',
    },
    werewolf: {
      coffinParking:
        'Wenn ich mich vor dem Schlafen dreimal im Kreis drehe, stoße ich zu Hause überall an. Meine Eichenkiste mit Deckel soll nachts draußen stehen.',
      coffinReturn:
        'Ich war nur kurz am Laternenpfahl, da war mein Bett abgeschleppt. Eiche, mit Deckel und Kauspuren. Ich rieche, dass es bei Ihnen steht.',
      hauntingPermit:
        'Einmal im Monat heule ich ohnehin. Ich möchte das nachts in fremden Hausfluren tun, mit Ketten. Eine Leine hätte ich auch.',
      hauntingComplaint:
        'Nachts rasselt es in meiner Wand. Ich knurre, ich belle, und es geht einfach durch mich durch. Machen Sie, dass es aufhört.',
      dragonUpstairs:
        'Er bringt das Stöckchen zurück, aber es brennt dann. Wir wohnen im dritten Stock, und vom Balkon aus fliegt er selbst Gassi.',
      dragonGroundFloor:
        'Wir gehen gern zusammen in den Garten, ich buddle, er kokelt. Treppen gehen mit seinen Flügeln nicht, deshalb wohnen wir ganz unten.',
      curseRenewal:
        'Der Nachbar hat seit einem Jahr Flöhe, und zwar meine. Das läuft bald aus, und ich will sie nicht zurück. Bitte noch ein Jahr.',
      curseFirst:
        'Der Nachbar hat eine Hundepfeife gekauft. Bisher habe ich nur geknurrt. Nun soll er etwas bekommen, das juckt. Es wäre mein erstes Mal.',
      gravityExemption:
        'Ich springe nach dem Mond und lande jedes Mal wieder im Blumenbeet. Ohne dieses Runterfallen käme ich endlich dran.',
      gravityReturn:
        'Ich bin nach einem Ball gesprungen und oben geblieben. Der Ball ist längst wieder unten. Ich möchte bitte auch.',
      shadowExchange:
        'Ich jage ihn seit Jahren, und er lässt sich nicht fangen. Geben Sie mir bitte einen, der langsamer ist.',
      shadowLoss:
        'Ich habe ihn gejagt, bis er weg war. Jetzt liegt da nichts mehr neben mir, nicht mal mittags. So war das nicht gemeint.',
      mondayAbolition:
        'Am Wochenende darf ich aufs Sofa, und am Tag nach dem Sonntag schimpfen dann alle über die Haare. Schaffen Sie den Tag ab.',
      weekendExtension:
        'Samstags renne ich durch den Wald, sonntags suche ich meine Hose. Zum Ausruhen brauche ich danach noch einen freien Tag.',
      timeTravelPast:
        '1974 hat mich im Wald etwas gebissen. Ich möchte kurz vorher dort sein und einen anderen Weg vorschlagen.',
      timeTravelFuture:
        'In achtzig Jahren gibt es angeblich Hotels auf dem Mond. So lange kann ich nicht warten. Ich möchte sofort hin, ins Jahr, nicht nur ins Hotel.',
      treasureBurial:
        'Bei Knochen klappt es doch auch: Loch graben, reinlegen, zuscharren. Jetzt möchte ich das mit meinem Gold machen, aber mit Karte.',
      treasureDig:
        'Ich habe im Stadtpark nach einem Knochen gebuddelt und bin auf eine Truhe gestoßen. Da glänzt etwas. Ich möchte sie ganz herausholen.',
    },
  },
};

export default de;
export type Texts = typeof de;
