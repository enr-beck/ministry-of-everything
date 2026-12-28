/* German texts. en.js has the same structure, tests/check.js compares the two. */
export default {
  locale: 'de-DE',
  name: 'Deutsch',
  title: 'Amt für Alles',
  start: {
    intro:
      'Ein Spiel für zwei bis vier Leute, jeder an einem eigenen Gerät. Einer sieht, wer vor dem Schalter steht. Die anderen kennen die Vorschriften. Redet miteinander, am selben Tisch oder per Sprachchat. Zeigt euch nicht die Bildschirme.',
    howToPlay: 'So wird gespielt, mit Beispiel',
    players: 'Wie viele spielt ihr?',
    language: 'Sprache',
    colours: 'Farben',
    version: (v) => `Version ${v}. Sie muss auf allen Geräten gleich sein.`,
    counter: 'Schalter',
    counterIntro:
      'Du beschreibst, wer da steht, liest vor, was die Person erzählt, und gibst das Formular durch. Dann stempelst du. Bei drei Beschwerden ist Schluss.',
    level: 'Wie schwer soll es sein?',
    levels: {
      internship: {
        name: 'Praktikum',
        text: (cases, minutes) =>
          `${cases} Fälle in ${minutes} Minuten, ohne Störungen. Gut für die erste Runde.`,
      },
      clerk: {
        name: 'Sachbearbeitung',
        text: (cases, minutes) => `${cases} Fälle in ${minutes} Minuten, mit Störungen.`,
      },
      headOfOffice: {
        name: 'Amtsleitung',
        text: (cases, minutes) => `${cases} Fälle in ${minutes} Minuten, mit noch mehr Störungen.`,
      },
    },
    withClock: 'Mit Uhr',
    quirks: 'Antragsteller haben Macken',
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
    unreadCount: (n) => `${n} ungelesen`,
    today: 'Heute',
    yesterday: 'Gestern',
    newer: 'Neuere',
    older: 'Ältere',
    page: (n, all) => `Seite ${n} von ${all}`,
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
        'Eine Person besetzt den Schalter, stellt ein, wie viele ihr seid und wie schwer es wird, und liest den Schichtcode vor.',
        'Die anderen geben den Code ein. Ab drei Leuten sucht sich jeder noch einen Platz aus.',
        'Wenn alle sitzen, ruft der Schalter den Ersten herein. Erst dann läuft die Uhr.',
        'Zu jedem Fall gehören drei Angaben: Stempel, Gebühr und Papierfarbe. Die anderen finden sie heraus, der Schalter stempelt.',
        'Meistens sind es fünf Fälle in zehn Minuten, dann ist Feierabend. Jeder falsche Versuch gibt eine Beschwerde, und bei der dritten ist die Schicht vorbei.',
      ],
    },
    desks: {
      title: 'Wer was weiß',
      text: 'Je mehr ihr seid, desto weniger weiß jeder Einzelne.',
      players: (n) => `Zu ${{ 2: 'zweit', 3: 'dritt', 4: 'viert' }[n]}`,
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
              'Grüne Haut, lange Nase, Warze. Blumenkranz auf dem Kopf, Huhn auf der Theke. Sie sagt, er mäht immer noch sonntags, und das vom letzten Jahr läuft jetzt aus.',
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
      },
      feeAndPaper: (fee, paper) => `${fee} Taler, ${paper}`,
      result: 'Richtig gestempelt, auch wenn Wilma das anders sieht. Der Nächste, bitte.',
    },
    trouble: {
      title: 'Was euch dazwischenkommt',
      text: 'Die Macken der Antragsteller könnt ihr vor dem Spiel abschalten, und im Praktikum gibt es keine Störungen. Sonst bringt ab dem zweiten Fall jeder eine mit, in jeder Schicht in anderer Reihenfolge.',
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
      fax: 'Zweimal pro Schicht. Der Schalter sieht Lampe und Symbol, das Archiv kennt die zwei Handgriffe. Vorher wird nicht gestempelt.',
      powerCut:
        'Einmal pro Schicht, für die Amtsleitung zweimal. Am Schalter ist es für einen Fall dunkel, und nur eine Taschenlampe hilft. Fahrt mit dem Finger oder der Maus über das Bild und sucht Kopf, Hut und Mitbringsel. Auch der Kalender hängt im Dunkeln.',
      lunchBreak:
        'Einmal pro Schicht. Der Schalter hat 30 Sekunden lang den Mund voll und sagt nur „mhm“ für Ja und „mm-mm“ für Nein. Die anderen müssen die richtigen Fragen stellen.',
      circulars:
        'Zwei Stück pro Schicht. Der Schalter bekommt nur ein Kennwort, das Archiv öffnet damit den Text. In der Regel gelten beide bis zum Schluss.',
    },
    tips: {
      title: 'Für die erste Runde',
      list: [
        'Wählt auf dem Startbildschirm das Praktikum und stellt die Uhr und die Macken ab. Alles drei könnt ihr später dazunehmen.',
        'Ab drei Leuten sind Störungen, Rundschreiben und Macken nicht mehr Sache des Archivs. Wer sich kümmert, steht am Schalter dabei.',
        'Auf jedem Platz erklärt der Reiter „Ablauf“, was in welcher Reihenfolge zu tun ist.',
        'Nach der Schicht zeigt der Schalter zu jedem Fall die Dauer, eure Fehler und die richtige Lösung. Schaut euch gemeinsam an, wo es gehakt hat.',
        'Tauscht nach jeder Schicht die Rollen. Gebühren, Akten und Störungen sind dann neu.',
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
    caseOf: (n, all) => `Fall ${n} von ${all}`,
    complaints: (n, all) => `Beschwerden ${n} von ${all}`,
    leave: 'Verlassen',
    sure: 'Wirklich?',
    noClock: 'Ohne Uhr',
  },
  waiting: {
    title: 'Gib diesen Code weiter',
    others: (desks) => `Außer dir gibt es: ${desks.join(', ')}.`,
    text: 'Die Uhr läuft erst, wenn du den Ersten hereinrufst. Wartet, bis alle auf ihrem Platz sind.',
    next: 'Der Nächste, bitte',
  },
  counter: {
    scene: 'Eine Gestalt am Schalter',
    form: 'Formular',
    quote: (t) => `„${t}“`,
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
    years: (n) => `${n} Jahre`,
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
    right: (request) => `Richtig gestempelt: ${request}.`,
    circulars: [
      (who) => `Ein Rundschreiben ist da. Nur ${who.the} kann es öffnen.`,
      (who) => `Es gibt zwei Rundschreiben. Nur ${who.the} kann sie öffnen.`,
    ],
    password: 'Kennwort',
  },
  fax: {
    title: 'Das Faxgerät brennt',
    text: (who) =>
      `Erst löschen, dann stempeln. ${who.The} kennt die zwei Handgriffe und ihre Reihenfolge.`,
    label: 'Brennendes Faxgerät mit Lampe und Symbol',
    first: (grip) => `Erster Handgriff: ${grip}.`,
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
  },
  quirks: {
    price: (s) => ` (${s} Sekunden)`,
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
      text: (n) =>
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
      text: (who) =>
        `Auf den Stempeln stehen jetzt andere Wörter. ${who.The} weiß, welches wofür steht.`,
      words: ['Krötenschleim', 'Krötenbein', 'Krötenstein'],
    },
    dwarf: {
      title: 'Da steht jemand hinter der Theke',
      text: (who) =>
        `Man sieht kaum etwas. Beschreib ${who.toThe}, was herausschaut. Dort steht, welcher Hocker passt.`,
      doneTitle: 'Jetzt sieht man etwas',
      stools: ['Dreibein', 'Klapptritt', 'Melkschemel', 'Bierkasten'],
      fits: (stool) => `${stool} passt.`,
      wobbles: (stool) => `${stool} wackelt, er steigt wieder ab.`,
      lost: ' 10 Sekunden verloren.',
    },
    alien: {
      title: 'Fremde Zahlen',
      text: (who) =>
        `Jedes Zeichen ist eine Ziffer. Beschreib sie ${who.toThe}. Dort gibt es ein Wörterbuch.`,
      sign: 'Fremdes Zeichen',
    },
    dragon: {
      title: 'Löcher im Formular',
      text: (who) =>
        `Er musste niesen. Buchstabier ${who.toThe} den Namen und sag die Löcher mit an. Jedes Loch war ein Buchstabe.`,
      hole: 'Brandloch',
    },
    troll: {
      title: 'Zwei Köpfe, zwei Meinungen',
      text: (who) =>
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
      text: (who) =>
        `Sie ist undicht. Beschreib ${who.toThe}, was darin schwimmt. Dort steht, mit welchem Wasser du nachfüllst.`,
      emptyTitle: 'Die Wanne ist leer',
      emptyText: (who) =>
        `Auf dem Trockenen wird nicht gestempelt. Beschreib ${who.toThe}, was in der Wanne liegt, und füll das richtige Wasser nach.`,
      waters: ['Meerwasser', 'Regenwasser', 'Sprudelwasser', 'Leitungswasser'],
      fits: (water) =>
        `${water} ist genau richtig. Die Wanne ist wieder voll, aber immer noch undicht.`,
      wrong: (water) => `${water}? Davon bekommt sie Schuppen. Alles wieder raus.`,
      lost: ' 10 Sekunden verloren.',
    },
    werewolf: {
      title: 'Er frisst das Formular in',
      text: (who) =>
        `Es sei denn, er bekommt das Richtige. Das hängt vom Mond im Fenster über der Tür ab. Beschreib ihn ${who.toThe}.`,
      treats: ['Knochen', 'Bürste', 'Ball'],
      fits: (treat) => `${treat} war richtig. Er wedelt.`,
      wrong: (treat) => `${treat} war falsch.`,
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
    solved: (n, all) => `Erledigt habt ihr ${n} von ${all} Fällen.`,
    used: (time, n) => `Gebraucht: ${time} Minuten, Beschwerden: ${n}.`,
    wanted: (name, request) => `${name} wollte: <b>${request}</b>.`,
    review: 'Fall für Fall',
    case: (n, species) => `Fall ${n}: ${species}`,
    took: (time) => `${time} Minuten`,
    open: 'nicht erledigt',
    fault: (title) => `Störung: ${title}.`,
    fee: (n) => `${n} Taler`,
    correct: (answer) => `Richtig: <b>${answer}</b>`,
    shapeshifter: (as) => `Hat sich als ${as} ausgegeben.`,
    mistakes: {
      answer: (parts) => `Falsch gestempelt: ${parts}`,
      grips: 'Falsche Handgriffe am Faxgerät',
      stool: (stool) => `Falscher Hocker: ${stool}`,
      water: (water) => `Falsches Wasser: ${water}`,
      treat: (treat) => `Formular gefressen, falsch war: ${treat}`,
      ashes: 'Zu Asche zerfallen',
    },
    noMistakes: 'Keine Fehler.',
    swap: 'Tauscht für die nächste Schicht die Rollen. Gebühren und Akten sind dann neu.',
    again: 'Nochmal am Schalter',
    home: 'Zur Rollenwahl',
  },
  archive: {
    choose: {
      title: 'Welcher Platz ist deiner?',
      text: (n) =>
        `Ihr spielt zu ${n === 3 ? 'dritt' : 'viert'}. Sprecht euch ab, jeden Platz gibt es nur einmal.`,
    },
    tabs: {
      steps: 'Ablauf',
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
    rules: {
      text: 'Die Leute sagen am Schalter nicht, wie ihr Antrag heißt. Wähl den, der zu ihrer Geschichte passt. Zu jedem gibt es einen ähnlichen, also achtet auf die Einzelheiten.',
      order: 'Geh die Liste von oben nach unten durch. Die erste Zeile, die passt, gilt.',
    },
    files: {
      text: 'Achte auf die genaue Schreibweise.',
      head: ['Name', 'Mahnungen', 'Hausverbot'],
      yes: 'ja',
      no: 'nein',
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
    witch: ['Hexe', 'Grüne Haut, lange Nase, Warze'],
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
  },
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
      lines: ['Hausverbot in der Akte', 'Vampir', 'Jünger als 100 Jahre', 'Alle anderen'],
    },
    coffinReturn: {
      title: 'Herausgabe eines abgeschleppten Sargs',
      stories: [
        'Gestern stand mein Bett noch zwischen zwei Kombis. Heute stehen da nur noch die Kombis.',
        'Ihre Leute haben ihn mitgenommen. Ich lag drin! Ich bin zu Fuß zurückgekommen.',
        'Eiche, zwei Meter lang, mit Kissen. Ich muss vor Sonnenaufgang wieder rein, wo steht er?',
      ],
      lines: [
        'Mindestens zwei Mahnungen in der Akte',
        'Unterschrift fehlt',
        'Hat eine Topfpflanze dabei (Grabschmuck)',
        'Alle anderen',
      ],
    },
    hauntingPermit: {
      title: 'Spukgenehmigung für Mietwohnungen',
      stories: [
        'Die neuen Mieter schreien immer so. Jetzt wollen sie es schriftlich, dass ich das darf.',
        'Ich rassle nur mit den Ketten, und das auch erst nach 22 Uhr. Dritter Stock, Altbau.',
        'Ich will nachts durch fremde Wände gehen, aber bitte ganz legal.',
      ],
      lines: [
        'Geist ohne Unterschrift (kann keinen Stift halten)',
        'Unterschrift fehlt',
        'Trägt Zylinder',
        'Alle anderen',
      ],
    },
    hauntingComplaint: {
      title: 'Beschwerde über Spuk in Mietwohnungen',
      stories: [
        'Nachts geht jemand durch meine Wand. Ohne anzuklopfen.',
        'Über mir rasselt es ab 22 Uhr mit Ketten. Da wohnt seit 1890 keiner mehr.',
        'Meine Teller fliegen. Ich habe sie nicht geworfen, und ich will, dass das aufhört.',
      ],
      lines: [
        'Geist (befangen)',
        '100 Jahre oder älter (hört ohnehin schlecht)',
        'Trägt Bauhelm (wegen der Teller)',
        'Alle anderen',
      ],
    },
    dragonUpstairs: {
      title: 'Drachenhaltung im dritten Stock',
      stories: [
        'Er ist stubenrein. Meistens. Nur die vielen Treppen runter schafft er es nicht immer.',
        'Haustiere sind erlaubt, von Flügeln stand da nichts. Er startet vom Balkon, unten erschrecken sich die Leute.',
        'Er braucht nur einen Balkon zum Starten, möglichst weit oben. Und einen Feuerlöscher.',
      ],
      lines: [
        'Trägt Bauhelm (vorbildlich)',
        'Hat ein Huhn dabei (Lebendfutter)',
        'Mindestens eine Mahnung in der Akte',
        'Alle anderen',
      ],
    },
    dragonGroundFloor: {
      title: 'Drachenhaltung im Erdgeschoss',
      stories: [
        'Er geht durch die Terrassentür in den Garten. Also, seit gestern durch die Wand daneben.',
        'Treppen mag er nicht, da bleibt er mit den Flügeln hängen. Deshalb wohnen wir ganz unten.',
        'Die Post kommt nicht mehr. Er liegt direkt hinter der Haustür und raucht durch den Briefschlitz.',
      ],
      lines: [
        'Hat ein Huhn dabei (Futter ist gesichert)',
        'Trägt Blumenkranz (Brandgefahr)',
        'Wartenummer gerade',
        'Alle anderen',
      ],
    },
    curseRenewal: {
      title: 'Verlängerung eines Nachbarschaftsfluchs',
      stories: [
        'Er mäht immer noch sonntags. Das vom letzten Jahr läuft jetzt aus, und es wirkt gerade so schön.',
        'Die Warzen gehen bei ihm schon zurück. Ich brauche noch mal zwölf Monate.',
        'Der von nebenan quakt seit gestern nicht mehr. Das muss weitergehen.',
      ],
      lines: [
        'Hexe mit höchstens einer Mahnung',
        'Rote Unterschrift',
        'Hausverbot in der Akte',
        'Wartenummer gerade',
        'Alle anderen',
      ],
    },
    curseFirst: {
      title: 'Erstantrag auf einen Nachbarschaftsfluch',
      stories: [
        'Seit heute hat er eine Trompete. Bisher war ich immer nett.',
        'Er mäht sonntags. Ich dachte an Warzen, aber ich habe so etwas noch nie gemacht.',
        'Der von nebenan soll quaken. Geht das bis Freitag?',
      ],
      lines: [
        'Hexe (darf das ohne Antrag)',
        'Rote Unterschrift (ist es ernst)',
        'Mindestens eine Mahnung in der Akte',
        'Alle anderen',
      ],
    },
    gravityExemption: {
      title: 'Befreiung von der Schwerkraft',
      stories: [
        'Mir fällt ständig alles runter. Ich möchte da nicht mehr mitmachen, wenigstens werktags.',
        'Ich möchte an der Decke schlafen, aber ich komme immer wieder unten an.',
        'Seit Newton wird man ja zu allem gezwungen. Ich will da raus.',
      ],
      lines: [
        'Hat einen Regenschirm dabei',
        'Geist oder Alien (schwebt schon)',
        '100 Jahre oder älter',
        'Alle anderen',
      ],
    },
    gravityReturn: {
      title: 'Rückkehr zur Schwerkraft',
      stories: [
        'Ich klebe nachts an der Decke. Es war lustig, aber jetzt will ich wieder ins Bett.',
        'Meine Suppe bleibt nicht mehr im Teller. Früher ging das doch.',
        'Wenn ich hochspringe, komme ich nicht mehr runter. Machen Sie das bitte rückgängig.',
      ],
      lines: [
        'Hat einen Koffer dabei (schwer genug)',
        'Roboter (zu teuer für den Boden)',
        'Trägt keinen Hut',
        'Alle anderen',
      ],
    },
    shadowExchange: {
      title: 'Umtausch eines Schattens',
      stories: [
        'Der hier läuft immer in die falsche Richtung. Haben Sie noch einen anderen?',
        'Er ist mir zu lang, vor allem abends. Den Kassenzettel habe ich nicht mehr.',
        'Er macht mir alles nach, auch das Peinliche. Ich will einen mit mehr Taktgefühl.',
      ],
      lines: [
        'Vampir (hat gar keinen)',
        'Hat einen Koffer dabei (Schatten liegt bei)',
        'Wartenummer durch 3 teilbar',
        'Alle anderen',
      ],
    },
    shadowLoss: {
      title: 'Verlustmeldung für einen Schatten',
      stories: [
        'Mittags war er noch da, ganz klein, direkt an meinen Füßen. Jetzt ist der Boden leer.',
        'Ich stehe in der Sonne, und neben mir passiert nichts.',
        'Vielleicht ist er mit jemand anderem mitgegangen. Er ist dunkel und so groß wie ich, meistens.',
      ],
      lines: [
        'Vampir (hatte nie einen)',
        'Trägt Zylinder (nachsehen, ob er darunter ist)',
        'Jünger als 100 Jahre',
        'Alle anderen',
      ],
    },
    mondayAbolition: {
      title: 'Abschaffung des Montags',
      stories: [
        'Kaum habe ich mich vom Sonntag erholt, geht es schon wieder los. Der Tag danach muss weg.',
        'Sechs Tage pro Woche reichen völlig. Den einen, an dem alle so gucken wie Sie gerade, brauche ich nicht.',
        'Auf Sonntag könnte doch gleich Dienstag folgen. Das merkt keiner, und alle wären netter.',
      ],
      lines: [
        'Heute ist Montag (steht auf dem Kalender am Schalter)',
        'Trägt Blumenkranz',
        'Roboter (merkt keinen Unterschied)',
        'Alle anderen (gilt ab Dienstag)',
      ],
    },
    weekendExtension: {
      title: 'Verlängerung des Wochenendes',
      stories: [
        'Bis ich ausgeschlafen habe, ist es Sonntagabend. Zwei Tage sind zu kurz, ich brauche drei.',
        'Der Sonntag war gerade so schön. Kann man da hinten nicht noch etwas dranhängen?',
        'Ich will niemandem einen Tag wegnehmen. Ich will nur einen mehr, an dem ich nichts muss.',
      ],
      lines: [
        'Heute ist Freitag (steht auf dem Kalender am Schalter)',
        'Hausverbot in der Akte',
        'Hat einen Koffer dabei (ist schon halb weg)',
        'Alle anderen',
      ],
    },
    timeTravelPast: {
      title: 'Zeitreise in die Vergangenheit',
      stories: [
        'Ich habe 1987 den Herd angelassen. Ich müsste nur kurz hin und nachsehen.',
        'Meine Uroma hat das Kuchenrezept nie aufgeschrieben. Ich frage sie schnell, 1912 war sie noch gut zu Fuß.',
        'Gestern habe ich etwas Dummes gesagt. Ich möchte vorher da sein und mir den Mund zuhalten.',
      ],
      lines: [
        'Troll (die Köpfe wollen in verschiedene Jahre)',
        '100 Jahre oder älter (war schon dort)',
        'Trägt Zylinder (fällt dort nicht auf)',
        'Unterschrift fehlt',
        'Alle anderen',
      ],
    },
    timeTravelFuture: {
      title: 'Zeitreise in die Zukunft',
      stories: [
        'Auf meinem Joghurt steht ein Datum. Ich will nachsehen, was an dem Tag passiert.',
        'Mein anderer Antrag dauert noch neun Jahre. Ich würde gern gleich dorthin, wo er fertig ist.',
        'Ich habe heute einen Baum gepflanzt und will in seinem Schatten sitzen. Am liebsten noch vor dem Abendessen.',
      ],
      lines: [
        'Gestaltwandler (dort erkennt ihn keiner wieder)',
        '100 Jahre oder älter (hat Übung mit der Zeit)',
        'Hat eine Topfpflanze dabei (wer gießt sie so lange?)',
        'Wartenummer durch 3 teilbar',
        'Alle anderen',
      ],
    },
    treasureBurial: {
      title: 'Vergraben eines Schatzes',
      stories: [
        'Zu Hause liegt zu viel Gold herum. Es soll unter die Erde, aber so, dass ich es wiederfinde.',
        'Ich brauche ein tiefes Loch im Stadtpark und jemanden, der nicht fragt, was hineinkommt.',
        'Die Karte mit dem Kreuz habe ich schon gezeichnet. Jetzt muss nur noch die Truhe an die Stelle.',
      ],
      lines: [
        'Drache (legt sich lieber obendrauf)',
        'Hat ein Huhn dabei (scharrt alles wieder frei)',
        'Mindestens eine Mahnung in der Akte',
        'Alle anderen',
      ],
    },
    treasureDig: {
      title: 'Ausgraben eines Schatzes',
      stories: [
        'Auf meiner Karte ist ein Kreuz, und genau da steht jetzt Ihr Parkhaus. Das müsste kurz weg.',
        'Mein Urgroßvater hat im Stadtpark eine Truhe gelassen. Ich habe seine Karte und einen Spaten.',
        'Es liegt seit Jahren unter der alten Eiche, einen Meter tief. Jetzt hätte ich es gern wieder.',
      ],
      lines: [
        'Zwerg (gräbt ohnehin schon)',
        'Mindestens zwei Mahnungen in der Akte',
        'Trägt Bauhelm (vorschriftsmäßig)',
        'Alle anderen',
      ],
    },
  },
};
