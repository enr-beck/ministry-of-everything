/* German texts. en.js has the same structure, tests/check.js compares the two. */
export default {
  locale: 'de-DE',
  name: 'Deutsch',
  title: 'Amt für Alles',
  start: {
    intro:
      'Ein Spiel für zwei bis vier Leute, jeder an einem eigenen Gerät. Einer sieht, wer vor dem Schalter steht. Die anderen kennen die Vorschriften. Redet miteinander, am selben Tisch oder per Sprachchat. Zeigt euch nicht die Bildschirme.',
    players: 'Wie viele spielt ihr?',
    language: 'Sprache',
    update:
      'Es gibt eine neue Version. Alle müssen dieselbe haben, sonst passen die Fälle nicht zusammen.',
    reload: 'Neu laden',
    version: (v) => `Version ${v}. Sie muss auf allen Geräten gleich sein.`,
    counter: 'Schalter',
    counterIntro:
      'Du beschreibst, wer da steht, liest vor, was die Person erzählt, und gibst das Formular durch. Dann stempelst du. Fünf Fälle, bei drei Beschwerden ist Schluss.',
    withClock: '10 Minuten',
    noClock: 'Ohne Uhr',
    quirks: 'Antragsteller haben Macken',
    openCounter: 'Schalter besetzen',
    office: 'Archiv, Kasse und mehr',
    officeIntro:
      'Du hast Vorschriften, Akten und Gebühren. Ab drei Leuten teilt ihr sie unter euch auf. Den Schichtcode sagt dir der Schalter. Er bestimmt auch die Sprache.',
    code: 'Schichtcode',
    enterOffice: 'Platz nehmen',
    badCode: 'Diesen Code gibt es nicht. Lass ihn dir noch einmal buchstabieren.',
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
      (who) => `Zwei Rundschreiben gelten. Nur ${who.the} kann sie öffnen.`,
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
  },
  end: {
    stamp: { done: 'Feierabend', time: 'Amt geschlossen', complaints: 'Dienstaufsicht' },
    title: {
      done: 'Alle fünf Fälle erledigt.',
      time: 'Die Zeit ist um.',
      complaints: 'Drei Beschwerden waren zu viel.',
    },
    solved: (n, all) => `Erledigt habt ihr ${n} von ${all} Fällen.`,
    used: (time, n) => `Gebraucht: ${time} Minuten, Beschwerden: ${n}.`,
    wanted: (name, request) => `${name} wollte: <b>${request}</b>.`,
    correct: (stamp, fee, paper) =>
      `Hier wäre richtig gewesen: <b>${stamp}, ${fee} Taler, ${paper}</b>.`,
    swap: 'Tauscht für die nächste Schicht die Rollen. Gebühren, Akten und Störungen sind dann neu.',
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
            'Hilf dem Schalter, wenn ein Wesen Ärger macht oder das Faxgerät brennt.',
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
            'Hilf dem Schalter, wenn ein Wesen Ärger macht oder das Faxgerät brennt.',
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
    },
    circulars: {
      title: 'Rundschreiben öffnen',
      text: 'Das Kennwort steht beim Schalter. Ein Rundschreiben gilt ab dem Fall, bei dem es eintrifft, bis zum Schluss.',
      password: 'Kennwort',
      open: 'Öffnen',
      unknown: 'Kennwort unbekannt. Prüft die Schreibweise und ob ihr denselben Schichtcode habt.',
      both: 'Beide gelten. Wende sie von oben nach unten auf das Ergebnis an.',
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
  },
  hats: { none: 'ohne', topHat: 'Zylinder', hardHat: 'Bauhelm', flowers: 'Blumenkranz' },
  items: { umbrella: 'Regenschirm', chicken: 'Huhn', suitcase: 'Koffer', plant: 'Topfpflanze' },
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
  },
};
