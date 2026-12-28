/* English texts, same structure as de.js. The stories and names are adapted rather than translated. */
export default {
  locale: 'en-GB',
  name: 'English',
  title: 'Ministry of Everything',
  start: {
    intro:
      'A game for two to four people, each on their own device. One of you sees who is standing at the counter. The others know the rules. Talk to each other, at the same table or in a voice chat. Don’t show each other your screens.',
    howToPlay: 'How to play, with an example',
    players: 'How many of you are playing?',
    language: 'Language',
    colours: 'Colours',
    version: (v) => `Version ${v}. It has to be the same on every device.`,
    counter: 'Counter',
    counterIntro:
      'You describe who is standing there, read out what they tell you and pass on the form. Then you stamp. Three complaints end the shift.',
    level: 'How difficult should it be?',
    levels: {
      internship: {
        name: 'Internship',
        text: (cases, minutes) =>
          `${cases} cases in ${minutes} minutes, without faults. Good for your first round.`,
      },
      clerk: {
        name: 'Clerk',
        text: (cases, minutes) => `${cases} cases in ${minutes} minutes, with faults.`,
      },
      headOfOffice: {
        name: 'Head of office',
        text: (cases, minutes) => `${cases} cases in ${minutes} minutes, with even more faults.`,
      },
    },
    withClock: 'With a clock',
    quirks: 'Applicants have quirks',
    openCounter: 'Open the counter',
    office: 'Archive, cashier and more',
    officeIntro:
      'You have the rules, files and fees. With three or more players you share them out. The counter tells you the shift code. It also sets the language.',
    code: 'Shift code',
    enterOffice: 'Take a seat',
    badCode: 'There is no such code. Ask the counter to spell it again.',
    olderCode:
      'The counter has an older version than this device, so the cases would not match. They have to leave the shift, reload and tell you the new code.',
    newerCode:
      'The counter has a newer version than this device, so the cases would not match. Reload here, then enter the code again.',
  },
  update: {
    now: 'There is a new version. Everyone needs the same one, otherwise the cases don’t match.',
    later: 'There is a new version. Finish this shift first, then everyone reloads.',
    reload: 'Reload',
  },
  /* The entries themselves are in CHANGELOG.md */
  changelog: {
    title: 'What’s new?',
    back: 'Back',
    unread: 'Unread',
    unreadCount: (n) => `${n} unread`,
    today: 'Today',
    yesterday: 'Yesterday',
    newer: 'Newer',
    older: 'Older',
    page: (n, all) => `Page ${n} of ${all}`,
  },
  howToPlay: {
    title: 'How to play',
    toGame: 'To the game',
    intro:
      'Together you are an overworked public office. One of you sits at the counter and sees who is standing there. The others know the rules. You only get the stamp right if you talk to each other. This page shows how, with one complete case as an example.',
    start: {
      title: 'Getting started',
      steps: [
        'Everyone opens the game on their own device. Sit at the same table or join a voice chat, and don’t show each other your screens.',
        'One of you opens the counter, sets the number of players and the difficulty, and reads out the shift code.',
        'The others enter the code. With three or more players, everyone then chooses a desk.',
        'When everyone is ready, the counter calls in the first applicant. Only then does the clock start.',
        'Each case needs three things: a stamp, a fee and a paper colour. The others work them out, the counter does the stamping.',
        'Usually you have ten minutes for five cases. Every wrong attempt is a complaint, and the third one ends the shift.',
      ],
    },
    desks: {
      title: 'Who knows what',
      text: 'The more of you there are, the less each of you knows.',
      players: (n) => `${{ 2: 'Two', 3: 'Three', 4: 'Four' }[n]} players`,
      counter: 'Applicant, form, stamps',
    },
    example: {
      title: 'An example case',
      text: 'There are two of you, and this is the second case of your shift. Steven is at the counter and wants something. They won’t say what exactly.',
      counterSees: 'Only the counter sees this',
      talk: 'How you talk it through',
      steps: {
        request: {
          title: 'Who is it, and what do they want?',
          lines: [
            [
              'counter',
              'Green skin, long nose, wart. A flower crown, and a chicken on the counter. They say he still mows on Sundays, and the one from last year is running out.',
            ],
            [
              'archive',
              'So it’s a witch. And what is running out, a contract? Oh, a curse! First-time or renewal? It’s running out, so it’s a renewal.',
            ],
          ],
          note: 'Nobody tells you what their request is called. Each has a similar one with different rules, so the exact words matter.',
        },
        file: {
          title: 'Which file is the right one?',
          lines: [
            ['counter', 'The name is Steven Smith.'],
            ['archive', 'Oh dear. Three warnings, and banned. Wait, is that with a V or with PH?'],
            ['counter', 'With a V! And Smith with an I.'],
            ['archive', 'Different file. Only one warning, not banned.'],
          ],
          note: 'Always have names spelled out. The wrong file would have led to Room 404 and 13 crowns here, and that is a complaint.',
        },
        stamp: {
          title: 'Which stamp?',
          lines: [
            ['archive', 'Witch with one warning at most, that’s the very first line. Approved.'],
          ],
          note: 'The first line that fits always applies. That is why the red signature in the second line no longer matters.',
        },
        feeAndPaper: {
          title: 'Which fee, which paper?',
          lines: [
            ['archive', 'Witches pay 13 crowns. How old are they?'],
            ['counter', '212.'],
            ['archive', 'One step down, so 5. And the signature?'],
            ['counter', 'Red. It’s still dripping.'],
            ['archive', 'Then it’s yellow paper. Never mind the chicken.'],
          ],
          note: 'Without the red signature, the chicken would have decided, and the paper would be blue.',
        },
        circular: {
          title: 'Does a circular apply?',
          lines: [
            ['counter', 'Stop, there’s a circular here as well. The password is Octopus.'],
            [
              'archive',
              'Hang on … Approved and Rejected have been swapped. So it’s Rejected after all.',
            ],
          ],
          note: 'A circular usually changes the finished result. It applies from now on until the end, to all the cases that follow as well.',
        },
        curse: {
          title: 'And which stamp is that now?',
          lines: [
            ['counter', 'They’ve cursed the stamps. These say Toadstool, Toadstone and Toadspool.'],
            ['archive', 'Rejected is Toadstone.'],
            ['counter', 'Toadstone, 5 crowns, yellow. They’re glaring at me. So is the chicken.'],
          ],
          note: 'That is the witch’s quirk. Nearly every being has its own.',
        },
      },
      feeAndPaper: (fee, paper) => `${fee} crowns, ${paper}`,
      result: 'Stamped correctly, even if Steven sees it differently. Next, please.',
    },
    trouble: {
      title: 'What gets in your way',
      text: 'You can turn off the applicants’ quirks before the game, and an internship has no faults. Otherwise, from the second case on, each one comes with a fault, in a different order in every shift.',
      species: {
        vampire:
          'Has to leave before sunrise. After 90 seconds they crumble to ashes, and you have a complaint. Without a clock the curtains stay drawn.',
        ghost: 'The form fades and is empty after 20 seconds. Read it out quickly and take notes.',
        robot:
          'Half of the form is missing, and it only answers yes or no. After three questions it overheats. Agree first on what you need to know.',
        witch:
          'Curses the stamps. They then have different words on them, and only the archive can look up which is which.',
        dwarf:
          'Hardly reaches the counter. Describe what is sticking out, and the archive knows which stool fits.',
        alien:
          'Writes numbers in signs of its own. The archive has a dictionary, but one digit has been torn out.',
        dragon:
          'Sneezes holes into the form. Letters of the name are missing, and the archive works out the right file from what is left.',
        troll:
          'The two heads contradict each other about age and signature. The archive knows how to recognise the honest one.',
        shapeshifter:
          'Pretends to be a vampire or a witch and even copies their quirk. Only one detail is wrong. Whoever misses it charges the wrong fee.',
      },
      fax: 'Twice in every shift. The counter sees the lamp and the symbol, the archive knows the two steps. No stamping until it is out.',
      powerCut:
        'Once in every shift, twice for the head of office. The counter is dark for one case, and all you have is a torch. Move your finger or the mouse over the picture and look for the head, the hat and the item. The calendar is in the dark as well.',
      lunchBreak:
        'Once in every shift. For 30 seconds the counter has their mouth full and only says “mhm” for yes and “mm-mm” for no. The others have to ask the right questions.',
      circulars:
        'Two in every shift. The counter only gets a password, which the archive uses to open the text. As a rule, both apply until the end.',
    },
    tips: {
      title: 'For your first round',
      list: [
        'Choose the internship on the start screen, and turn off the clock and the quirks. You can add all three later.',
        'With three or more players, faults, circulars and quirks are no longer the archive’s job. The counter’s screen says who can help.',
        'At every desk, the “Steps” tab explains what to do and in which order.',
        'After the shift, the counter shows how long each case took, your mistakes and the correct answer. Look at it together to see where you got stuck.',
        'Swap roles after every shift. The rules, fees, files and faults will be new.',
      ],
    },
  },
  colours: {
    greyGreen: 'Grey-green',
    cream: 'Cream',
    pink: 'Pink',
    doveBlue: 'Dove blue',
    lilac: 'Lilac',
    mint: 'Mint',
    apricot: 'Apricot',
    stoneGrey: 'Stone grey',
    nightShift: 'Night shift',
  },
  bar: {
    code: 'Code',
    caseOf: (n, all) => `Case ${n} of ${all}`,
    complaints: (n, all) => `Complaints ${n} of ${all}`,
    leave: 'Leave',
    sure: 'Really?',
    noClock: 'No clock',
  },
  waiting: {
    title: 'Pass on this code',
    others: (desks) => `Besides you there is: ${desks.join(', ')}.`,
    text: 'The clock only starts when you call in the first applicant. Wait until everyone is at their desk.',
    next: 'Next, please',
  },
  counter: {
    scene: 'Somebody at the counter',
    form: 'Form',
    quote: (t) => `“${t}”`,
    fields: {
      request: 'Request',
      name: 'Name',
      number: 'Queue number',
      age: 'Age',
      species: 'Kind of being',
      signature: 'Signature',
    },
    requestAnswer: 'can’t remember',
    speciesAnswer: 'none of your business',
    years: (n) => `${n} years`,
    signature: { blue: 'Signature in blue', red: 'Signature in red' },
    stamp: 'Stamp',
    fee: 'Fee in crowns',
    paper: 'Paper for the copy',
    submit: 'Stamp it',
    incomplete: 'The stamp, the fee or the paper is still missing.',
    wrong: [
      '',
      'Complaint! One of the three was wrong.',
      'Complaint! Two of the three were wrong.',
      'Complaint! All three were wrong.',
    ],
    right: (request) => `Stamped correctly: ${request}.`,
    circulars: [
      (who) => `A circular has arrived. Only ${who.the} can open it.`,
      (who) => `There are two circulars. Only ${who.the} can open them.`,
    ],
    password: 'Password',
  },
  fax: {
    title: 'The fax machine is on fire',
    text: (who) => `Put it out first, then stamp. ${who.The} knows the two steps and their order.`,
    label: 'Burning fax machine with a lamp and a symbol',
    first: (grip) => `First step: ${grip}.`,
    worse: 'The fire is bigger than before. Try again.',
    worseTimed: 'The fire is bigger than before. 15 seconds lost.',
  },
  faults: {
    powerCut: {
      title: 'Power cut',
      text: 'Only your torch still works. Move it over the picture and find out who is standing there. The light will be back for the next case.',
    },
    lunchBreak: {
      title: 'Lunch break',
      text: 'Your mouth is full. Only say “mhm” for yes and “mm-mm” for no until the time is up. The others have to ask you questions.',
      label: 'Cheese sandwich with a bite taken out',
      doneTitle: 'All swallowed',
      doneText: 'You may talk again. The crumbs on the form are part of the file now.',
    },
  },
  quirks: {
    price: (s) => ` (${s} seconds)`,
    vampire: {
      title: 'Sunrise in',
      text: 'Stamp the form before then, or the applicant crumbles.',
      noClockTitle: 'The curtains are drawn',
      noClockText: 'Without a clock, the sun doesn’t rise either. Take your time.',
      ashesTitle: 'Nothing but ashes',
      ashesText:
        'The sun was faster. That is a complaint. The request still stands, and at least the ashes are in no hurry.',
      unharmedTitle: 'The sun is up',
      unharmedText: 'They are still standing there, not crumbling at all. Odd for a vampire.',
    },
    ghost: {
      fading: 'The form is fading',
      empty: 'The form is empty',
      text: 'Pass on the form quickly. Whoever is listening should take notes.',
      refill: 'Have it filled in again',
    },
    robot: {
      title: 'Only answers yes or no',
      text: (n) =>
        `Three questions, then it overheats. Agree first on what you really need to know. ${n} left.`,
      error: 'ERROR 17',
      yes: 'YES',
      no: 'NO',
      restart: 'Restart for three more questions',
      questions: {
        old: 'Are you 100 years old or older?',
        signed: 'Did you sign the form?',
        signedRed: 'Did you sign in red?',
        evenNumber: 'Is your queue number even?',
        byThree: 'Can your queue number be divided by 3?',
      },
    },
    witch: {
      title: 'The stamps are cursed',
      text: (who) =>
        `The stamps now have different words on them. ${who.The} knows which is which.`,
      words: ['Toadstool', 'Toadstone', 'Toadspool'],
    },
    dwarf: {
      title: 'Somebody is behind the counter',
      text: (who) =>
        `You can hardly see anything. Tell ${who.toThe} what is sticking out, and you will hear which stool fits.`,
      doneTitle: 'Now you can see them',
      stools: ['Tripod', 'Stepladder', 'Milking stool', 'Beer crate'],
      fits: (stool) => `${stool}: a perfect fit.`,
      wobbles: (stool) => `${stool}: too wobbly, they climb down again.`,
      lost: ' 10 seconds lost.',
    },
    alien: {
      title: 'Alien numbers',
      text: (who) => `Every sign is a digit. Describe them to ${who.toThe}, there is a dictionary.`,
      sign: 'Alien sign',
    },
    dragon: {
      title: 'Holes in the form',
      text: (who) =>
        `They had to sneeze. Spell the name to ${who.toThe}, and mention the holes too. Each hole used to be one letter.`,
      hole: 'Burnt hole',
    },
    troll: {
      title: 'Two heads, two opinions',
      text: (who) =>
        `One of the two is lying, about both age and signature. Describe both heads to ${who.toThe}, and you will hear which one is honest.`,
      heads: ['left', 'right'],
      unsigned: 'nothing',
      marks: {
        noseRing: 'Nose ring',
        eyePatch: 'Eye patch',
        plaster: 'Plaster on the cheek',
        monocle: 'Monocle',
      },
    },
  },
  end: {
    stamp: { done: 'Closing time', time: 'Office closed', complaints: 'Under review' },
    title: {
      done: 'All cases done.',
      time: 'Time is up.',
      complaints: 'Three complaints were too many.',
    },
    solved: (n, all) => `You finished ${n} of ${all} cases.`,
    used: (time, n) => `Time: ${time} minutes, complaints: ${n}.`,
    wanted: (name, request) => `What ${name} wanted: <b>${request}</b>.`,
    review: 'Case by case',
    case: (n, species) => `Case ${n}: ${species}`,
    took: (time) => `${time} minutes`,
    open: 'not finished',
    fault: (title) => `Fault: ${title}.`,
    fee: (n) => `${n} crowns`,
    correct: (answer) => `Correct: <b>${answer}</b>`,
    shapeshifter: (as) => `Pretended to be a ${as.toLowerCase()}.`,
    mistakes: {
      answer: (parts) => `Stamped wrong: ${parts}`,
      grips: 'Wrong steps at the fax machine',
      stool: (stool) => `Wrong stool: ${stool}`,
      ashes: 'Crumbled to ashes',
    },
    noMistakes: 'No mistakes.',
    swap: 'Swap roles for the next shift. The rules, fees and files will be new.',
    again: 'Counter again',
    home: 'Choose a role',
  },
  archive: {
    choose: {
      title: 'Which desk is yours?',
      text: (n) =>
        `There are ${n === 3 ? 'three' : 'four'} of you. Agree on who sits where, there is only one of each desk.`,
    },
    tabs: {
      steps: 'Steps',
      rules: 'Rules',
      files: 'Files',
      fees: 'Fees',
      papers: 'Paper',
      fax: 'Faults',
      circulars: 'Circulars',
      quirks: 'Quirks',
    },
    steps: {
      title: 'How to handle a case',
      lists: {
        2: {
          archive: [
            'Have the counter read out what the applicant says, and work out which request it is.',
            'Find out what kind of being is at the counter.',
            'Have the name spelled out and look up the file.',
            'Work out the stamp, the fee and the paper.',
            'Apply the circulars you have opened.',
            'Tell the counter all three results.',
          ],
        },
        3: {
          archive: [
            'Have the counter read out what the applicant says, and work out which request it is.',
            'Find out what kind of being is at the counter.',
            'Have the name spelled out and look up the file.',
            'Tell the cashier which being it is and how many warnings it has.',
            'Work out the stamp and tell the cashier.',
          ],
          cashier: [
            'Help the counter when a being causes trouble or there is a fault.',
            'Ask the archive for the being and its warnings, and the counter for age, item and signature.',
            'Work out the fee and the paper, and get the stamp from the archive.',
            'Apply the circulars you have opened to all three results.',
            'Tell the counter all three results.',
          ],
        },
        4: {
          archive: [
            'Have the counter read out what the applicant says, and work out which request it is.',
            'Find out what kind of being is at the counter.',
            'Have the name spelled out and look up the file.',
            'Tell the cashier which being it is and how many warnings it has.',
            'Work out the stamp and tell the caretaker.',
          ],
          cashier: [
            'Ask the archive for the being and its warnings.',
            'Ask the counter for age, item and signature.',
            'Work out the fee and the paper and tell the caretaker both.',
          ],
          caretaker: [
            'Help the counter when a being causes trouble or there is a fault.',
            'Open the circulars. The counter has the password.',
            'Get the stamp from the archive, and the fee and paper from the cashier.',
            'Apply the circulars to all three results.',
            'Tell the counter all three results.',
          ],
        },
      },
      speciesTitle: 'Who is who',
      speciesText: 'What they get up to is listed under Quirks.',
      head: ['Being', 'Looks like'],
    },
    rules: {
      text: 'People at the counter don’t say what their request is called. Choose the one that fits their story. Each has a similar one, so mind the details.',
      order:
        'Go through the list from top to bottom. The first line that fits applies. The next shift may have different rules, so don’t rely on your memory.',
    },
    files: {
      text: 'Mind the exact spelling.',
      head: ['Name', 'Warnings', 'Banned'],
      yes: 'yes',
      no: 'no',
    },
    fees: {
      title: 'Fee by being',
      head: ['Being', 'Crowns'],
      text: 'The steps are 0, 5, 13 and 40. Then, in this order:',
      list: [
        '100 years or older: one step down, 0 stays 0.',
        'Two or more warnings: one step up, 40 stays 40.',
      ],
    },
    papers: {
      title: 'Paper by item',
      head: ['Has brought', 'Paper'],
      text: 'Exception: with a red signature it is always <b>yellow</b>, whatever they brought.',
    },
    fax: {
      title: 'When the fax machine is on fire',
      text: 'Ask for the colour of the lamp and the symbol on the display.',
      head: ['Lamp', 'Symbol', 'First, then'],
      then: ', then ',
      powerCut: 'When the power is out',
      powerCutText:
        'The counter only sees what the torch is pointing at. Ask for the face, the hat and the item one by one, and for the calendar if you need it.',
      lunchBreak: 'When the counter only says “mhm”',
      lunchBreakText:
        'Then it is lunch break, and their mouth is full for 30 seconds. “Mhm” means yes, “mm-mm” means no. Ask whatever can be answered that way: Is it a ghost? Are they wearing a hat? Is the signature red?',
    },
    circulars: {
      title: 'Open a circular',
      text: 'The counter has the password. A circular applies from the case in which it arrives until the end.',
      password: 'Password',
      open: 'Open',
      unknown: 'Unknown password. Check the spelling, and that you both have the same shift code.',
      both: 'Go through them from top to bottom.',
    },
    quirks: {
      text: 'Nearly every being causes trouble in its own way. Here is how you can help the counter.',
      dwarf: 'Dwarf: the right stool',
      dwarfText: 'Ask what is sticking out above the counter.',
      dwarfHead: ['You can see', 'Stool'],
      bald: 'Just a bald head',
      witch: 'Witch: cursed stamps',
      witchHead: ['The stamp says', 'It stamps'],
      witchText: 'Work out the result first, circulars included, then tell the counter the word.',
      alien: 'Alien: dictionary of digits',
      alienText: 'One digit has been torn out. If no sign fits, it is that one.',
      alienHead: ['Sign', 'Digit'],
      troll: 'Troll: the honest head',
      trollText:
        'There are two answers for age and signature, but only one head is honest. Have both described to you and go through the list from top to bottom. Whoever has the first feature that comes up is telling the truth.',
      shapeshifter: 'Shapeshifter: false vampire, false witch',
      shapeshifterText:
        'They copy everything, even the quirk, but one feature is wrong. Check all three for every vampire and every witch. If one is wrong, the fee and the rules for shapeshifters apply.',
      shapeshifterHead: ['Real', 'Only with all three features'],
      dragon: 'Dragon: holes in the form',
      dragonText:
        'Have every letter and every hole of the name read out to you. A hole is exactly one letter. Only one file ever fits.',
      robot: 'Robot: only yes or no',
      robotText:
        'The counter may ask three questions, about age, signature and queue number. Three are always enough if you agree first on what matters.',
      ghost: 'Ghost: fading form',
      ghostText:
        'It is empty after 20 seconds. Write down the name, age, queue number and signature right away.',
      vampire: 'Vampire: sunrise',
      vampireText:
        'You have 90 seconds, after that you get a complaint. It is best to look for the file first.',
    },
  },
  desks: {
    archive: { name: 'Archive', the: 'the archive', The: 'The archive', toThe: 'the archive' },
    cashier: { name: 'Cashier', the: 'the cashier', The: 'The cashier', toThe: 'the cashier' },
    caretaker: {
      name: 'Caretaker',
      the: 'the caretaker',
      The: 'The caretaker',
      toThe: 'the caretaker',
    },
  },
  stamps: ['Approved', 'Rejected', 'Room 404'],
  papers: ['pink', 'yellow', 'blue'],
  species: {
    vampire: ['Vampire', 'Very pale, pointed fangs, high collar'],
    ghost: ['Ghost', 'White sheet, no feet, slightly see-through'],
    robot: ['Robot', 'Square head, rivets, grille for a mouth'],
    witch: ['Witch', 'Green skin, long nose, wart'],
    dwarf: ['Dwarf', 'Barely above the counter, sometimes out of sight, huge beard'],
    alien: ['Alien', 'Purple, three eyes'],
    dragon: ['Dragon', 'Turquoise scales, horns, little clouds of smoke'],
    troll: ['Troll', 'Two heads on one body'],
    shapeshifter: [
      'Shapeshifter',
      'Grey and smooth like putty, or a vampire or a witch with one wrong feature',
    ],
  },
  hats: { none: 'none', topHat: 'Top hat', hardHat: 'Hard hat', flowers: 'Flower crown' },
  items: { umbrella: 'Umbrella', chicken: 'Chicken', suitcase: 'Suitcase', plant: 'Potted plant' },
  /* As short as on the calendar at the counter */
  days: { monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed', thursday: 'Thu', friday: 'Fri' },
  lamps: { red: 'red', white: 'white', blue: 'blue' },
  symbols: { snail: 'Snail', pretzel: 'Pretzel', anchor: 'Anchor' },
  grips: ['Pull the plug', 'Talk nicely to it', 'Feed it paper', 'Kick it'],
  names: [
    ['Catherine Clark', 'Catherine Clarke', 'Katherine Clark'],
    ['Stephen Smith', 'Steven Smith', 'Steven Smyth'],
    ['John Reed', 'Jon Reed', 'John Read'],
    ['Geoffrey Brown', 'Jeffrey Brown', 'Jeffrey Browne'],
    ['Ann Gray', 'Anne Gray', 'Anne Grey'],
    ['Philip Moore', 'Phillip Moore', 'Philip More'],
    ['Alan Taylor', 'Allan Taylor', 'Alan Tayler'],
    ['Barbara Hughes', 'Barbra Hughes', 'Barbara Hewes'],
    ['Bryan Walsh', 'Brian Walsh', 'Bryan Welsh'],
    ['Clive Rogers', 'Clive Rodgers', 'Clyve Rogers'],
    ['Deborah Elliott', 'Deborah Elliot', 'Debra Elliott'],
    ['Dennis Webb', 'Denis Webb', 'Dennis Web'],
    ['Edith Byrne', 'Edith Burn', 'Edith Byrn'],
    ['Eleanor White', 'Elinor White', 'Eleanor Whyte'],
    ['Frances Carr', 'Francis Carr', 'Frances Karr'],
    ['Frederick Cook', 'Frederic Cook', 'Frederick Cooke'],
    ['Graham Pearce', 'Graeme Pearce', 'Graham Pierce'],
    ['Harriet Shaw', 'Harriett Shaw', 'Harriet Shore'],
    ['Hugh Marsh', 'Huw Marsh', 'Hew Marsh'],
    ['Ian Phillips', 'Iain Phillips', 'Ian Philips'],
    ['Isobel Wood', 'Isabel Wood', 'Isobel Would'],
    ['Joanne Wright', 'Joann Wright', 'Joanne Right'],
    ['Kathleen Price', 'Cathleen Price', 'Kathleen Pryce'],
    ['Kenneth Nicholls', 'Kenneth Nichols', 'Kenneth Nickels'],
    ['Laurence Hayes', 'Lawrence Hayes', 'Laurence Hays'],
    ['Lesley Harris', 'Leslie Harris', 'Leslie Harriss'],
    ['Marjorie Lee', 'Margery Lee', 'Marjorie Leigh'],
    ['Matthew Stuart', 'Mathew Stuart', 'Matthew Stewart'],
    ['Neil Davis', 'Neal Davis', 'Neil Davies'],
    ['Nicola Connor', 'Nichola Connor', 'Nicola Conner'],
    ['Oliver Lowe', 'Olliver Lowe', 'Oliver Low'],
    ['Olivia Hart', 'Olyvia Hart', 'Olivia Heart'],
    ['Penelope Fry', 'Penelopy Fry', 'Penelope Frye'],
    ['Rebecca Cole', 'Rebekah Cole', 'Rebecca Coal'],
    ['Rupert Knight', 'Rupert Night', 'Rupert Nite'],
    ['Sarah Thompson', 'Sara Thompson', 'Sarah Thomson'],
    ['Theresa Green', 'Teresa Green', 'Theresa Greene'],
    ['Timothy Dixon', 'Timothy Dickson', 'Timothy Dicksen'],
    ['Unity Page', 'Unity Paige', 'Unity Payge'],
    ['Ursula Bailey', 'Ursula Bayley', 'Ursula Baillie'],
    ['Victor Lloyd', 'Viktor Lloyd', 'Victor Loyd'],
    ['Vivian Marshall', 'Vivien Marshall', 'Vivian Marshal'],
    ['Walter Sommers', 'Walter Summers', 'Walter Somers'],
    ['Winifred Poole', 'Winnifred Poole', 'Winifred Pool'],
    ['Yasmin Miles', 'Yasmine Miles', 'Yasmin Myles'],
    ['Yvonne Fraser', 'Evonne Fraser', 'Yvonne Frazer'],
    ['Zachary Dean', 'Zachery Dean', 'Zachary Deane'],
    ['Zoe Gardner', 'Zoey Gardner', 'Zoe Gardiner'],
  ],
  passwords: ['OCTOPUS', 'PAPERCLIP', 'STARDUST', 'RUBBERPLANT', 'INKPAD', 'CONFETTI'],
  circulars: {
    stampsSwapped:
      'New ink, old stamps: Approved and Rejected have been swapped. Where the result is Approved, stamp Rejected, and the other way round.',
    coffeePrice: 'Coffee has become more expensive. Every fee goes up one step, 40 stays 40.',
    noPink: 'We are out of pink paper. Where the result is pink, use blue.',
    no404: 'Room 404 could not be found. Anyone who would have to go there is rejected.',
    noYellow: 'Yellow paper is now for management only. Where the result is yellow, use pink.',
    secondSignature:
      'Approvals need a second signature, and you get that in Room 404. Where the result is Approved, stamp Room 404.',
    plantsWelcome: 'Potted plants improve the air. Anyone who has brought one is always approved.',
    sale: 'Everything must go! Every fee goes down one step, 0 stays 0.',
    rejectionFee: 'Rejecting is hard work. Anyone who is rejected pays one step more, 40 stays 40.',
    chickenFee:
      'Chickens now count as an accompanying person. Anyone who has brought one pays one step more, 40 stays 40.',
    blueWashed: 'The blue paper was washed too hot. Where the result is blue, use pink.',
    approvedYellow: 'Good news should shine. Anyone who is approved always gets yellow paper.',
    hatsOff:
      'Hats, helmets and flower crowns count as taken off inside the building. Whoever looks up the rules pretends that nobody has anything on their head. Only the dwarf’s stool still depends on it.',
    warningsExpired:
      'All warnings have expired. For the rules and the fee, every file counts as if it said 0 warnings.',
    joke: 'The previous circular was a joke by the post room. It no longer applies from now on.',
  },
  requests: {
    coffinParking: {
      title: 'Overnight parking permit for a coffin',
      stories: [
        'I’m really only there until sunrise. And it’s not a car, you lie down in it.',
        'My bed stands between two vans at night. I just want it to be allowed to stay there.',
        'It’s oak, two metres long, and I don’t need the space during the day.',
      ],
      versions: [
        ['Banned according to the file', 'Vampire', 'Younger than 100 years', 'Everyone else'],
        [
          'Has a suitcase with them (looks like a longer stay)',
          'Vampire (has a space in the crypt)',
          'Red signature',
          'Queue number is even',
          'Everyone else',
        ],
        [
          '100 years or older (regular customer)',
          'At least two warnings in the file (double-parks)',
          'Wears a hard hat (will put up the sign themselves)',
          'Everyone else',
        ],
      ],
    },
    coffinReturn: {
      title: 'Return of a towed coffin',
      stories: [
        'Yesterday my bed was still between two vans. Today there are only the vans.',
        'Your people took it away. I was in it! I had to walk back.',
        'Oak, two metres long, with a pillow. I have to be back in it before sunrise, so where is it?',
      ],
      versions: [
        [
          'At least two warnings in the file',
          'Signature is missing',
          'Has a potted plant with them (grave decoration)',
          'Everyone else',
        ],
        [
          'Vampire (has to identify it first)',
          'Banned according to the file',
          'Signature is missing (the pen is still in the coffin)',
          'Wears a top hat (that’s the undertaker)',
          'Everyone else',
        ],
        [
          'Has a suitcase with them (has lived out of it long enough)',
          'At least one warning in the file (has to pay first)',
          '100 years or older (slept through the deadline)',
          'Everyone else',
        ],
      ],
    },
    hauntingPermit: {
      title: 'Permit to haunt rented flats',
      stories: [
        'The new tenants always scream like that. Now they want it in writing that I’m allowed to.',
        'I only rattle my chains, and never before 10 pm. Third floor, old building.',
        'I want to walk through other people’s walls at night, but legally, please.',
      ],
      versions: [
        [
          'Ghost without a signature (can’t hold a pen)',
          'Signature is missing',
          'Wears a top hat',
          'Everyone else',
        ],
        [
          'Ghost (should pay some rent first)',
          'Wears a flower crown (doesn’t scare anyone)',
          '100 years or older (was haunting before there were tenants)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Doesn’t wear a hat (no haunting without headgear)',
          'Red signature (scary enough)',
          'Banned according to the file (would still get in through the wall)',
          'Everyone else',
        ],
      ],
    },
    hauntingComplaint: {
      title: 'Complaint about haunting in rented flats',
      stories: [
        'Somebody walks through my wall at night. Without knocking.',
        'Chains rattle above me from 10 pm. Nobody has lived up there since 1890.',
        'My plates are flying. I didn’t throw them, and I want it to stop.',
      ],
      versions: [
        [
          'Ghost (biased)',
          '100 years or older (hard of hearing anyway)',
          'Wears a hard hat (because of the plates)',
          'Everyone else',
        ],
        [
          'Has a chicken with them (that was the noise)',
          'Ghost (is turning themselves in)',
          'Signature is missing (still shaking)',
          'Everyone else',
        ],
        [
          'Banned according to the file',
          '100 years or older (knew the ghost in person)',
          'Queue number is even',
          'Everyone else',
        ],
      ],
    },
    dragonUpstairs: {
      title: 'Keeping a dragon on the third floor',
      stories: [
        'He’s house-trained. Mostly. He just doesn’t always make it down all those stairs.',
        'Pets are allowed, nobody mentioned wings. He takes off from the balcony and startles the people below.',
        'All he needs is a balcony to take off from, as high up as possible. And a fire extinguisher.',
      ],
      versions: [
        [
          'Wears a hard hat (exemplary)',
          'Has a chicken with them (live food)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Dragon (is moving in themselves)',
          'Wears a hard hat (belongs to the building site on the fourth floor)',
          'Has a potted plant with them (catches fire right away)',
          'Everyone else',
        ],
        [
          'Has a chicken with them (the two get along)',
          'Red signature (looks like a bite)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
      ],
    },
    dragonGroundFloor: {
      title: 'Keeping a dragon on the ground floor',
      stories: [
        'He goes into the garden through the patio door. Well, since yesterday through the wall next to it.',
        'He doesn’t like stairs, his wings get stuck. That’s why we live right at the bottom.',
        'The post has stopped coming. He lies right behind the front door and smokes through the letter box.',
      ],
      versions: [
        [
          'Has a chicken with them (food is taken care of)',
          'Wears a flower crown (fire hazard)',
          'Queue number is even',
          'Everyone else',
        ],
        [
          'Dragon (may be talking about themselves)',
          'Has a chicken with them (too dangerous for the chicken)',
          'Has an umbrella with them (helps against sparks)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Wears a flower crown (so there is a garden)',
          'Doesn’t wear a hat (must have burnt already)',
          'Signature is missing (charred)',
          'Everyone else',
        ],
      ],
    },
    curseRenewal: {
      title: 'Renewal of a curse on a neighbour',
      stories: [
        'He still mows on Sundays. The one from last year is running out, and it’s working so nicely.',
        'His warts are already going away. I need another twelve months.',
        'The one next door stopped croaking yesterday. It has to go on.',
      ],
      versions: [
        [
          'Witch with one warning at most',
          'Red signature',
          'Banned according to the file',
          'Queue number is even',
          'Everyone else',
        ],
        [
          'Witch (can renew it without us)',
          'At least two warnings in the file',
          'Has a chicken with them (used to be the neighbour)',
          'Red signature',
          'Everyone else',
        ],
        [
          '100 years or older (wants to live to see the end)',
          'Signature is missing',
          'Wears a top hat (curses in style)',
          'Everyone else',
        ],
      ],
    },
    curseFirst: {
      title: 'First-time curse on a neighbour',
      stories: [
        'He got a trumpet today. I’ve always been nice until now.',
        'He mows on Sundays. I was thinking of warts, but I’ve never done anything like this before.',
        'I’d like the one next door to croak. Like a frog, I mean. Could you do it by Friday?',
      ],
      versions: [
        [
          'Witch (doesn’t need a request)',
          'Red signature (they mean it)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Witch (an expert at last)',
          'Wears a flower crown (far too nice)',
          'Banned according to the file',
          'Everyone else',
        ],
        [
          'Red signature (no blood, please)',
          'Has a potted plant with them (was that a neighbour?)',
          'Queue number is even',
          'Everyone else',
        ],
      ],
    },
    gravityExemption: {
      title: 'Exemption from gravity',
      stories: [
        'I keep dropping everything. I’d like to stop taking part, at least on weekdays.',
        'I’d like to sleep on the ceiling, but I always end up back at the bottom.',
        'Ever since Newton they force you into everything. I want out.',
      ],
      versions: [
        [
          'Has an umbrella with them',
          'Ghost or alien (floats already)',
          '100 years or older',
          'Everyone else',
        ],
        [
          'Has a suitcase with them (pulls them down again)',
          'Alien (is used to it)',
          'Doesn’t wear a hat (so none can fall off)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Dragon (has wings already)',
          'Has an umbrella with them (got that from a film)',
          'Signature is missing (dropped the pen)',
          'Everyone else',
        ],
      ],
    },
    gravityReturn: {
      title: 'Return to gravity',
      stories: [
        'I’m stuck to the ceiling at night. It was fun, but now I want to go back to bed.',
        'My soup won’t stay in the bowl any more. It used to.',
        'When I jump up, I don’t come down again. Please undo it.',
      ],
      versions: [
        [
          'Has a suitcase with them (heavy enough)',
          'Robot (too expensive for the floor)',
          'Doesn’t wear a hat',
          'Everyone else',
        ],
        [
          'Has a suitcase with them (has to be weighed first)',
          'Ghost or alien (was never really down here)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
        [
          'Wears a hard hat (is ready for the landing)',
          'Has a chicken with them (it wants to stay up there)',
          '100 years or older (needs a doctor’s note for the landing)',
          'Everyone else',
        ],
      ],
    },
    shadowExchange: {
      title: 'Exchange of a shadow',
      stories: [
        'This one always walks in the wrong direction. Do you have another?',
        'It’s too long for me, especially in the evening. I’ve lost the receipt.',
        'It copies everything I do, even the embarrassing things. I want one with more tact.',
      ],
      versions: [
        [
          'Vampire (doesn’t have one)',
          'Has a suitcase with them (shadow enclosed)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
        [
          'Vampire (gets one to practise with)',
          'Wears a top hat (makes it that long themselves)',
          'Younger than 100 years (still under warranty)',
          'Everyone else',
        ],
        [
          'Ghost (was always see-through)',
          'Red signature',
          'Has an umbrella with them (makes their own shade)',
          'At least one warning in the file',
          'Everyone else',
        ],
      ],
    },
    shadowLoss: {
      title: 'Report of a lost shadow',
      stories: [
        'It was still there at noon, very small, right at my feet. Now the ground is empty.',
        'I stand in the sun, and nothing happens next to me.',
        'Maybe it left with somebody else. It’s dark and about my size, mostly.',
      ],
      versions: [
        [
          'Vampire (never had one)',
          'Wears a top hat (check whether it is underneath)',
          'Younger than 100 years',
          'Everyone else',
        ],
        [
          'Vampire (nice try)',
          'Has an umbrella with them (should try closing it first)',
          'Queue number is even',
          'Everyone else',
        ],
        [
          'Shapeshifter (what shape was it?)',
          'Has a potted plant with them (saw everything)',
          'At least two warnings in the file (keeps losing things)',
          'Signature is missing',
          'Everyone else',
        ],
      ],
    },
    mondayAbolition: {
      title: 'Abolition of Mondays',
      stories: [
        'I’ve barely recovered from Sunday, and it all starts again. The day after it has to go.',
        'Six days a week are plenty. I don’t need the one when everybody looks the way you do right now.',
        'Sunday could just be followed by Tuesday. Nobody would notice, and everyone would be nicer.',
      ],
      versions: [
        [
          'Today is Monday (see the calendar at the counter)',
          'Wears a flower crown',
          'Robot (doesn’t notice the difference)',
          'Everyone else (valid from Tuesday)',
        ],
        [
          'Today is Monday (see the calendar at the counter)',
          'Has a suitcase with them (just wants a longer holiday)',
          '100 years or older (has survived thousands of them)',
          'Everyone else',
        ],
        [
          'Today is Friday (see the calendar at the counter)',
          'Robot (has already deleted them)',
          'Wears a hard hat (demolition needs a survey)',
          'Everyone else',
        ],
      ],
    },
    weekendExtension: {
      title: 'Extension of the weekend',
      stories: [
        'By the time I’ve slept in, it’s Sunday evening. Two days are too short, I need three.',
        'Sunday was going so well. Couldn’t you add a bit more at the end?',
        'I don’t want to take a day away from anyone. I just want one more when I don’t have to do anything.',
      ],
      versions: [
        [
          'Today is Friday (see the calendar at the counter)',
          'Banned according to the file',
          'Has a suitcase with them (halfway out already)',
          'Everyone else',
        ],
        [
          'Today is Friday (see the calendar at the counter)',
          'Vampire (too much sun in Sunday)',
          'Wears a flower crown (looks like Sunday already)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Today is Monday (see the calendar at the counter)',
          'Has an umbrella with them (it always rains at weekends)',
          'Younger than 100 years (has plenty of weekends left)',
          'Everyone else',
        ],
      ],
    },
    timeTravelPast: {
      title: 'Time travel to the past',
      stories: [
        'I left the oven on in 1987. I just need to pop over and check.',
        'My great-grandmother never wrote down her cake recipe. I’ll just ask her, she was still in good shape in 1912.',
        'I said something stupid yesterday. I’d like to get there first and cover my mouth.',
      ],
      versions: [
        [
          'Troll (the heads want to go to different years)',
          '100 years or older (has been there already)',
          'Wears a top hat (won’t stand out there)',
          'Signature is missing',
          'Everyone else',
        ],
        [
          'Robot (no sockets there)',
          '100 years or older (knows their way around)',
          'Has a chicken with them (was still a dinosaur there)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Wears a top hat (has clearly just come from there)',
          'Has a potted plant with them (was still a seed there)',
          'Red signature',
          'Everyone else',
        ],
      ],
    },
    timeTravelFuture: {
      title: 'Time travel to the future',
      stories: [
        'There’s a date on my yoghurt. I want to see what happens on that day.',
        'My other request will take another nine years. I’d like to go straight to when it’s done.',
        'I planted a tree today and want to sit in its shade. Before dinner, if possible.',
      ],
      versions: [
        [
          'Shapeshifter (nobody would recognise them there)',
          '100 years or older (has practice with time)',
          'Has a potted plant with them (who will water it for so long?)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
        [
          'Robot (comes from there)',
          '100 years or older (has been through enough future already)',
          'Has a suitcase with them (seems to be moving there)',
          'Everyone else',
        ],
        [
          'Has a potted plant with them (is a tree by then)',
          'At least two warnings in the file (there will be even more by then)',
          'Doesn’t wear a hat (hats are compulsory there)',
          'Everyone else',
        ],
      ],
    },
    treasureBurial: {
      title: 'Burying a treasure',
      stories: [
        'There’s too much gold lying around at home. I want it underground, but where I can find it again.',
        'I need a deep hole in the park, and somebody who doesn’t ask what goes into it.',
        'I’ve already drawn the map with the cross. Now the chest just has to go where it says.',
      ],
      versions: [
        [
          'Dragon (would rather lie on top of it)',
          'Has a chicken with them (scratches it all up again)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Dwarf (would dig it up right away)',
          'Has a chicken with them (covers the tracks)',
          'Signature is missing',
          'Everyone else',
        ],
        [
          'Dragon (will guard it themselves)',
          'Has a suitcase with them (that’s the loot)',
          'Wears a hard hat',
          'Queue number is even',
          'Everyone else',
        ],
      ],
    },
    treasureDig: {
      title: 'Digging up a treasure',
      stories: [
        'There’s a cross on my map, and that’s exactly where your car park is now. It would have to go for a bit.',
        'My great-grandfather left a chest in the park. I have his map and a spade.',
        'It’s been under the old oak for years, one metre down. Now I’d like it back.',
      ],
      versions: [
        [
          'Dwarf (is digging anyway)',
          'At least two warnings in the file',
          'Wears a hard hat (as required)',
          'Everyone else',
        ],
        [
          'Dwarf (would never find the way out)',
          'Has a chicken with them (scratches for free)',
          '100 years or older (probably buried it themselves)',
          'Everyone else',
        ],
        [
          'Wears a hard hat (is after the whole car park)',
          'Wears a flower crown (the flower bed is next door)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
      ],
    },
  },
};
