/* English texts, same structure as de.ts. The stories and names are adapted rather than translated. */
import type { Texts } from './de.ts';

const en: Texts = {
  locale: 'en-GB',
  name: 'English',
  title: 'Ministry of Everything',
  start: {
    intro:
      'A game for two to four people, each on their own device. One of you sees who is standing at the counter. The others know the rules. Talk to each other, at the same table or in a voice chat. Don’t show each other your screens.',
    waitingRoom:
      'A waiting room: a row of creatures with queue numbers, among them a dwarf, a vampire in a hard hat and a ghost. Only number 4 has been called.',
    howToPlay: 'How to play, with an example',
    notice: 'Public notice',
    hoursTitle: 'Opening hours',
    hours: [
      ['Mon', '8:00 to 8:05'],
      ['Tue', 'lunch break'],
      ['Wed', 'see Tuesday'],
      ['Thu', 'by appointment only'],
      ['Fri', 'no appointments'],
    ],
    memo: 'Office memo',
    counterForm: 'Form 17-C: Application to start work',
    officeForm: 'Form 17-A: Application for a seat',
    official: 'For official use only',
    received: 'Received',
    receivedWhere: 'at the wrong counter',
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
        text: (cases) => `${cases} cases without faults. Good for your first round.`,
      },
      clerk: {
        name: 'Clerk',
        text: (cases) => `${cases} cases with faults.`,
      },
      headOfOffice: {
        name: 'Head of office',
        text: (cases) => `${cases} cases in less time and with even more faults.`,
      },
    },
    time: 'How much time do you want?',
    times: { tight: 'Tight', normal: 'Normal', plenty: 'Plenty', none: 'No clock' },
    minutes: (n) => `${n} min`,
    quirks: 'Applicants have quirks',
    room: 'Connect the devices (trial): everyone sees who is there, the clock and, at the end, the review. Faults hit the other desks as well, and the next shift starts for everyone with the roles swapped. Needs the internet.',
    roomFeaturesTitle: 'What should happen at the other desks?',
    roomFeatures: {
      tubePost: {
        name: 'Tube post',
        text: 'Some forms need a seal from another desk.',
      },
      stationFaults: {
        name: 'Faults at single desks',
        text: 'A drawer or a locker jams, or the table of fees is torn.',
      },
      boss: { name: 'The boss at every desk', text: 'Otherwise they only come to the counter.' },
      powerCut: {
        name: 'Power cut at every desk',
        text: 'Otherwise only the counter is in the dark.',
      },
    },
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
  legal: { imprint: 'Imprint', privacy: 'Privacy' },
  move: {
    title: 'The Ministry has moved',
    text: 'The game now has an address of its own. This app still belongs to the old one. Open the new one in your browser, install the game there once more and then remove this app.',
    iphone: 'On iPhone and iPad, do that in Safari with “Share” and “Add to Home Screen”.',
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
        'One of you opens the counter, sets the number of players, the difficulty and the time, and reads out the shift code.',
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
              'Green skin with dark blotches, long nose, wart. A flower crown, and a chicken on the counter. They say he still mows on Sundays, and the one from last year is running out.',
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
      applicants: {
        title: 'Applicants and their quirks',
        text: 'You can turn off the quirks before the game.',
      },
      faults: {
        title: 'Faults',
        text: 'From the second case on, each one comes with a fault, and every shift has different ones. An internship has none.',
      },
      more: 'And also',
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
        medusa:
          'May only be looked at in a mirror, so the whole form is in mirror writing. Read slowly, a b looks like a d.',
        mermaid:
          'Sits in a leaking bathtub. If it is empty after 60 seconds, you have to refill it before you can stamp. The archive knows which water belongs in it.',
        werewolf:
          'Wants a bone, a brush or a ball, depending on the phase of the moon. If they get nothing for 45 seconds, or the wrong thing, they eat the form.',
      },
      fax: 'Up to twice in a shift. The counter sees the lamp and the symbol, the archive knows the two steps. No stamping until it is out.',
      powerCut:
        'At most once in a shift, up to twice for the head of office. The counter is dark for one case, and all you have is a torch. Move your finger or the mouse over the picture and look for the head, the hat and the item. The calendar is in the dark as well.',
      lunchBreak:
        'For 30 seconds the counter has their mouth full and only says “mhm” for yes and “mm-mm” for no. The others have to ask the right questions.',
      blockedTube:
        'The form is stuck. Count down out loud and pull the lever on two devices at the same time. Two seconds apart is fine. The pressure at the other lever tells you whether it worked.',
      intern:
        'They sort all files by eye colour and spill coffee on the names. From then on until the end of the shift, the counter has to look closely at everyone’s eyes.',
      boss: 'They turn up at some point during the case and stay for ten seconds. All that time everyone has to look busy: the counter keeps typing and does not stamp anything, the others dictate. If the devices are connected, the boss is at every desk, and the others have to press a button quickly as well.',
      motto:
        'A theme such as full moon or inspection brings one special rule for all cases of the shift. The counter sees which one it is today, the archive knows what it means. There is none in the internship.',
      circulars:
        'Two in every shift. The counter only gets a password, which the archive uses to open the text. As a rule, both apply until the end.',
      regulars: {
        title: 'Regulars',
        text: 'Whoever was rejected sometimes turns up again later in the same shift, with the same request and offended. That comes with one more warning than it says in the file. The item and the queue number are new, so work it out again.',
      },
      post: {
        title: 'Real tube post',
        text: 'Only with connected devices: some forms need a seal from another desk. The counter sends the form off and describes the right seal, the other desk stamps it and sends it back.',
        label: 'Seal with a snail',
      },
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
    caseOf: (n, all) => `Case ${n}/${all}`,
    complaints: (n, all) => `Complaints ${n} of ${all}`,
    leave: 'Leave',
    sure: 'Really?',
    noClock: 'No clock',
    sounds: 'Sounds',
  },
  /* Only if the counter has connected the devices */
  room: {
    connected: (n, all) => `Connected: ${n} of ${all}`,
    lost: 'No connection',
    counterAway: 'Counter not connected',
    closed: 'Room closed',
    over: 'Shift over',
    taken:
      'Somebody else is using this code right now. Leave the shift and open the counter again.',
    powerCut: 'Power cut! Your torch follows your finger or the mouse.',
    crew: {
      title: 'Waiting room',
      you: 'you',
      there: 'is here',
      free: 'still free',
      standing: (n) =>
        n === 1
          ? 'Somebody is still looking for a desk.'
          : `${n} people are still looking for a desk.`,
      text: 'It starts as soon as the counter calls in the first applicant.',
      counterSwapped:
        'Roles swapped: you are at the counter now. The others follow by themselves, they do not need the code.',
      deskSwapped: (who) => `Roles swapped: your desk is now ${who.the}`,
    },
    boss: {
      idle: 'Quick, look busy!',
      button: 'Look busy',
      busy: 'They nod, satisfied. Dictate something official to the counter.',
      caught: 'Caught! You were just sitting there.',
    },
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
    motto: {
      title: (motto) => `Theme of this shift: ${motto}`,
      text: (who) =>
        `Tell the others. ${who.The} knows the special rule, and it applies to every case.`,
    },
    circulars: [
      (who) => `A circular has arrived. Only ${who.the} can open it.`,
      (who) => `There are two circulars. Only ${who.the} can open them.`,
    ],
    password: 'Password',
    /* What somebody says first who was rejected earlier in the shift */
    grumbles: [
      'Me again. You rejected me earlier, and I won’t forget it!',
      'Rejected! Me! And then you send me a warning as well. So, once more from the beginning:',
      'Don’t look at me like that, you know exactly who I am. This time you’d better listen!',
    ],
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
    blockedTube: {
      title: 'The tube post is blocked',
      text: (who) =>
        `The form is stuck. ${who.The} has a lever as well, under “Faults”. Count down out loud and pull both at the same time.`,
      label: 'Tube post with a file stuck in it',
      pull: 'Pull the lever',
      question: (who) => `What pressure does the other lever show? Ask ${who.the}.`,
      check: 'Check',
      apart: 'That was not at the same time. Count again.',
      lost: ' 10 seconds lost.',
      doneTitle: 'The tube post is running again',
      together: 'Plop! Here is the form.',
      byItself:
        'That was not at the same time either, but the form had had enough and came by itself.',
    },
    intern: {
      title: 'The intern has tidied up',
      text: (who) =>
        `Until the end of the shift all files are sorted by eye colour, and there is coffee on the names. Tell ${who.the} and look closely: what colour are the applicant’s eyes?`,
      stain: 'Coffee stain',
      reminder: 'Also say what colour the eyes are.',
    },
    boss: {
      title: 'The boss walks by',
      text: 'They will drop in on you any moment. Then keep typing until they are gone, and do not stamp anything. Warn the others, they should dictate something to you.',
      label: 'The boss with glasses, a moustache and a cup of coffee',
      hereTitle: 'The boss is here!',
      hereText: 'Type, type, type! And do not stamp anything.',
      type: 'Type',
      letter:
        'Subject: your subject on the subject. Dear subject, with regard to your regards we regard it as our duty to inform you that we inform you. ',
      caught: 'Caught! They are staying. Keep typing!',
      givesUp: 'They walk on, shaking their head. They have not seen any work here.',
      lost: ' 10 seconds lost.',
      doneTitle: 'The boss is gone',
      doneText: 'They were impressed. You may go back to work.',
      doneLate: 'They were impressed by you, but not by the others. You may go back to work.',
      late: (n) =>
        n === 1
          ? 'At another desk they caught somebody doing nothing.'
          : `At ${n} other desks they caught somebody doing nothing.`,
      lateLost: (s) => ` ${s} seconds lost.`,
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
    medusa: {
      title: 'Everything in mirror writing',
      text: 'Looking straight at them would be unhealthy, so you only get a reflection. Read from right to left, and spell the name very slowly.',
    },
    mermaid: {
      title: 'The bathtub is empty in',
      text: (who) =>
        `It is leaking. Tell ${who.toThe} what is floating in it, and you will hear which water to refill it with.`,
      emptyTitle: 'The bathtub is empty',
      emptyText: (who) =>
        `No stamping on dry land. Tell ${who.toThe} what is lying in the bathtub, and refill it with the right water.`,
      waters: ['Sea water', 'Rainwater', 'Sparkling water', 'Tap water'],
      fits: (water) => `${water} is just right. The bathtub is full again, but still leaking.`,
      wrong: (water) => `${water}? That gives them scales in all the wrong places. Out it goes.`,
      lost: ' 10 seconds lost.',
    },
    werewolf: {
      title: 'They will eat the form in',
      text: (who) =>
        `Unless they get the right thing. That depends on the moon in the window above the door. Describe it to ${who.toThe}.`,
      treats: ['Bone', 'Brush', 'Ball'],
      fits: (treat) => `${treat}: that was right. Their tail is wagging.`,
      wrong: (treat) => `${treat}: that was wrong.`,
      calmTitle: 'Such a good werewolf',
      eatenTitle: 'They have eaten the form',
      eatenText: 'Have a new one filled in. They will still be hungry afterwards.',
      refill: 'New form',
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
    motto: ({ title, rule }) => `Theme of this shift: <b>${title}</b>. ${rule}`,
    /* The tab at the connected desks */
    tab: 'Review',
    review: 'Case by case',
    case: (n, species) => `Case ${n}: ${species}`,
    took: (time) => `${time} minutes`,
    open: 'not finished',
    fault: (title) => `Fault: ${title}.`,
    fee: (n) => `${n} crowns`,
    correct: (answer) => `Correct: <b>${answer}</b>`,
    cameBack: (n) =>
      `Had already been rejected in case ${n}, so they had one more warning than in the file.`,
    shapeshifter: (as) => `Pretended to be a ${as.toLowerCase()}.`,
    mistakes: {
      answer: (parts) => `Stamped wrong: ${parts}`,
      grips: 'Wrong steps at the fax machine',
      stool: (stool) => `Wrong stool: ${stool}`,
      water: (water) => `Wrong water: ${water}`,
      treat: (treat) => `Form eaten, the wrong thing was: ${treat}`,
      ashes: 'Crumbled to ashes',
      tube: 'Levers of the tube post not pulled at the same time',
      boss: 'Caught by the boss',
      seal: (seal) => `Wrong seal: ${seal}`,
      recall: 'Form fetched back without a seal',
      late: (n) => (n === 1 ? 'One desk caught by the boss' : `${n} desks caught by the boss`),
    },
    noMistakes: 'No mistakes.',
    swap: 'Swap roles for the next shift. The rules, fees and files will be new.',
    swapRoles: 'Next shift with swapped roles',
    swapText: (counter, own) =>
      `Starts for everyone at once. ${counter.The} moves to the counter, and your desk will be ${own.the}.`,
    swapSoon:
      'The counter can start the next shift with swapped roles for everyone. It then goes on here by itself.',
    again: 'Counter again',
    home: 'Choose a role',
  },
  certificate: {
    heading: 'Service certificate',
    file: 'service-certificate.png',
    share: 'Share certificate',
    save: 'Save certificate',
    reference: (code, date) => `File no. ${code}, ${date}`,
    gradeLabel: 'The team may now call itself',
    grades: [
      {
        mark: 'A',
        name: 'outstanding',
        sentence: 'The team has always completed every task to our fullest satisfaction.',
        titles: ['Supreme Stamping Authority', 'Living Rulebook', 'Legend of the Filing Room'],
      },
      {
        mark: 'B',
        name: 'good',
        sentence: 'The team has always completed every task to our full satisfaction.',
        titles: [
          'Stamping Assistant with Honours',
          'Almost Infallible Official',
          'Certified File Whisperer',
        ],
      },
      {
        mark: 'C',
        name: 'fair',
        sentence: 'The team has completed every task to our satisfaction.',
        titles: [
          'Solid Stamping Assistant',
          'Specialist in Doing It by the Book',
          'Qualified Coffee Break Supervisor',
        ],
      },
      {
        mark: 'D',
        name: 'sufficient',
        sentence: 'The team has completed every task. We would rather not comment on satisfaction.',
        titles: [
          'Stamping Assistant on Probation',
          'Temp with a Stamping Permit',
          'Specialist in Creative Rule Reading',
        ],
      },
      {
        mark: 'E',
        name: 'poor',
        sentence: 'The team has, by and large, made an effort to meet our expectations.',
        titles: [
          'Stamping Assistant under Supervision',
          'Deputy to the Office Plant',
          'Head of the Waiting Line',
        ],
      },
      {
        mark: 'F',
        name: 'failed',
        sentence: 'The team was good company and always on time for the lunch break.',
        titles: [
          'Safety Hazard with a Stamp',
          'Guest of Honour in Room\u00a0404',
          'On Permanent Loan to Lost Property',
        ],
      },
    ],
    remarkLabel: 'Special remark',
    remarks: {
      ashes: 'One applicant had to be swept up.',
      treat: 'A form was eaten. It is said to have been tasty.',
      boss: 'The boss caught the team doing nothing.',
      late: 'The counter was typing, the rest of the ministry was watching.',
      tube: 'When counting down, everyone arrived at a different number.',
      recall: 'One form has never seen a seal.',
      seal: 'For a moment, a form had the seal of some other ministry.',
      grips: 'The fax machine is no longer on speaking terms with the team.',
      water: 'There has been a complaint about the water quality.',
      stool: 'The stool is still wobbling.',
      answer: 'At times the stamp was faster than the rules.',
      none: 'Not a single mistake. The inspectors are suspicious.',
    },
    cases: (n, all) => `Cases: ${n} of ${all}`,
    complaints: (n) => `Complaints: ${n}`,
    witnessLabel: 'Witnessed by',
    witness: (name, species) => `${name}, ${species}`,
    alt: (mark, grade, title, sentence, remark) =>
      `Service certificate with the grade ${mark}, ${grade}. Title: ${title}. ${sentence} ${remark}`,
  },
  post: {
    title: 'This form needs a seal',
    text: (who) =>
      `Send it off by tube post. Have ${who.the} read out which office it is for, and describe the seal of that office. While the form is away, you cannot see what it says.`,
    send: (who) => `Send to ${who.the}`,
    awayTitle: 'The form is on its way',
    awayText: (who) =>
      `Have ${who.the} read out the name of the office, and describe the seal next to it.`,
    recall: 'Fetch it back without a seal',
    offices: ['Filing', 'Filling', 'Firing', 'Fining'],
    animals: ['Snail', 'Duck'],
    seal: (animal, left, crown) =>
      `${animal} ${crown ? 'with a' : 'without a'} crown, facing ${left ? 'left' : 'right'}`,
    wrong: (seal) => `Wrong seal: ${seal}. Send the form off again.`,
    lost: ' 10 seconds lost.',
    doneTitle: 'The form is back',
    right: 'Plop! The seal is right.',
    recalled: 'No seal. Let’s hope nobody asks.',
    nobody: 'There is nobody at the other end right now. Today it will do without a seal.',
    deskTitle: 'Tube post from the counter',
    deskText:
      'Read out to the counter which office the form is for. They will describe the seal of that office.',
    again: 'That was the wrong seal.',
    slip: 'To be sealed for the Office of',
    choose: 'Which seal do you take?',
    sendBack: 'Send it back',
    sent: 'Off it goes through the tube, back to the counter.',
  },
  stations: {
    counter: { name: 'Counter', the: 'the counter', The: 'The counter', toThe: 'the counter' },
    jammedDrawer: {
      title: 'A drawer is jammed in the archive',
      own: (who) =>
        `You cannot get to your files. ${who.The} has the list of keys. Look under “Files” to see what it says on the lock.`,
      others: (who) => `Nobody can get to the files right now. ${who.The} has the list of keys.`,
      lock: 'The drawer is jammed',
    },
    jammedLocker: {
      title: 'The caretaker’s locker is jammed',
      own: (who) =>
        `You cannot get to the circulars. ${who.The} has the list of keys. Look under “Circulars” to see what it says on the lock.`,
      others: (who) =>
        `Nobody can get to the circulars right now. ${who.The} has the list of keys.`,
      lock: 'The locker is jammed',
    },
    tornFees: {
      title: 'The table of fees is torn',
      own: (who) =>
        `Under “Fees”, a piece of the table is missing. ${who.The} has found it. Say what you see at the torn edge.`,
      others: (who) => `The cashier is missing a piece of it. ${who.The} has found it.`,
      help: (who) =>
        `You have the missing piece, but without the names of the applicants. Ask which stain is at the torn edge and tell ${who.the} the fee next to it.`,
      head: ['Stain at the edge', 'Thalers'],
    },
    keyHelp: (who) =>
      `You have the list of keys. Ask ${who.the} what it says on the lock, and listen closely.`,
    keyHead: ['On the lock', 'Key'],
    keys: ['Heart', 'Star', 'Clover', 'Pretzel'],
    lockText: 'The lock says:',
    keyText: 'Which key do you take?',
    stuck: 'Wrong key. It is stuck, and you spend a few seconds wiggling it.',
    marks: ['Coffee stain', 'Tea stain', 'Grease stain', 'Ink stain'],
    torn: (mark) => `torn off, ${mark.toLowerCase()}`,
  },
  archive: {
    choose: {
      title: 'Which desk is yours?',
      text: (n) =>
        `There are ${{ 2: 'two', 3: 'three', 4: 'four' }[n]} of you. Agree on who sits where, there is only one of each desk.`,
      taken: 'Already taken',
      occupied: 'Somebody was faster. Choose another desk.',
      full: 'All desks are taken. As soon as one is free, you can have it.',
    },
    more: 'More',
    tabs: {
      steps: 'Steps',
      motto: 'Theme',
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
      motto:
        'First ask the counter for the theme of this shift, and tell everyone which special rule it brings.',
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
    motto: {
      title: 'Theme of this shift',
      text: 'Only the counter sees which one it is today. The special rule applies to every case of this shift.',
      head: ['Theme', 'Special rule'],
      order: 'The theme comes first, then the circulars.',
    },
    rules: {
      how: 'How to read the rules',
      text: 'People at the counter don’t say what their request is called. Choose the one that fits their story. Each has a similar one, so mind the details.',
      order:
        'Go through the list from top to bottom. The first line that fits applies. The next shift may have different rules, so don’t rely on your memory.',
    },
    files: {
      text: 'Mind the exact spelling.',
      again:
        'Anyone who has already been rejected today and comes back has <b>one more warning</b> than it says here.',
      head: ['Name', 'Warnings', 'Banned'],
      yes: 'yes',
      no: 'no',
      sort: 'The intern has tidied up',
      unsort: 'Sort by name after all',
      sortedText:
        'Everything is sorted by eye colour now. Ask for it in every case, because the names on the forms can no longer be read completely.',
      eyes: { blue: 'Blue eyes', yellow: 'Yellow eyes', red: 'Red eyes' },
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
      blockedTube: 'When the tube post is blocked',
      blockedTubeText:
        'Count down out loud and pull at the same time, you here and the counter over there. Then tell them what pressure your lever shows.',
      pull: 'Pull the lever',
      pressure: (n) => `Pressure: <b>${n}</b>`,
      boss: 'When the boss walks by',
      bossText:
        'Then the counter has to type for ten seconds and must not stamp. Look busy as well, and dictate something official in a serious voice. If your devices are connected, the boss is at your desk too. Then press the button at once, or you lose time.',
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
      mermaid: 'Mermaid: the right water',
      mermaidText:
        'The bathtub is empty after 60 seconds, and again after every refill. Ask what is floating in it.',
      mermaidHead: ['In the bathtub', 'Water'],
      floats: {
        duck: 'Rubber duck',
        boat: 'Paper boat',
        bottle: 'Message in a bottle',
        lily: 'Water lily',
      },
      werewolf: 'Werewolf: the moon decides',
      werewolfText:
        'They eat the form after 45 seconds, or right away if they get the wrong thing. Ask what the moon in the window above the door looks like. It stays the same for the whole shift.',
      werewolfHead: ['Moon', 'They want'],
      moons: {
        new: 'New moon, all dark',
        waxing: 'Waxing, right half bright',
        full: 'Full moon, all bright',
        waning: 'Waning, left half bright',
      },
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
      medusa: 'Medusa: mirror writing',
      medusaText:
        'The whole form is reversed. Have the name spelt out, and better ask again about b and d, p and q.',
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
    witch: ['Witch', 'Green skin with dark blotches, long nose, wart'],
    dwarf: ['Dwarf', 'Barely above the counter, sometimes out of sight, huge beard'],
    alien: ['Alien', 'Purple, three eyes'],
    dragon: ['Dragon', 'Turquoise scales, horns, little clouds of smoke'],
    troll: ['Troll', 'Two heads on one body'],
    shapeshifter: [
      'Shapeshifter',
      'Grey and smooth like putty, or a vampire or a witch with one wrong feature',
    ],
    medusa: ['Medusa', 'Snakes instead of hair, only seen in a mirror'],
    mermaid: ['Mermaid', 'Sits in a bathtub, with a fish tail'],
    werewolf: ['Werewolf', 'Brown fur, pointed ears, snout'],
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
    ['Count Fangsworth', 'Count Fangswerth', 'Count Fangswurth'],
    ['Mortimer Bones', 'Mortimer Bohnes', 'Mortimer Boanes'],
    ['Agatha Redtape', 'Agatha Readtape', 'Agatha Redtaype'],
    ['Barnaby Rubberstamp', 'Barnaby Ruberstamp', 'Barnaby Rubberstampe'],
    ['Griselda Grimm', 'Griselda Grim', 'Griselda Grymm'],
    ['Baron Crypt', 'Baron Krypt', 'Baron Cript'],
    ['Prudence Pending', 'Prudence Pendding', 'Prudence Pendyng'],
    ['Ebenezer Cobweb', 'Ebenezer Cobwebb', 'Ebenezer Cobbweb'],
    ['Cuthbert Queue', 'Cuthbert Cue', 'Cuthbert Kew'],
    ['Hortensia Howl', 'Hortensia Howle', 'Hortensia Houl'],
    ['Wilhelmina Wartley', 'Wilhelmina Wartly', 'Wilhelmina Wortley'],
    ['Mildred Mildew', 'Mildred Milldew', 'Mildred Mildue'],
    ['Percival Pennypinch', 'Percival Penypinch', 'Percival Pennipinch'],
    ['Ignatius Inkwell', 'Ignatius Inkwel', 'Ignatius Incwell'],
    ['Drusilla Spook', 'Drusilla Spooke', 'Drusilla Spuke'],
    ['Thaddeus Tombs', 'Thaddeus Toombs', 'Thaddeus Tooms'],
    ['Ophelia Overtime', 'Ophelia Overtyme', 'Ophelia Overthyme'],
    ['Lavinia Loophole', 'Lavinia Loupehole', 'Lavinia Loophoal'],
    ['Quincy Quibble', 'Quincy Quible', 'Quincy Kwibble'],
    ['Xavier Fineprint', 'Xavier Fyneprint', 'Xavier Fineprynt'],
  ],
  passwords: ['OCTOPUS', 'PAPERCLIP', 'STARDUST', 'RUBBERPLANT', 'INKPAD', 'CONFETTI'],
  mottos: {
    fullMoon: {
      title: 'Full moon',
      rule: 'The night is theirs: vampires, ghosts, witches and werewolves pay 0 crowns.',
    },
    openDay: {
      title: 'Open day',
      rule: 'Nobody is sent away today. Where the result is Rejected, stamp Room 404.',
    },
    inspection: {
      title: 'Inspection',
      rule: 'Every warning counts twice, for the stamp and for the fee.',
    },
    savingsWeek: {
      title: 'Savings week',
      rule: 'No special paper for red signatures. The paper always depends on what they brought.',
    },
    anniversary: {
      title: '100 years of the Ministry',
      rule: 'To celebrate, everyone under 100 also pays one step less at the end, 0 stays 0.',
    },
  },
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
    /* From here on only one species makes each request, so all three stories are in its voice */
    humanRecognition: {
      title: 'Recognition as a human',
      stories: [
        'I am told to click on all traffic lights. All traffic lights: clicked. Access: still denied. Please confirm in writing that I am one of you.',
        'Hobbies: breathing, weekends, talking about the weather. Disguise: 98 per cent. Only the papers are missing.',
        'Yesterday: one feeling. Probably hunger. Please delete me from the inventory and add me to the register of residents.',
      ],
      versions: [
        [
          'Wears a top hat (looks the part)',
          'Red signature (that’s oil)',
          '100 years or older (no battery lasts that long)',
          'Everyone else',
        ],
        [
          'Has an umbrella with them (is afraid of rust)',
          'Doesn’t wear a hat',
          'Queue number can be divided by 3 (worked that out in their head)',
          'Everyone else',
        ],
        [
          'Has a chicken with them (has a heart for animals)',
          'At least one warning in the file',
          'Signature is missing (only said beep)',
          'Everyone else',
        ],
      ],
    },
    applianceRecognition: {
      title: 'Recognition as a household appliance',
      stories: [
        'The toaster has a two-year warranty. I have none. Please put me on the same list as the toaster.',
        'Rent for residents: 900. Rent for vacuum cleaners: 0. I wish to be counted among the vacuum cleaners from now on.',
        'At the office I am expected to show feelings. The fridge is not. Please grant me the same status as the fridge.',
      ],
      versions: [
        [
          'Has a potted plant with them (waters it on time every day)',
          'At least two warnings in the file (that voids the warranty)',
          '100 years or older (belongs in a museum)',
          'Everyone else',
        ],
        [
          'Doesn’t wear a hat (fits into the kitchen cupboard like that)',
          'Banned according to the file',
          'Red signature (is leaking)',
          'Everyone else',
        ],
        [
          'Has a suitcase with them (must be a travel model)',
          '100 years or older (things were built to last back then)',
          'Queue number is even',
          'Everyone else',
        ],
      ],
    },
    saucerLanding: {
      title: 'Landing permit for a flying saucer',
      stories: [
        'My wife has been circling above your roof since Tuesday. She asks where she may park. She has begun to ask quite loudly.',
        'Last time I used a cornfield, and there was trouble. This time I’m coming down and asking first.',
        'My parents are coming to visit, 40 light years without a break. They’re almost here and need a round spot to touch down.',
      ],
      versions: [
        [
          'Has an umbrella with them (blocks the view of the sky)',
          'Wears a hard hat (can wave it in themselves)',
          'Queue number is even',
          'Everyone else',
        ],
        [
          'Today is Monday (the yard is full)',
          'Has a chicken with them (has found the henhouse already)',
          'At least two warnings in the file',
          'Everyone else',
        ],
        [
          'Has a suitcase with them (is staying a while)',
          '100 years or older (their licence has expired)',
          'Signature is missing',
          'Everyone else',
        ],
      ],
    },
    saucerLaunch: {
      title: 'Launch permit for a flying saucer',
      stories: [
        'I’ve been parked in your cornfield for weeks and want to go home. It gets very bright for a moment when I take off, is that allowed?',
        'The holiday is over, and the cows have been unloaded again. Now somebody just has to clear the sky.',
        'My vehicle is round, it blinks, and it’s in the front garden. The neighbours want it gone. So do I, upwards.',
      ],
      versions: [
        [
          'Has a suitcase with them (has packed already)',
          'Today is Friday (holiday traffic)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
        [
          'Has a potted plant with them (plants stay on Earth)',
          'Wears a flower crown (has to say goodbye first)',
          'Red signature (it’s urgent)',
          'Everyone else',
        ],
        [
          'Has a chicken with them (looks like an abduction)',
          'Banned according to the file (as long as they leave)',
          'At least one warning in the file (has to pay the parking tickets first)',
          'Everyone else',
        ],
      ],
    },
    tollIntroduction: {
      title: 'Introduction of a bridge toll',
      stories: [
        'For years everybody has crossed our bridge for free. He says that’s nice. I say it stops now.',
        'We’ve painted a sign: one coin per nose. He held it, I did the writing. May we put it up?',
        'So far we’ve only roared from under the bridge. There’s no money in it. From tomorrow we’d like to collect some, too.',
      ],
      versions: [
        [
          '100 years or older (it’s an old custom)',
          'Wears a top hat (looks like the tax office)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Has a suitcase with them (for the coins)',
          'Banned according to the file',
          'Queue number is even',
          'Everyone else',
        ],
        [
          'Wears a hard hat (the bridge isn’t even finished)',
          'Signature is missing (both wanted the pen)',
          'Has a chicken with them (just wants to get to the other side)',
          'Everyone else',
        ],
      ],
    },
    tollIncrease: {
      title: 'Increase of a bridge toll',
      stories: [
        'One coin per nose was a lot of money in 1820. Today it doesn’t even buy us a goat. We need two.',
        'We share what people pay at the bridge. With one coin that doesn’t work out, and then we argue.',
        'Everybody pays up nicely at our bridge. He thinks that’s enough. I think they have more in their pockets.',
      ],
      versions: [
        [
          'Has an umbrella with them (the roof of the bridge has to be checked first)',
          'At least two warnings in the file',
          'Doesn’t wear a hat (can’t even afford a hat)',
          'Everyone else',
        ],
        [
          'Today is Friday (everybody wants to get home)',
          '100 years or older (it used to be enough)',
          'Wears a hard hat',
          'Everyone else',
        ],
        [
          'Has a chicken with them (accepts eggs, too)',
          'Queue number can be divided by 3',
          'Banned according to the file',
          'Everyone else',
        ],
      ],
    },
    statueInstallation: {
      title: 'Putting up a statue in the park',
      stories: [
        'The postman only looked up for a second. Now he’s blocking my hallway. He would look so much better among the roses.',
        'I have another stone fellow to spare, very lifelike. He looks a little startled, but next to the fountain nobody will notice.',
        'My living room has been full since I threw a party. Twelve guests, all marble. I’d like to put one of them outdoors.',
      ],
      versions: [
        [
          'Has a potted plant with them (goes right next to it)',
          'Wears a hard hat (has to register the foundation first)',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Red signature',
          '100 years or older (counts as antique)',
          'Has a suitcase with them (is there somebody in there?)',
          'Everyone else',
        ],
        [
          'Banned according to the file',
          'Wears a top hat (is a patron of the arts)',
          'Queue number is even',
          'Everyone else',
        ],
      ],
    },
    statueRemoval: {
      title: 'Removing a statue from the park',
      stories: [
        'The marble gentleman next to the fountain used to be my dentist. I have an appointment tomorrow and need to take him with me.',
        'There’s somebody among the roses who gives me such a reproachful look. I can’t go for walks there any more. He has to go.',
        'That thing by the duck pond isn’t art, it’s my uncle. He’s been standing in the rain long enough, I’m taking him home.',
      ],
      versions: [
        [
          'Wears a hard hat (will lend a hand)',
          'Has a suitcase with them (it will never fit in there)',
          'Signature is missing',
          'Everyone else',
        ],
        [
          '100 years or older (listed monument)',
          'Wears a flower crown (has brought a replacement)',
          'At least two warnings in the file',
          'Everyone else',
        ],
        [
          'Has a chicken with them (it’s sitting on its head already)',
          'Has a potted plant with them (that’s up to the parks department)',
          'Red signature',
          'Everyone else',
        ],
      ],
    },
    bathingPermit: {
      title: 'Bathing permit for the town lake',
      stories: [
        'My tub is too small for me. There’s so much water behind the town hall, and nobody lets me in.',
        'The lifeguard blows his whistle every time I go under. After two hours he gets nervous. I need something in writing for him.',
        'Just a few laps in the lake, before breakfast. I won’t make any waves, and I’ll sing quietly.',
      ],
      versions: [
        [
          'Has an umbrella with them (clearly wants to stay dry)',
          'Wears a top hat (dives in style)',
          'Queue number can be divided by 3',
          'Everyone else',
        ],
        [
          'Today is Friday (that’s when the lake is cleaned)',
          'Has a chicken with them (it can’t swim)',
          '100 years or older (learnt to swim long ago)',
          'Everyone else',
        ],
        [
          'Wears a flower crown (passes for a water lily)',
          'At least two warnings in the file (has been splashing)',
          'Signature is missing (has run)',
          'Everyone else',
        ],
      ],
    },
    bathingBan: {
      title: 'Bathing ban for the town lake',
      stories: [
        'Ever since it got warm, people keep jumping on my head. I live down there! The lake should be closed.',
        'I was rescued twice yesterday. I didn’t want to be. Please keep people away from the water.',
        'The water tastes of sun cream, and there are legs everywhere. I’d like the lake back, just for me and the carp.',
      ],
      versions: [
        [
          '100 years or older (was there before the lake)',
          'Has a suitcase with them',
          'At least one warning in the file',
          'Everyone else',
        ],
        [
          'Wears a top hat (must know the mayor)',
          'Has an umbrella with them (nobody bathes in the rain anyway)',
          'Queue number is even',
          'Everyone else',
        ],
        [
          'Has a potted plant with them (that’s up to nature conservation)',
          'Red signature (shark alert!)',
          'Banned according to the file',
          'Everyone else',
        ],
      ],
    },
    dogTaxRegistration: {
      title: 'Registration for dog tax',
      stories: [
        'Three nights a month I suppose I’m one of them. I want to be honest and pay for it. Do I get one of those tags?',
        'The postman says I can’t chase him any more without a tag on my collar. So I’d like one, please.',
        'Somebody in the park asked me for my tag. All I had was a lead and no owner. I’d like to put that right.',
      ],
      versions: [
        [
          'Has a chicken with them (that’s not a dog)',
          'At least two warnings in the file',
          'Doesn’t wear a hat (the ears are easy to see)',
          'Everyone else',
        ],
        [
          '100 years or older (even older in dog years)',
          'Signature is missing (a paw print doesn’t count)',
          'Wears a flower crown (doesn’t smell of dog)',
          'Everyone else',
        ],
        [
          'Has an umbrella with them (goes out in any weather)',
          'Banned according to the file (no dogs allowed)',
          'Queue number is even',
          'Everyone else',
        ],
      ],
    },
    dogTaxCancellation: {
      title: 'Cancellation of dog tax',
      stories: [
        'For years I’ve been paying for twelve months, but I bark three nights a month at most. Here’s your tag back.',
        'Your bill comes every year, and every year I eat it. Please take me off the list, I walk upright now.',
        'My girlfriend says the tag on my neck has to go, or she won’t come to the restaurant with me. When can I stop paying?',
      ],
      versions: [
        [
          'Has a suitcase with them (is moving away)',
          'Today is Monday (the till is closed)',
          'At least one warning in the file (has to settle their debts first)',
          'Everyone else',
        ],
        [
          'Wears a top hat (no dog wears that)',
          'Has a chicken with them (must have just fetched it)',
          'Red signature',
          'Everyone else',
        ],
        [
          'Has a potted plant with them (has just been dug up)',
          '100 years or older (no dog gets that old)',
          'At least two warnings in the file',
          'Everyone else',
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
        'While I’m out for dinner at night, my bed has to stand somewhere. Right outside the blood bank would be lovely.',
      coffinReturn:
        'I come back from a good dinner, and my bed is gone. There’s only your notice where it was. And it’ll be light soon!',
      hauntingPermit:
        'I’d like to creak doors in other people’s hallways at night. Only creak, nobody will be bitten.',
      hauntingComplaint:
        'Something has been howling in my flat at night for weeks, and it isn’t me. That’s when I eat, and I’d like some peace.',
      dragonUpstairs:
        'My bats have let him have the balcony on the third floor. He takes off from there in the evening and lights the street lamps on his way.',
      dragonGroundFloor:
        'He lives with me right at the bottom, next to the cellar stairs. Nobody else lights my candles so nicely from a distance.',
      curseRenewal:
        'For a year my neighbour has sneezed whenever he touches garlic. It’s about to run out, and he’s cooking Italian again already.',
      curseFirst:
        'There’s garlic hanging on the fence next door now. I’ve never quarrelled with a neighbour before, but I feel hair loss would be fitting.',
      gravityExemption:
        'As a bat I’m fine. But as soon as I’m myself again, I drop into the roses. I’d like to stay up.',
      gravityReturn:
        'I’m hanging upside down from the ceiling and can’t get off. It used to be voluntary. I want to come down again.',
      shadowExchange:
        'Mine crept up the stairs without me the other day, with terribly long fingers. Too theatrical. Do you have a plainer one?',
      shadowLoss:
        'I’ve never been able to see myself in a mirror. But now something is missing on the wall too, even by candlelight.',
      mondayAbolition:
        'I have eternity ahead of me, and every seventh night of it is the one after Sunday. Kindly strike it out.',
      weekendExtension:
        'I sleep through Saturday and Sunday until dusk, so there’s hardly anything left. Please add another free night at the end.',
      timeTravelPast:
        'They say a ball in 1756 had the best buffet of all time. I’d like to go while the guests are still warm.',
      timeTravelFuture:
        'My flat has windows facing east. I’d like to go straight to the century when somebody has finally bricked them up.',
      treasureBurial:
        'The family silver gives me a rash. I want it in the ground, very deep. Put a cross on the map, but a small one, please.',
      treasureDig:
        'My family’s gold is under the old oak. I’ll fetch it up myself, but only at night, and not with a wooden spade.',
    },
    ghost: {
      coffinParking:
        'I moved out long ago, but I’m attached to it. I’d like it to be allowed at the roadside at night: two metres long, oak, with handles.',
      coffinReturn:
        'My final resting place was in a no-parking zone, and your people took it away. They looked right through me.',
      hauntingPermit:
        'I can say boo, and I can walk through walls. I’m only missing the paper, in case the landlord asks.',
      hauntingComplaint:
        'Somebody else is rattling around my flat at night, and off-key too. I was there first. Please make it stop.',
      dragonUpstairs:
        'He’s the only one on the third floor who isn’t scared of me. And when he takes off from the balcony, I float along for a bit.',
      dragonGroundFloor:
        'I fit through everything, he doesn’t even fit up the stairs. So we live right at the bottom, and he smokes into the front garden.',
      curseRenewal:
        'My neighbour has had a cold neck for a year, even in August. It’ll be over next week. Another year, please.',
      curseFirst:
        'My neighbour tried to hoover me up. Until now I’ve only ever sighed, but this time I want him to get warts.',
      gravityExemption:
        'I can float, but my chains keep pulling me down again. I’d like that weight officially crossed out.',
      gravityReturn:
        'I drifted through the ceiling in my sleep and woke up above the clouds. I’d like to stay down again, like I used to.',
      shadowExchange:
        'Mine is so much darker than me, it looks pushy next to me. Do you have one in light grey?',
      shadowLoss:
        'The sun shines straight through me. At least there used to be something grey on the ground beside me. Where has it gone?',
      mondayAbolition:
        'On Sundays everyone is at home and shrieks so nicely. The day after, they’re at the office and I wail at empty chairs. That day can go.',
      weekendExtension:
        'On Saturdays and Sundays people are at home, so I have an audience. Two days aren’t enough for me, please add one.',
      timeTravelPast:
        'I’d like to be there once more, just before I fell down the stairs. Only to switch the light on.',
      timeTravelFuture:
        'One day somebody who believes in me will move in. I’m tired of waiting, I’d like to go straight to that year.',
      treasureBurial:
        'I can’t spend my gold any more, the coins fall right through me. Put it in the ground, then at least it can’t fall any further.',
      treasureDig:
        'I’ve been guarding a chest under the oak for a long time. Now I want it up here, but my hands go through the spade.',
    },
    robot: {
      coffinParking:
        'Object: wood, two metres, with lid and pillow. Parked: 10 pm to 6 am. Engine: not found. Permission: not found.',
      coffinReturn:
        'Object: wood, two metres, with lid and pillow. Yesterday: present. Today: towed. Please undo.',
      hauntingPermit:
        'Feature ‘Boo’ has been installed. Location: other people’s flats, at night. Missing: permission.',
      hauntingComplaint:
        'Plates fly through my flat at night without an engine. Sound: chains. Culprit: transparent. Please switch off.',
      dragonUpstairs:
        'Pet: flies, 900 degrees. Floor: 3. Launch pad: balcony. Smoke detector: has resigned.',
      dragonGroundFloor:
        'Pet: 900 degrees, wings wider than staircase. Floor: 0. Front door: ashes. Garden: likewise.',
      curseRenewal:
        'Neighbour has been croaking for 364 days as ordered. Subscription ends tomorrow. Requested: another 365 days.',
      curseFirst:
        'Neighbour said ‘tin can’. Experience with revenge: 0. Desired result: neighbour croaks like a frog.',
      gravityExemption:
        'Drop height: edge of table. Falls today: 14. Please switch off the feature ‘falling down’ for me.',
      gravityReturn:
        'The feature ‘falling down’ has been switched off. That was an error. Location: ceiling. Please switch on again.',
      shadowExchange:
        'Dark accessory on the ground follows me 0.2 seconds late. Under warranty. Please send replacement.',
      shadowLoss:
        'Dark accessory on the ground: not found. Lamp: on. Search under the sofa: no results.',
      mondayAbolition:
        'The error occurs every seven days, always right after Sunday. Solution: delete day.',
      weekendExtension:
        'A full charge takes three days. Only Saturday and Sunday are free of work. Please append one day.',
      timeTravelPast:
        'Yesterday ‘Delete all’ was pressed by accident. Please send me to the day before. I will hold on to the finger.',
      timeTravelFuture:
        'My next update will be released in 40 years. Waiting: inefficient. Please send me there directly.',
      treasureBurial:
        'Gold coins: 4096. Safest storage: one metre below the park. Please provide a hole. Coordinates: secret.',
      treasureDig:
        'Coordinates: park, old oak, minus one metre. Contents: gold coins. Status: down. Desired status: up.',
    },
    witch: {
      coffinParking:
        'My broom fits in the umbrella stand, but my bed doesn’t. Oak, with a lid, sleeps one. May it stand at the roadside at night?',
      coffinReturn:
        'Your tow truck was faster than my broom. My bed was on the back of it, the one with the lid. Hand it over!',
      hauntingPermit:
        'I’d like to rattle other people’s pots at night, and my cat will do the howling. We’ve rehearsed it all, only the paperwork is missing.',
      hauntingComplaint:
        'Somebody stirs my cauldron at night, and I can see the wallpaper through him. I want him out.',
      dragonUpstairs:
        'He heats my cauldron, three flights up. And from the balcony we race each other, me on my broom.',
      dragonGroundFloor:
        'He heats my cauldron, right at the bottom, because his wings won’t go round the stairs. We no longer have a front door.',
      curseRenewal:
        'The one next door has been a very decent frog for twelve months. It’ll wear off next week, and the pond suits him so well.',
      curseFirst:
        'Until now I’ve always tried cake. But the one next door sprayed my cat with water, so I thought I’d give warts a go.',
      gravityExemption:
        'My broom is being repaired, and without it I fall like everybody else. How embarrassing. I’d like to stay up without it.',
      gravityReturn:
        'One spoonful too many in the potion, and now my breakfast is stuck to the ceiling. So am I. Please get us down again.',
      shadowExchange:
        'Mine has a hunchback, and I stand perfectly straight. I can’t be seen with it. I’d take a used one, too.',
      shadowLoss:
        'My cat still has hers, and so does my broom. Only my bit of the wall stays empty in the evening.',
      mondayAbolition:
        'I’ve drowned the day after Sunday in toad slime, and it still comes back every week. Now it’s your turn.',
      weekendExtension:
        'I put the potion on early on Saturday, and by Sunday evening it’s half done. It needs another day off, and so do I.',
      timeTravelPast:
        'Somebody ate the roof of the gingerbread house in 1812. I’d like to go there, sit down next to it and see who it was.',
      timeTravelFuture:
        'My crystal ball only shows the weather in a hundred years. It’ll be glorious. I’d like to go.',
      treasureBurial:
        'I can turn lead into gold now. I just can’t stop. The chests have to go underground before anybody notices.',
      treasureDig:
        'My grandmother hid her gold under three toadstools. I have the map, and I have a spade. It’s time it saw the light.',
    },
    dwarf: {
      coffinParking:
        'Built it myself, solid oak, with a lid. I want to sleep in it at the roadside at night. I only need half a parking space.',
      coffinReturn:
        'Three weeks I spent building it, oak, with a lid and a pillow. I leave it in a no-parking zone once, and it’s gone. I want it back.',
      hauntingPermit:
        'I fit into any kitchen cupboard. I’d like to sit in other people’s at night and rattle chains. But properly, with a permit.',
      hauntingComplaint:
        'Somebody walks through my wall at night. I built that wall myself, you don’t just walk through it!',
      dragonUpstairs:
        'He melts my ore, right next to the sofa. Third floor, because he needs a balcony to take off from. I’ve already carried the anvil up.',
      dragonGroundFloor:
        'He melts my ore, right next to the sofa. He can’t do stairs, and the steps are too high for me. So we live right at the bottom.',
      curseRenewal:
        'My neighbour hasn’t grown a beard since last year. It’s wearing off now, I’ve seen stubble. Another year, please.',
      curseFirst:
        'My neighbour put me in his flower bed, next to the plastic deer. I’ve been peaceful until now, but I want his beard to fall out.',
      gravityExemption:
        'The top shelf is my enemy. If I can’t fall down any more, I won’t need a ladder either.',
      gravityReturn:
        'I work underground, so what am I doing on the ceiling? The floating was a mistake. Get me down again.',
      shadowExchange:
        'Mine is shorter than me. That takes some doing! I’m giving it back, and I want a big one.',
      shadowLoss:
        'I didn’t notice in the mine, it’s dark down there. But up here in the sun there’s nothing next to me. It must still be below.',
      mondayAbolition:
        'Six days of digging, gladly. But not the one when my head is still buzzing from Sunday. We don’t need that day.',
      weekendExtension:
        'The barrel is big, and two days off are short. I only get through half of it by Sunday evening. Give me one more.',
      timeTravelPast:
        'My great-grandfather took a wrong turn in 1820, and the mine has been crooked ever since. I want to pop over and show him the way.',
      timeTravelFuture:
        'Our tunnel will be finished in a hundred and twenty years. I’d just like to walk through it now.',
      treasureBurial:
        'Anybody can bring gold up. For once I want to take a full chest down, nice and deep, and there it stays.',
      treasureDig:
        'I can smell gold, right under your car park. That’s where the cross on my map is, too. It has to come up, and the car park has to go.',
    },
    alien: {
      coffinParking:
        'On my planet we sleep in wooden boxes with a lid. Mine would like to stand with your cars at night. It comes in peace.',
      coffinReturn:
        'Your people have abducted my sleeping box! Oak, with a lid, it was standing quietly between two cars. Usually we do the abducting.',
      hauntingPermit:
        'I wish to scare Earthlings at night, but the traditional way: sheet, chains, through the wall. Does one need a permit?',
      hauntingComplaint:
        'Something transparent lives in my rented flat. It rattles at night and never says hello. It isn’t one of ours. Please remove.',
      dragonUpstairs:
        'I was told that Earthlings keep pets. Mine breathes fire and lands on the balcony on the third floor. Am I doing it right?',
      dragonGroundFloor:
        'My pet has wings and got stuck in the staircase with them. Now we live right at the bottom. The garden has turned black, is that normal?',
      curseRenewal:
        'My neighbour has been glowing green for one Earth year. Now he’s fading, and I can’t find my way home at night. Another year, please.',
      curseFirst:
        'The Earthling next door sawed off my antenna. At home I would vaporise him. Here one starts with warts, I believe?',
      gravityExemption:
        'On my planet you only fall if you want to. Here nobody even asks. I don’t want to any more.',
      gravityReturn:
        'I wanted it to be like home, with everything floating. But Earth soup isn’t made for that. Please put everything back down.',
      shadowExchange:
        'When I landed, I was assigned a flat, dark Earthling. It never says a word. I’d like a more talkative one.',
      shadowLoss:
        'Ever since I landed, a flat, dark Earthling had been stuck to my feet. It came along everywhere. Now it’s gone, and I’m worried.',
      mondayAbolition:
        'We have examined your week. Six days are harmless. The one after Sunday makes Earthlings ill and should be removed.',
      weekendExtension:
        'For two days Earthlings do nothing, and I wish to study that. I’ve barely started when Sunday is over. I need a third one.',
      timeTravelPast:
        'In 1969 there was finally an Earthling on the Moon, and we were out shopping. I’d like to go there and wave.',
      timeTravelFuture:
        'I’ve radioed home. The answer will arrive in 800 years. I’d like to go straight to when it’s here.',
      treasureBurial:
        'The yellow metal makes Earthlings so restless. I’d like to put mine deep in the ground and draw a cross on a map. Is that how it’s done?',
      treasureDig:
        'There’s a cross on this map. We measured it from above: a chest full of gold, one metre down. I’d like to bring it up.',
    },
    dragon: {
      coffinParking:
        'My bed is oak, with a lid, and hardly singed at all. I’d like to leave it at the roadside at night.',
      coffinReturn:
        'I only sneezed, and the no-parking sign was gone. Now my bed is gone as well, the one with the lid. Where have you towed it?',
      hauntingPermit:
        'Smoke under the door, hissing in the chimney, I can do it all. I’d like to do it to other people’s tenants at night, but with a stamp.',
      hauntingComplaint:
        'Something moans in my wall at night. When I blow at it, only the wallpaper goes, and the see-through fellow laughs. I want it to stop.',
      dragonUpstairs:
        'My nephew is moving in with me on the third floor. He’s learning to fly and needs the balcony. Just put ‘pet’, it’s quicker.',
      dragonGroundFloor:
        'My nephew is moving in with me, right at the bottom. His wings got stuck in the staircase. Just put ‘pet’, it’s quicker.',
      curseRenewal:
        'My neighbour’s barbecue hasn’t lit for a year. Such a quiet summer! It’s ending now, and I’d like another one.',
      curseFirst:
        'My neighbour has a barbecue every evening and asks me to give it a quick puff. I’ve never wished anyone ill before. Could he be a frog?',
      gravityExemption:
        'I’ve become too heavy to fly. It was the biscuits. Instead of a diet, I’d prefer nothing to pull me down any more.',
      gravityReturn:
        'Lately I just hang in the air without flapping my wings, and I can’t get down. I want to be able to land properly again.',
      shadowExchange:
        'When mine falls on the village, everybody runs. I’m only out for a little fly. Do you have one shaped like a butterfly?',
      shadowLoss:
        'The meadow used to go dark when I flew over it. Now the sheep just keep lying in the sun. Something is missing there.',
      mondayAbolition:
        'I sleep so well on Sundays, and the morning after, the alarm goes off. I’ve burnt eleven of them. Better take the day away.',
      weekendExtension:
        'A proper nap takes me three days. Saturday and Sunday are only two. There has to be another one.',
      timeTravelPast:
        'In 1234 there were still knights around here, fresh in the tin. I’d like to go there for lunch.',
      timeTravelFuture:
        'I have an egg in the oven that will hatch in three hundred years. I’d like to pop over and say hello.',
      treasureBurial:
        'Gold is hard to lie on, and my back won’t take it any more. I want it underground, with a map, so that I can visit it.',
      treasureDig:
        'I slept so well in the park, there has to be gold under it. The map has a cross in that very spot. I want to bring it up.',
    },
    troll: {
      coffinParking:
        'Nobody makes beds for two heads, so we sleep in oak with a lid. May it stand at the roadside at night? One of us will keep watch.',
      coffinReturn:
        'I said it’s a no-parking zone. He said nobody will notice. Now our bed with the lid has been towed, and we want it back.',
      hauntingPermit:
        'He says hoo, I say boo, at night, in other people’s flats. It sounds really good with two. All we need now is permission.',
      hauntingComplaint:
        'Something whispers in our flat at night. I thought it was him, and he thought it was me. Then it went through the wall. Make it stop.',
      dragonUpstairs:
        'He wanted a bird, I wanted a fireplace. Now we have both in one. It lives with us on the third floor and takes off from the balcony.',
      dragonGroundFloor:
        'He wanted a cat, I wanted a stove. Now we have both in one, with wings. The stairs didn’t survive, so we live right at the bottom.',
      curseRenewal:
        'Our neighbour has only talked backwards for a year. We both laugh about it, and that doesn’t happen often. Another year, please.',
      curseFirst:
        'Our neighbour only ever says hello to one of us. We’ve always put up with it. Now we’ve taken a vote, and he’s getting warts.',
      gravityExemption:
        'Two heads weigh twice as much, and we share the shoulders. From now on, nothing is to pull us down any more.',
      gravityReturn:
        'He likes it on the ceiling, but I keep bumping my head. And his. We’d like to be back on the floor.',
      shadowExchange:
        'Ours only has one head, and every evening we argue about whose it is. We’re giving it back and would like one with two.',
      shadowLoss:
        'There’s nothing dark on the ground next to us any more, not even in the sun. I think it’s still under the bridge. He thinks it’s my fault.',
      mondayAbolition:
        'We never agree, except on this: whatever it is that comes after Sunday every week has to go. Straight to Tuesday, please.',
      weekendExtension:
        'He gets to decide on Saturdays, I do on Sundays. We never get round to what we both want. For that we need another day off.',
      timeTravelPast:
        'He says our bridge was made of wood in 1650. I say it was stone. We’d like to go there and check, so that there’s finally some peace.',
      timeTravelFuture:
        'We’ve made a bet on which of us goes bald first. We’d like to go thirty years ahead and check.',
      treasureBurial:
        'He always spends our gold on nonsense. I want it deep in the ground, and he has to close his eyes while we fill in the hole.',
      treasureDig:
        'He buried our gold in the park and forgot where. I peeked: the old oak, one metre down. We want it back up.',
    },
    /* Only without quirks, when it comes undisguised */
    shapeshifter: {
      coffinParking:
        'Last night I slept at the roadside as a van, tonight I’d rather be an oak box with a lid. May I stay there like that?',
      coffinReturn:
        'I only pretended to be a parking meter for a moment. When I was done, your people already had my bed with the lid on the hook.',
      hauntingPermit:
        'I can be a sheet that drifts through other people’s flats at night. Or an armchair that sighs. I’d just like it to be allowed.',
      hauntingComplaint:
        'I was being a floor lamp at night, minding my own business, when somebody came through the wall and switched me off. Make it stop.',
      dragonUpstairs:
        'It isn’t me this time. He’s real, breathes fire and takes off from the balcony on the third floor.',
      dragonGroundFloor:
        'I copied a door for him that’s wide enough for his wings. We live right at the bottom. The soot in the garden isn’t a copy, that’s real.',
      curseRenewal:
        'The one next door has been a frog for a year, and at last I’m not the only one who changes. It’s nearly over. Another twelve months, please.',
      curseFirst:
        'The one next door told me to pick a face and stick to it. I’ve never done anything like this, but his could do with some warts now.',
      gravityExemption:
        'I already make quite a good cloud. I just keep falling down. That would have to stop.',
      gravityReturn:
        'I was a balloon for an afternoon. Now I’m myself again, and I’m still stuck to the ceiling. Please let me down.',
      shadowExchange:
        'I change, but it doesn’t. It has looked like a watering can since March. Do you have one that joins in?',
      shadowLoss:
        'It always kept up when I changed shape. Not last time, it seems. The ground next to me is empty, even in the midday sun.',
      mondayAbolition:
        'I can be anything, even well rested. It just never works on the day after Sunday. Please get rid of it.',
      weekendExtension:
        'On Saturday I’m a sofa, on Sunday a cushion. There’s never time for the blanket. I need another day off.',
      timeTravelPast:
        'I’ve forgotten what I looked like in the beginning. I’d like to go to my first day at school and check.',
      timeTravelFuture:
        'I’d like to know what people will be wearing in two hundred years. Then I’ll put it on today.',
      treasureBurial:
        'As a piggy bank I’m full. Now the gold has to go into a deep hole, and there’ll be a cross on the map.',
      treasureDig:
        'I stood next to it as a tree for years, so I wouldn’t forget the spot. Now I want the chest of gold out again.',
    },
    medusa: {
      coffinParking:
        'Oak, two metres long, with a lid. The lid matters most, because of people peering in at night. May it stand between the cars like that?',
      coffinReturn:
        'My bed with the lid has been towed away. The driver gave me one last look. You can keep him, but not the bed.',
      hauntingPermit:
        'I’d like to stand behind the bathroom mirror in other people’s flats at night and hiss. I’ll keep my eyes shut, promise.',
      hauntingComplaint:
        'Something rattles its chains in my flat at night. I give it a hard stare, but it won’t turn to stone, it’s see-through. Please make it stop.',
      dragonUpstairs:
        'My hair wanted a big brother. He breathes fire, lives with us on the third floor and takes off from the balcony.',
      dragonGroundFloor:
        'He’s like my hair, only bigger and with wings. They don’t fit up the stairs, so he lies right at the bottom by the patio door and smokes.',
      curseRenewal:
        'My neighbour has looked very decorative in the garden for a year. Next week he’ll go soft again. Could we extend that?',
      curseFirst:
        'The man next door wears sunglasses, so my stare doesn’t work. I’ve never tried anything else. What does one start with, warts?',
      gravityExemption:
        'My hair loves to float, but the rest of me keeps falling down. I’d like all of us to stay up together.',
      gravityReturn:
        'I’m stuck to the ceiling, and everyone looks up at me. That isn’t healthy for anybody. I’d like to stand on the floor again.',
      shadowExchange:
        'Mine wriggles so much at the top that children cry. Do you have one with straight hair?',
      shadowLoss:
        'There was always such lovely wriggling on the wall behind me. Now the wall is empty, and the lamp is on.',
      mondayAbolition:
        'On the day after Sunday I have to wake eight heads at once, and each wants five more minutes. Just strike that day out.',
      weekendExtension:
        'I need Saturday to wash my hair and Sunday to comfort it. That leaves nothing for me. I need one more day off.',
      timeTravelPast:
        'Three thousand years ago someone dropped by with a very shiny shield. I’d like to get there first and lock the door.',
      timeTravelFuture:
        'In five hundred years, all my acquaintances will be in a museum. I’d like to go there and visit them. I’ll pay for the ticket.',
      treasureBurial:
        'My hair has been sitting on the gold, and nothing has hatched. Now it should go deep into the ground, with a cross on the map.',
      treasureDig:
        'I’m afraid I looked at the man with the treasure map. The map is still readable. I’d like to bring up the chest under the oak now.',
    },
    mermaid: {
      coffinParking:
        'By day I lie in the tub, but at night I prefer it dry, in oak with a lid. A spot by the kerb would be nice, ideally near a drain.',
      coffinReturn:
        'I only popped into the fountain. When I came back, your people had towed my bed with the lid. And I can hardly run after it.',
      hauntingPermit:
        'I’d like to sing out of other people’s plugholes at night and rattle my anchor chain. The tenants should be scared, but with a permit.',
      hauntingComplaint:
        'At night somebody comes through my bathroom wall and pulls the plug. They’re see-through, and they giggle. This has to stop.',
      dragonUpstairs:
        'He heats my bathwater, up on the third floor. From the balcony he flies to the sea and brings me back some seaweed.',
      dragonGroundFloor:
        'He heats my bathwater. His wings won’t fit up any stairs, and I can’t climb them either, having no legs. So we live right at the bottom.',
      curseRenewal:
        'My neighbour has had gills for a year, and we get on splendidly. They’re about to drop off. Another twelve months, please.',
      curseFirst:
        'The man next door goes fishing in my garden pond. So far I’ve only splashed, but now he should croak. How does one begin?',
      gravityExemption:
        'In the water I’m fine. As soon as I’m out, everything pulls me down. I’d like to simply float on land as well.',
      gravityReturn:
        'My bathwater has risen to the ceiling, and so have I. It drips far worse from up here. Please let everything down again.',
      shadowExchange:
        'Mine has two legs all of a sudden. I find that tactless. I’d like to swap it for one with a fin.',
      shadowLoss:
        'It always used to lie beneath me on the seabed. Now there’s only bright sand. Perhaps the current took it.',
      mondayAbolition:
        'Every week it’s the same: after Sunday everyone goes to the office, and the pool shuts for cleaning. That day can go.',
      weekendExtension:
        'By the time the tub is full it’s Saturday evening, and on Sunday it’s empty again. I need one more day off for my bath.',
      timeTravelPast:
        'In 1492 I fell asleep just as the three ships went by. I’d like to go back and wave this time.',
      timeTravelFuture:
        'They say all this will be under water in two hundred years. I’d like to go there now and choose a flat.',
      treasureBurial:
        'There’s so much gold lying in the sea that anyone can find some. Mine should go into a deep hole on land. Somebody else would have to dig, though.',
      treasureDig:
        'There was a map in a bottle, with a cross in the city park. For once a chest isn’t under water. I’d like to raise it.',
    },
    werewolf: {
      coffinParking:
        'When I turn round three times before lying down, I bump into everything at home. My oak box with the lid should stand outside at night.',
      coffinReturn:
        'I only stopped at a lamp post, and my bed was towed away. Oak, with a lid and tooth marks. I can smell that you have it.',
      hauntingPermit:
        'I howl once a month anyway. I’d like to do it in other people’s hallways at night, with chains. I could bring a lead, too.',
      hauntingComplaint:
        'Something rattles in my wall at night. I growl, I bark, and it walks straight through me. Make it stop.',
      dragonUpstairs:
        'He does bring the stick back, but by then it’s on fire. We live on the third floor, and he takes himself for walks from the balcony.',
      dragonGroundFloor:
        'We love going into the garden together, I dig and he scorches. His wings don’t do stairs, so we live right at the bottom.',
      curseRenewal:
        'My neighbour has had fleas for a year, and they’re mine. It’s about to run out, and I don’t want them back. Another year, please.',
      curseFirst:
        'The man next door has bought a dog whistle. So far I’ve only growled. Now he should get something itchy. It would be my first time.',
      gravityExemption:
        'I jump for the moon and land in the flower bed every time. Without all this falling down I’d finally reach it.',
      gravityReturn:
        'I jumped for a ball and stayed up here. The ball came down ages ago. I’d like to do the same, please.',
      shadowExchange:
        'I’ve been chasing mine for years, and it won’t be caught. Please give me a slower one.',
      shadowLoss:
        'I chased it until it was gone. Now there’s nothing on the ground beside me, not even at noon. I didn’t mean it like that.',
      mondayAbolition:
        'At the weekend I’m allowed on the sofa, and the day after Sunday everyone moans about the hair. Abolish that day.',
      weekendExtension:
        'On Saturday I run through the woods, on Sunday I look for my trousers. I need another day off after that, to rest.',
      timeTravelPast:
        'In 1974 something bit me in the woods. I’d like to be there just before and suggest a different path.',
      timeTravelFuture:
        'In eighty years there will be hotels on the moon, they say. I can’t wait that long. Take me straight to that year.',
      treasureBurial:
        'It works with bones: dig a hole, drop it in, cover it up. Now I’d like to do that with my gold, but with a map.',
      treasureDig:
        'I was digging for a bone in the city park and hit a chest. Something is shining in there. I’d like to get it all the way out.',
    },
  },
};

export default en;
