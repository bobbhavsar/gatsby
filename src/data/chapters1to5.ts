import { StudyChapter } from '../types';

export const chapters1to5: StudyChapter[] = [
  {
    id: 'ch-1-characters',
    number: 1,
    title: 'Characters Deep Dive',
    studyGuideBullet:
      'Know the characters very well – who they are, what is important to them, key scenes in the text, physical descriptions, mannerisms, what happens to them by the end of the novel, etc.',
    subtitle:
      'Every major and minor character: physical traits, tics, obsessions, key scenes, and ultimate fates.',
    keyTakeaways: [
      'Gatsby (born James Gatz) is defined by his "heightened sensitivity to the promises of life," his restless mannerisms (tapping foot, opening/closing hand, "old sport"), and his singular obsession with recapturing Daisy.',
      'Tom Buchanan is "sturdy, straw haired," with a "cruel body," "arrogant eyes," and a "gruff husky tenor" voice; he represents brute Old Money dominance, hypocrisy, and racism.',
      'Daisy Buchanan has a low, thrilling voice "full of money" (Ch. 7) that compels people to lean in; she ultimately retreats into Tom’s wealth without sending even a flower to Gatsby’s funeral.',
      'Jordan Baker is an "incurably dishonest" professional golfer with a "wan, charming discontented face," "grey sun-strained eyes," and an erect, chin-up posture ("balancing something on it").',
      'George Wilson is "blonde, spiritless, anæmic," veiled in white ashen dust, who mistakes Eckleburg’s billboard eyes for God and shoots Gatsby before killing himself.'
    ],
    sections: [
      {
        title: 'Major Characters: Profiles, Mannerisms & Fates',
        badge: 'Core Cast',
        table: {
          headers: ['Character', 'Physical Description & Mannerisms', 'What Matters Most & Key Scenes', 'Fate by End of Novel'],
          rows: [
            [
              'Jay Gatsby (James Gatz)',
              'Year or two over 30; tanned skin drawn tight; short hair trimmed daily; rare, eternally reassuring smile; "old sport"; restless (tapping foot, opening/closing hand, balancing on car dashboard); pink suit, white flannel suit with silver shirt & gold tie; does NOT drink.',
              'Obsessed with Daisy & repeating the past. Key scenes: reaching toward the green light (Ch. 1), meeting Nick at his party (Ch. 3), lunch with Wolfshiem (Ch. 4), tea reunion & throwing shirts (Ch. 5), Plaza Hotel showdown (Ch. 7), shot in pool (Ch. 8).',
              'Shot dead by George Wilson while floating on a pneumatic mattress in his pool; only Nick, Henry Gatz, Owl Eyes, the minister, and a few servants attend his funeral.'
            ],
            [
              'Nick Carraway',
              'Turns 30 in Ch. 7 (on the day of Myrtle’s death); Yale (New Haven) 1915, WWI veteran (Third Division, Ninth Machine-Gun Battalion); claims to reserve judgment and be "one of the few honest people."',
              'Works in the bond business at the Probity Trust; lives in an $80/month "cardboard bungalow" in West Egg. Key scenes: dinner at Buchanans’ (Ch. 1), drunk at Myrtle’s flat (Ch. 2), arranges Gatsby-Daisy tea (Ch. 5), breaks off with Jordan & confronts Tom (Ch. 9).',
              'Disillusioned by the East’s moral decay ("distorted beyond my eyes’ power of correction"), he moves back to the Midwest in autumn.'
            ],
            [
              'Daisy Fay Buchanan',
              'Low, thrilling, murmurous voice ("full of money"); "sad and lovely" face with bright eyes & passionate mouth; dresses in white (Ch. 1, 4, 7); murmurs to make people lean toward her.',
              'Security, wealth, ease, and being adored. Key scenes: "beautiful little fool" speech (Ch. 1), wedding-eve breakdown with Gatsby’s letter & $350,000 pearls (Ch. 4), crying over Gatsby’s shirts (Ch. 5), Plaza Hotel breakdown & fatal hit-and-run (Ch. 7).',
              'Reconciles/conspires with Tom at the kitchen table; flees East Egg with Tom and baggage, leaving no address and sending no message or flower to Gatsby.'
            ],
            [
              'Tom Buchanan',
              '30 years old; sturdy, straw-haired, hard mouth, supercilious manner, shining arrogant eyes; "cruel body" of enormous leverage in riding clothes/boots; gruff husky tenor; leans aggressively forward.',
              'Power, racial/social dominance ("The Rise of the Coloured Empires" by Goddard), and possession of both Daisy and Myrtle. Key scenes: breaks Myrtle’s nose (Ch. 2), investigates Gatsby & exposes his "drug stores" at the Plaza (Ch. 7), directs Wilson to Gatsby (Ch. 8/9).',
              'Escapes with Daisy; later seen by Nick on Fifth Avenue buying a pearl necklace or cuff buttons, convinced he was "entirely justified."'
            ],
            [
              'Jordan Baker',
              'Slender, small-breasted; erect cadet-like carriage, chin raised as if balancing something; "autumn-leaf yellow" hair; "grey sun-strained eyes"; wears evening dresses like sports clothes.',
              'Self-sufficiency, excitement, and avoiding disadvantage. Incurably dishonest (cheated in golf semi-final; left borrowed car in rain). Key scenes: tells Nick of Tom’s affair (Ch. 1), relates Gatsby-Daisy 1917 Louisville romance (Ch. 4), bad-driver metaphor with Nick (Ch. 3 & 9).',
              'Breaks off with Nick in Ch. 9 after he "threw [her] over on the telephone"; tells him she is engaged to another man.'
            ]
          ]
        }
      },
      {
        title: 'Secondary & Crucial Supporting Characters',
        badge: 'High-Yield Exam Details',
        bullets: [
          {
            label: 'Myrtle Wilson',
            detail:
              'Mid-thirties, faintly stout, carries "surplus flesh sensuously," "immediately perceptible vitality." Lives above George’s garage in the Valley of Ashes. Changes outfits (dark blue crepe-de-chine -> brown figured muslin -> cream-colored chiffon) to imitate upper-class hauteur. Buys an Airedale puppy ($10). Tom breaks her nose for shouting "Daisy!" (Ch. 2). Killed instantly by Daisy driving Gatsby’s yellow car (Ch. 7).'
          },
          {
            label: 'George B. Wilson',
            detail:
              'Blonde, spiritless, anæmic, faintly handsome, light blue eyes, veiled in white ashen dust; owns "Repairs. GEORGE B. WILSON. Cars Bought and Sold." Married 12 years; borrowed a friend’s best suit to marry Myrtle. Locks Myrtle upstairs after finding an expensive braided-silver dog leash (Ch. 7–8). Tells Michaelis "God sees everything" while staring at Eckleburg’s eyes. Walks to West Egg, shoots Gatsby, and shoots himself in the grass.'
          },
          {
            label: 'Meyer Wolfshiem',
            detail:
              'Small, flat-nosed, tiny eyes, two fine growths of hair in either nostril; wears cufflinks made of "finest specimens of human molars." Gatsby’s "gonnegtion" who fixed the 1919 World’s Series. Runs "The Swastika Holding Company" (Ch. 9). Claims he "made" Gatsby out of nothing at Winebrenner’s poolroom. Refuses to attend Gatsby’s funeral: "Let us learn to show our friendship for a man when he is alive and not after he is dead."'
          },
          {
            label: 'Owl Eyes',
            detail:
              'Stout, middle-aged man with enormous owl-eyed spectacles. Discovered drunk in Gatsby’s Gothic library in Ch. 3, amazed that the books are "bona fide piece[s] of printed matter" with real pages (though uncut). Crashes a coupé into a ditch leaving the party (Ch. 3). Returns as the ONLY party guest to attend Gatsby’s funeral in Ch. 9 ("The poor son-of-a-bitch").'
          },
          {
            label: 'Ewing Klipspringer ("The Boarder")',
            detail:
              'Dishevelled young man with shell-rimmed glasses and scanty blonde hair who practically lives at Gatsby’s mansion, doing liver exercises on the floor and playing "The Love Nest" and "Ain’t We Got Fun" on the piano (Ch. 5). In Ch. 9, he refuses to attend the funeral (going to a picnic in Greenwich) and calls Nick ONLY to ask for the tennis shoes he left behind.'
          },
          {
            label: 'Dan Cody & Henry C. Gatz',
            detail:
              'Dan Cody: 50-year-old millionaire from Nevada silver & Montana copper; yacht Tuolomee; mentor to 17-year-old James Gatz for 5 years until Ella Kaye came aboard in Boston and Cody died (Gatsby lost his $25,000 legacy). Henry C. Gatz: Gatsby’s solemn old father from Minnesota in a cheap ulster; proud of his son’s mansion and shows Nick Gatsby’s 1906 "Hopalong Cassidy" self-improvement schedule.'
          },
          {
            label: 'Catherine, the McKees, Michaelis & Pammy',
            detail:
              'Catherine (Myrtle’s sister): red bob, plucked/redrawn eyebrows, clicking pottery bracelets; lies to Nick that Daisy is Catholic (Ch. 2); lies at the inquest that Myrtle had no affair (Ch. 9). Chester & Lucille McKee: pale feminine photographer ("Montauk Point—the Gulls") and his shrill wife (Ch. 2). Michaelis: young Greek coffee-joint owner who stays with Wilson overnight (Ch. 7–8). Pammy Buchanan: Tom & Daisy’s 2-year-old daughter ("yellowy hair," Ch. 7).'
          }
        ]
      }
    ],
    quotes: [
      {
        text: '“Whenever you feel like criticizing any one, just remember that all the people in this world haven’t had the advantages that you’ve had.”',
        speaker: 'Nick’s father (quoted by Nick)',
        context: 'Opening lines of the novel establishing Nick’s claimed tolerance.',
        ref: 'Chapter 1, p. 3'
      },
      {
        text: '“I’m glad it’s a girl. And I hope she’ll be a fool—that’s the best thing a girl can be in this world, a beautiful little fool.”',
        speaker: 'Daisy Buchanan',
        context: 'Describing her reaction after Pammy’s birth while Tom was absent.',
        ref: 'Chapter 1, p. 20'
      },
      {
        text: '“They were careless people, Tom and Daisy—they smashed up things and creatures and then retreated back into their money or their vast carelessness...”',
        speaker: 'Nick Carraway',
        context: 'Nick’s final judgment of Tom and Daisy after meeting Tom on Fifth Avenue.',
        ref: 'Chapter 9, p. 191'
      }
    ],
    examTraps: [
      'TRAP: Myrtle’s sister Catherine claims Daisy won’t divorce Tom because Daisy is Catholic. FALSE — Nick explicitly notes "Daisy was not a Catholic and I was a little shocked at the elaborateness of the lie" (Ch. 2, p. 37).',
      'TRAP: Gatsby’s mansion was built by his family. FALSE — It was built by a brewer a decade earlier who wanted neighboring cottages thatched with straw (Ch. 5, p. 94–95).',
      'TRAP: Who was driving the coupé that crashed outside Gatsby’s party in Ch. 3? NOT Owl Eyes — Owl Eyes insists "I wasn’t even trying [to drive]" and a second pale, dangling man steps out of the wreck asking for a gas station even though the wheel came off (Ch. 3, p. 59–61).'
    ]
  },
  {
    id: 'ch-2-plot',
    number: 2,
    title: 'Plot Sequencing & Timeline',
    studyGuideBullet: 'General understanding of the order of the major events in the plot',
    subtitle:
      'The whole story in the order it really happens: from James Gatz’s 1906 schedule to Nick’s last night on the beach, with the exact words of the novel.',
    keyTakeaways: [
      'Two timelines run at once. Nick tells the story in the summer of 1922, but he keeps stopping to tell older stories: Dan Cody (Ch. 6), Louisville in October 1917 (Ch. 4 and 8), and Daisy’s wedding night in June 1919 (Ch. 4).',
      'The novel’s present runs from the spring of 1922, when Nick moves East, to October 1922, when he leaves. Everything in Chapters 1–9 happens inside that one year.',
      'Chapter 7 is one single day and the turning point of the whole book: the servants replaced, the lunch at the Buchanans’, the gas stop at Wilson’s garage, the Plaza Hotel, Myrtle’s death, and Gatsby’s watch outside Daisy’s house until four in the morning.',
      'Chapter 9 has a strict order after the death: Wolfshiem’s letter, Slagle’s telephone call, Mr. Gatz on the third day, Klipspringer at night, Wolfshiem’s refusal on the morning of the funeral, the funeral, then Jordan and Tom.',
      'The order carries the theme. Gatsby believes he can “repeat the past,” and the book ends with boats “borne back ceaselessly into the past.”',
      'For the 6 Plot Sequencing questions, learn three fixed chains: the backstory (1906 → 1917 → 1919 → 1922), Chapter 7’s single day, and the funeral week of Chapter 9.'
    ],
    sections: [
      {
        title: 'How the Book Is Built: Two Timelines at Once',
        badge: 'Method',
        paragraphs: [
          'Nick Carraway tells the story from memory, “two years later,” so he does not tell it in order. Chapter 1 begins with his own advice from his father, “Whenever you feel like criticizing any one, just remember that all the people in this world haven’t had the advantages that you’ve had,” and only then do we meet Daisy, Tom and Jordan, and only at the very end of the chapter do we first see Gatsby himself, “standing with his hands in his pockets regarding the silver pepper of the stars.”',
          'The novel then moves forward in the summer of 1922, but it keeps reaching back. Chapter 4 breaks off in the middle of a July day so Jordan can tell the story of “One October day in nineteen-seventeen.” Chapter 6 stops the summer parties to give Gatsby’s real boyhood. Chapter 8 returns again to the Louisville street where Gatsby kissed Daisy. The last chapter returns to 1906, when a boy wrote “Rise from bed … 6.00 A.M.” in the back of a book.',
          'So there are two orders to learn. The first is the order Nick writes in, Chapters 1 to 9 in a row. The second is the order the events really happened. The exam tests both, and the sequencing questions almost always mix the two.'
        ]
      },
      {
        title: 'The Backstory in True Order (1906–1921)',
        badge: 'Before the Novel',
        table: {
          headers: ['When', 'What really happens', 'Exact words from the novel'],
          rows: [
            [
              'September 12, 1906',
              'A boy in North Dakota writes a daily schedule and a list of resolves on the last fly-leaf of his copy of Hopalong Cassidy. He is not yet Gatsby.',
              '“Rise from bed … 6.00 A.M.” … “Study electricity, etc” … “Save $5.00 [crossed out] $3.00 per week” … “Be better to parents.”'
            ],
            [
              'About a year later, age 17',
              'James Gatz has dropped out of St. Olaf College after two weeks and is “loafing along the beach” of Lake Superior. He rows out to Dan Cody’s yacht Tuolomee to warn him of a wind, and gives his name as Jay Gatsby.',
              '“He had changed it at the age of seventeen and at the specific moment that witnessed the beginning of his career.” “It was James Gatz who had been loafing along the beach that afternoon … but it was already Jay Gatsby who borrowed a rowboat.”'
            ],
            [
              '1907–1912: five years with Cody',
              'Gatsby is steward, mate, skipper, secretary and “jailor” on the Tuolomee. Cody’s drunken rages teach him to leave liquor alone. Cody dies, and the $25,000 left to Gatsby is lost through Ella Kaye’s legal trick.',
              '“And it was from Cody that he inherited money—a legacy of twenty-five thousand dollars. He didn’t get it.”'
            ],
            [
              '1915',
              'Nick Carraway graduates from Yale, a quarter of a century after his father, and a few years later goes to the war.',
              '“I graduated from New Haven in 1915, just a quarter of a century after my father.”'
            ],
            [
              'October 1917',
              'Lieutenant Jay Gatsby, stationed at Camp Taylor, meets eighteen-year-old Daisy Fay in Louisville. He lets her believe he comes from money like hers.',
              '“One October day in nineteen-seventeen—” “He had certainly taken her under false pretenses.”'
            ],
            [
              '1918',
              'Gatsby sails for France and fights in the Argonne. Daisy goes back to her own life and begins to want “her life shaped now.”',
              '“She wanted her life shaped now, immediately—and the decision must be made by some force—of love, of money, of unquestionable practicality—that was close at hand.”'
            ],
            [
              'June 1919',
              'The night before her wedding, Daisy is drunk on sauterne, tries to give back Tom’s pearls, and holds Gatsby’s letter until it falls apart in her wet hands. She marries Tom the next day at five o’clock.',
              '“Take ’em downstairs and give ’em back to whoever they belong to. Tell ’em all Daisy’s change’ her mine!” “She wouldn’t let go of the letter … until it came to pieces like snow.”'
            ],
            [
              '1919',
              'Meyer Wolfshiem fixes the World’s Series. Gatsby, broke and out of the army, walks into Winebrenner’s poolroom, and Wolfshiem “made him.”',
              '“He’s the man who fixed the World’s Series back in 1919.” “Start him! I made him.”'
            ],
            [
              '1919',
              'After the Armistice, Gatsby spends five months at Oxford in a program for army officers. This is the only truth behind “educated at Oxford.”',
              '“It was an opportunity they gave to some of the officers after the Armistice … I can only remember that I was there for five months.”'
            ],
            [
              '1919–1922',
              'Gatsby goes back to Louisville once, for a week, and finds that Daisy has gone. He buys his West Egg mansion and waits five years for her to walk into one of his parties.',
              '“He had waited five years and bought a mansion where he dispensed starlight to casual moths—so that he could ‘come over’ some afternoon to a stranger’s garden.”'
            ]
          ]
        }
      },
      {
        title: 'Act I — Chapters 1–3: Arrival, the Ashes, the Party',
        badge: 'Spring to midsummer 1922',
        bullets: [
          {
            label: 'Chapter 1 — Dinner at East Egg, and the first sight of Gatsby',
            detail:
              'Nick moves from the Midwest to a small rented bungalow in West Egg for eighty dollars a month. He drives to East Egg to dine with his second cousin once removed, Daisy, and her husband Tom Buchanan, whose body Nick calls “a cruel body” with “two shining, arrogant eyes.” Jordan Baker is there, “slender” and cool, with “autumn-leaf yellow” hair. Tom takes a telephone call from “some woman in New York”; Jordan tells Nick the truth about it. Daisy speaks about her baby daughter: “I hope she’ll be a fool—that’s the best thing a girl can be in this world, a beautiful little fool.” Tom then delivers his racist speech about “The Rise of the Coloured Empires.” Nick goes home and sees his neighbour for the first time: “he stretched out his arms toward the dark water in a curious way, and far as I was from him I could have sworn he was trembling.” All Nick can see is “a single green light, minute and far away.”'
          },
          {
            label: 'Chapter 2 — The Valley of Ashes and 158th Street',
            detail:
              'The next trip into New York takes Nick past the ash heaps: “about half way between West Egg and New York the motor-road hastily joins the railroad and runs beside it for a quarter of a mile.” This is “a valley of ashes—a fantastic farm where ashes grow like wheat into ridges and hills and grotesque gardens,” watched over by the billboard of Doctor T. J. Eckleburg, whose eyes are “blue and gigantic—their retinas are one yard high.” Tom stops the train and insists: “I want to see you … Get on the next train.” At the garage George Wilson is “a blond, spiritless man, anæmic, and faintly handsome.” Myrtle “walked through her husband as if he were a ghost” and shakes Tom’s hand. In the 158th Street apartment, with Catherine, Mr. and Mrs. McKee and a bottle of whiskey, Myrtle buys a puppy and chants “Daisy! Daisy! Daisy!” Tom answers with “a short deft movement” that breaks her nose with his open hand.'
          },
          {
            label: 'Chapter 3 — The party, Owl Eyes, and the meeting',
            detail:
              'Nick is one of the few guests who was really invited: “A chauffeur in a uniform of robin’s-egg blue crossed my lawn early that Saturday morning with a surprisingly formal note.” In the “blue gardens” the guests “came and went like moths among the whisperings and the champagne and the stars.” Nick sits with Jordan, watches the drunk girls and the fights, and finds a man with “enormous owl-eyed spectacles” in the library, who is amazed that the books are real: “It’s a bona fide piece of printed matter … Knew when to stop too—didn’t cut the pages.” Later Nick talks with a stranger about the war and realizes the man is his host: “I’m Gatsby.” Gatsby smiles “much more than understandingly” and slips away to take a call from Philadelphia. Outside, a coupé has lost a wheel, and Owl Eyes is standing over it: “I wasn’t even trying.”'
          }
        ]
      },
      {
        title: 'Act II — Chapters 4–6: The Story Behind Gatsby',
        badge: 'July 1922, with deep flashbacks',
        bullets: [
          {
            label: 'Chapter 4 — The drive, Wolfshiem, and Jordan’s story',
            detail:
              'Gatsby drives Nick to New York in a “cream-colored” car and tells him a story full of holes: he is the son of “well-to-do people in this Middle Western city,” he was educated at Oxford, he lived in “San Francisco,” and he hunted big game. He shows a medal “Major Jay Gatsby … For Valour Extraordinary” and a photograph of Trinity Quad. When a policeman stops them, Gatsby waves a white card and the policeman tips his cap. At lunch Meyer Wolfshiem wears cuff buttons of “finest specimens of human molars,” calls Gatsby “an Oggsford man,” and offers Nick a “gonnegtion.” Later, at the Plaza, Jordan tells Nick about “One October day in nineteen-seventeen,” when Daisy and Lieutenant Gatsby fell in love, and about the night before Daisy’s wedding, when she tried to give back the pearls. Jordan ends with the request that sets up Chapter 5: Gatsby wants Nick to invite Daisy to tea.'
          },
          {
            label: 'Chapter 5 — The tea reunion and the shirts',
            detail:
              'Gatsby offers Nick a “confidential” business on the side; Nick refuses. Gatsby then has Nick’s grass cut and sends over “a greenhouse” of flowers. The meeting happens at four o’clock in the rain. Gatsby arrives pale and sleepless in “a white flannel suit, silver shirt, and gold-colored tie,” and knocks the defunct clock off the mantel: it “took this moment to tilt dangerously at the pressure of his head,” and he catches it “with trembling fingers.” He tells Daisy, “It took me just three years to earn the money that bought it.” Nick leaves them alone for half an hour. When he comes back the rain has stopped, and Daisy is crying into Gatsby’s shirts: “They’re such beautiful shirts … It makes me sad because I’ve never seen such—such beautiful shirts before.” Afterwards Nick notices that “the colossal significance of that light had now vanished forever.”'
          },
          {
            label: 'Chapter 6 — The truth about James Gatz, and Tom’s visit',
            detail:
              'A reporter comes to the door, and Nick finally tells Gatsby’s real story: “James Gatz—that was really, or at least legally, his name.” As a boy he had “invented just the sort of Jay Gatsby that a seventeen-year-old boy would be likely to invent,” and “sprang from his Platonic conception of himself.” At seventeen he rowed out to Dan Cody’s Tuolomee, worked five years for him, and lost the $25,000 Cody left him. In the novel’s present, Tom, Mr. Sloane and a woman in a brown riding habit ride over for a drink and leave while Gatsby is fetching his coat. Tom and Daisy then come to a party; Daisy is “appalled by West Egg.” Gatsby tells Nick, “Can’t repeat the past? Why of course you can!” Nick answers with the key image of Gatsby’s love: Gatsby “knew that when he kissed this girl, and forever wed his unutterable visions to her perishable breath, his mind would never romp again like the mind of God.”'
          }
        ]
      },
      {
        title: 'Act III — Chapters 7–9: One Hot Day, and Everything After',
        badge: 'Late summer to October 1922',
        bullets: [
          {
            label: 'Chapter 7, morning — the servants, the lunch, the garage',
            detail:
              'Gatsby’s house goes dark: he has filled it with “Wolfshiem’s people” because “I wanted somebody who wouldn’t gossip. Daisy comes over quite often—in the afternoons.” On the hottest day of the summer Nick and Gatsby lunch at the Buchanans’ with Daisy, Jordan and Tom. Daisy tells Gatsby, “You always look so cool,” and Tom sees everything. Gatsby meets Pammy, who is “a beautiful little fool” of a girl in a white dress. On the way to town Tom takes the wheel of Gatsby’s yellow car and stops at Wilson’s garage for gas, where Myrtle watches from the window and mistakes Jordan for Tom’s wife.'
          },
          {
            label: 'Chapter 7, afternoon — the Plaza Hotel',
            detail:
              'In the Plaza suite Tom attacks. He calls Gatsby “an Oxford man” and sneers, “Like hell he is! He wears a pink suit.” He exposes the money: “He and this Wolfshiem bought up a lot of side-street drug-stores here and in Chicago and sold grain alcohol over the counter.” Gatsby orders Daisy to say she never loved Tom. She says, “Oh, you want too much! … I love you now—isn’t that enough? I can’t help what’s past,” and then, “Even alone I can’t say I never loved Tom.” Tom tells her to go home with Gatsby: “Go on. He won’t annoy you.”'
          },
          {
            label: 'Chapter 7, dusk — Myrtle’s death',
            detail:
              'Driving back, Daisy is at the wheel of Gatsby’s yellow car. Myrtle breaks out of the upstairs room, runs into the road, and is killed. Nick’s line fixes the moment: “So we drove on toward death through the cooling twilight.” The car does not stop. Tom, arriving behind them, finds his mistress dead and promises the police his own car is “a blue car, a coupé.” That night Gatsby keeps watch outside the Buchanans’ house until four o’clock. Nick looks through the pantry window and sees Tom and Daisy over cold fried chicken, with “an unmistakable air of natural intimacy,” as though “they were conspiring together.”'
          },
          {
            label: 'Chapter 8 — The last morning and the murder',
            detail:
              'Nick cannot sleep. At dawn a taxi brings Gatsby to his door, and Gatsby tells the whole truth about Louisville and admits that Daisy was driving: “Of course I’ll say I was.” Nick leaves for work with the only compliment he ever gives him: “They’re a rotten crowd. You’re worth the whole damn bunch put together.” Gatsby asks the gardener not to drain the pool: “You know, old sport, I’ve never used that pool all summer?” That night Wilson showed Michaelis the silver dog leash he had found and told him, “You may fool me but you can’t fool God!” In the afternoon Wilson walks to West Egg, shoots Gatsby in the pool, and shoots himself. Nick’s verdict is one word: “the holocaust was complete.”'
          },
          {
            label: 'Chapter 9 — The funeral week, and the last night',
            detail:
              'Two years later Nick writes it down. Wolfshiem answers Nick’s letter with a refusal: “I cannot get mixed up in this thing now.” Slagle telephones from Chicago: “Young Parke’s in trouble.” On the third day a telegram brings Henry C. Gatz, who shows Nick the 1906 schedule and says, “Jimmy always liked it better down East.” That night Klipspringer telephones, but only about “a pair of shoes I left there … They’re tennis shoes.” On the morning of the funeral Wolfshiem refuses in person, and at three o’clock nobody comes. At the grave Owl Eyes says, “The poor son-of-a-bitch.” In October Nick sees Jordan, then Tom on Fifth Avenue, who admits he told Wilson who owned the car: “I told him the truth.” Nick’s last night ends on the beach with “the fresh, green breast of the new world” and “boats against the current.”'
          }
        ]
      },
      {
        title: 'The Order of the Book vs. the Order of Time',
        badge: 'Sequencing cheat sheet',
        table: {
          headers: ['What Nick tells', 'Time it covers', 'What it makes us wait for'],
          rows: [
            ['Ch. 1: Dinner at East Egg, then Gatsby alone with the light', 'A June evening, 1922', 'The name “Gatsby” arrives before the man does'],
            ['Ch. 2: The ash heaps, Wilson’s garage, the 158th Street flat', 'A day or two later', 'Gatsby is absent for a whole chapter'],
            ['Ch. 3: The party, the library, “I’m Gatsby”', 'A Saturday night, midsummer', 'We learn of Daisy only through the green light'],
            ['Ch. 4: The drive, Wolfshiem, Jordan’s story', 'A July day, 1922, plus October 1917 and June 1919', 'The love story is told by someone else, a year and a half after the fact'],
            ['Ch. 5: The tea, the clock, the shirts', 'An afternoon a few days after Ch. 4', 'The dream is finally in the same room, and it shrinks'],
            ['Ch. 6: James Gatz, Dan Cody, Tom’s visit, the party', 'The summer of 1922, plus 1906–1912', 'Gatsby’s boyhood arrives a full chapter after his love story'],
            ['Ch. 7: The lunch, the Plaza, Myrtle’s death, the vigil', 'One single day and night', 'Everything after this day changes'],
            ['Ch. 8: The confession, Wilson’s night, the pool', 'The next day', 'The 1917 story is told again, in Gatsby’s own words'],
            ['Ch. 9: The calls, the funeral, Jordan, Tom, the beach', 'The following week, then October 1922', 'The 1906 schedule closes the circle back to the beginning']
          ]
        }
      },
      {
        title: 'Why the Order Matters for the Exam',
        badge: 'Analysis',
        paragraphs: [
          'Fitzgerald reveals Gatsby’s dream before he reveals Gatsby’s past. We see the green light and the parties first, so Gatsby looks like a myth. Only in Chapter 6 do we get the farm boy with the schedule, and only then does the reader see that the whole performance was built for one girl. A question that asks “when do we learn X” is really asking about this design.',
          'The order also builds the tragedy. Nick tells us in Chapter 1 that Gatsby “turned out all right at the end,” and the novel then spends eight chapters proving how wrong that hope was. The last page returns to the Dutch sailors because the story of the summer of 1922 is only the newest version of a much older American story.',
          'Finally, watch what Nick withholds. He does not tell us that Gatsby is a criminal until Chapter 4, does not tell us that Daisy was driving until Chapter 7, and does not tell us that Tom sent Wilson until Chapter 9. Each delay is a sequencing question waiting to be asked.'
        ]
      }
    ],
    quotes: [
      {
        text: '“He stretched out his arms toward the dark water in a curious way, and far as I was from him I could have sworn he was trembling.”',
        speaker: 'Nick Carraway',
        context: 'The first sight of Gatsby, alone on his lawn with the green light at the end of Chapter 1.',
        ref: 'Chapter 1'
      },
      {
        text: '“This is a valley of ashes—a fantastic farm where ashes grow like wheat into ridges and hills and grotesque gardens.”',
        speaker: 'Nick Carraway',
        context: 'The first view of the ash heaps on the road to New York.',
        ref: 'Chapter 2, p. 26'
      },
      {
        text: '“Making a short deft movement, Tom Buchanan broke her nose with his open hand.”',
        speaker: 'Nick Carraway',
        context: 'The end of the 158th Street party, after Myrtle chants Daisy’s name.',
        ref: 'Chapter 2, p. 41'
      },
      {
        text: '“It’s a bona fide piece of printed matter. It fooled me. This fella’s a regular Belasco.”',
        speaker: 'Owl Eyes',
        context: 'In Gatsby’s library in Chapter 3, before Nick has met his host.',
        ref: 'Chapter 3, p. 50'
      },
      {
        text: '“Possibly it had occurred to him that the colossal significance of that light had now vanished forever.”',
        speaker: 'Nick Carraway',
        context: 'After the tea reunion, once Daisy is finally in the room.',
        ref: 'Chapter 5, p. 100'
      },
      {
        text: '“Can’t repeat the past?” he cried incredulously. “Why of course you can!”',
        speaker: 'Jay Gatsby to Nick Carraway',
        context: 'Gatsby’s answer to Nick’s warning, at the end of Chapter 6.',
        ref: 'Chapter 6, p. 118'
      },
      {
        text: '“So we drove on toward death through the cooling twilight.”',
        speaker: 'Nick Carraway',
        context: 'The drive from the Plaza toward the Valley of Ashes, minutes before Myrtle is killed.',
        ref: 'Chapter 7, p. 145'
      },
      {
        text: '“So we beat on, boats against the current, borne back ceaselessly into the past.”',
        speaker: 'Nick Carraway',
        context: 'The final line of the novel, after the Dutch sailors and the green light.',
        ref: 'Chapter 9, p. 193'
      }
    ],
    examTraps: [
      'TRAP: Does Nick meet Gatsby before or after the evening at Myrtle’s flat? AFTER — the flat is Chapter 2 and the first meeting is at the party in Chapter 3, where Gatsby says “I’m Gatsby.”',
      'TRAP: Does the tea reunion (Ch. 5) come before or after Tom rides over to Gatsby’s house? BEFORE — the tea is Chapter 5, and Tom and Mr. Sloane arrive on horseback in Chapter 6.',
      'TRAP: Is Myrtle killed days after the Plaza scene? NO — both happen on the same day, on the drive home, as “we drove on toward death through the cooling twilight.”',
      'TRAP: When does Klipspringer call about the tennis shoes? AFTER Mr. Gatz arrives, on the night before the funeral — not straight after the death, and not after the funeral.',
      'TRAP: When does Wolfshiem refuse the funeral? TWICE — first in a letter early in the week, and again in person behind the door marked “The Swastika Holding Company” on the morning of the funeral.',
      'TRAP: Do we learn about Dan Cody before or after Gatsby’s love story? AFTER — Daisy and Louisville come in Chapter 4; Cody and James Gatz come in Chapter 6.',
      'TRAP: On which day does Nick turn thirty? On the day of the Plaza confrontation and Myrtle’s death in Chapter 7, when he thinks, “Thirty—the promise of a decade of loneliness.”'
    ]
  },
  {
    id: 'ch-3-eggs',
    number: 3,
    title: 'West Egg vs. East Egg',
    studyGuideBullet: 'West Egg vs. East Egg / New Money vs. Old Money',
    subtitle:
      'The geography of class: "less fashionable" flamboyant New Money vs. "white palaces" of aristocratic Old Money.',
    keyTakeaways: [
      'Physically, West Egg and East Egg are "identical in contour" (two enormous eggs crushed flat at the contact end, separated by a courtesy bay, 20 miles from NYC), but socially they are worlds apart.',
      'West Egg = New Money (nouveau riche): self-made, flashy, theatrical, uninhibited, desperate to belong (Gatsby, Nick as a modest renter, movie/Broadway people).',
      'East Egg = Old Money (established aristocracy): inherited wealth, understated elegance, exclusivity, ruthless self-preservation, snobbery (Tom & Daisy Buchanan).'
    ],
    sections: [
      {
        title: 'Side-by-Side Comparison: West Egg vs. East Egg',
        badge: 'Class Geography',
        table: {
          headers: ['Dimension', 'West Egg (New Money)', 'East Egg (Old Money)'],
          rows: [
            ['Key Residents', 'Jay Gatsby, Nick Carraway ($80/mo bungalow), Broadway & movie figures (Newton Orchid, Klipspringer, etc.).', 'Tom & Daisy Buchanan, Chester Beckers, Leeches, Doctor Webster Civet, Sloanes.'],
            ['Architecture & Homes', 'Gatsby’s mansion: "colossal affair," "factual imitation of some Hôtel de Ville in Normandy," spanking new under raw ivy, marble pool, 40+ acres.', 'Buchanans’ house: "white palaces of fashionable East Egg," "cheerful red and white Georgian Colonial mansion," quarter-mile lawn, sunken Italian garden.'],
            ['Social Behavior & Parties', 'Open-door chaos; guests aren’t invited—they just show up; "rules of behavior associated with amusement parks"; loud jazz, stunts, gossip.', 'Exclusive, intimate, guarded; "East Egg condescending to West Egg, and carefully on guard against its spectroscopic gayety" (Ch. 3).'],
            ['Core Values & Morals', 'Striving, illusion, romantic dreaming, purchasing status; Gatsby tries to buy his way into Daisy’s world.', 'Entitlement, "vast carelessness," inherited privilege, hypocrisy; Tom mocks Gatsby’s pink suit and "drug stores."'],
            ['Daisy’s Reaction', 'In Ch. 6, Daisy is "appalled by West Egg... this unprecedented ‘place’ that Broadway had begotten upon a Long Island fishing village."', 'Her natural habitat—safe, clean, and insulated from consequences.']
          ]
        }
      },
      {
        title: 'Why the Contrast Matters for the Exam',
        paragraphs: [
          'Fitzgerald describes the contrast as "bizarre and not a little sinister" (Ch. 1, p. 7). Even though Gatsby accumulates enough wealth to rival Tom’s, he can NEVER bridge the invisible barrier between West Egg and East Egg because Old Money is defined by lineage, shared unspoken codes, and effortless gatekeeping.',
          'Notice how in Ch. 6, Tom, Mr. Sloane, and the woman in the brown riding habit drop into Gatsby’s West Egg mansion only for a drink, then invite Gatsby to supper—only to ride off without him because Sloane is determined Gatsby shouldn’t come.'
        ]
      }
    ],
    quotes: [
      {
        text: '“I lived at West Egg, the—well, the less fashionable of the two, though this is a most superficial tag to express the bizarre and not a little sinister contrast between them.”',
        speaker: 'Nick Carraway',
        context: 'Describing the two peninsulas on Long Island Sound.',
        ref: 'Chapter 1, p. 7'
      },
      {
        text: '“She was appalled by West Egg, this unprecedented ‘place’ that Broadway had begotten upon a Long Island fishing village—appalled by its raw vigor that chafed under the old euphemisms...”',
        speaker: 'Nick Carraway (observing Daisy)',
        context: 'During Tom and Daisy’s visit to Gatsby’s Saturday night party.',
        ref: 'Chapter 6, p. 115'
      }
    ],
    examTraps: [
      'TRAP: Nick lives in East Egg because his family is well-to-do. FALSE — Nick lives in West Egg, right next door to Gatsby, in a small $80/month bungalow.',
      'TRAP: East Egg residents are morally superior to West Egg residents. FALSE — Fitzgerald shows Old Money is even more morally bankrupt because they "smashed up things and creatures and then retreated back into their money."'
    ]
  },
  {
    id: 'ch-4-symbols',
    number: 4,
    title: 'Important Symbols & Meanings',
    studyGuideBullet: 'Important symbols & what they mean (green light, T.J. Eckleburg’s Eyes, Valley of Ashes, etc.)',
    subtitle:
      'Master every symbol and its evolution across the novel for the 7 Symbolism Matching questions and Multiple Choice.',
    keyTakeaways: [
      'The Green Light: Gatsby’s unreachable dream (Daisy), hope, the American Dream, and "the orgastic future that year by year recedes before us."',
      'Doctor T. J. Eckleburg’s Eyes: A faded oculist’s billboard over the Valley of Ashes; represents the commercialization of America, moral decay, and (to George Wilson) the all-seeing eyes of God.',
      'Valley of Ashes: The industrial wasteland between West Egg and NYC; symbolizes the moral and social decay hidden beneath 1920s wealth and the plight of the working class.'
    ],
    sections: [
      {
        title: 'Master Symbolism Reference Table',
        badge: '7 Matching Questions',
        table: {
          headers: ['Symbol', 'Literal Textual Detail', 'Deeper Symbolic Meaning'],
          rows: [
            [
              'The Green Light',
              'Burns all night at the end of Daisy’s East Egg dock (Ch. 1, 5, 9).',
              'Gatsby’s longing for Daisy, his "incorruptible dream," and the American Dream itself. In Ch. 5, once Daisy is in his house, its "colossal significance... vanished forever." In Ch. 9, it symbolizes the receding future.'
            ],
            [
              'Eyes of Doctor T. J. Eckleburg',
              'Blue, gigantic eyes (retinas 1 yard high) behind enormous yellow spectacles on a faded billboard over the Valley of Ashes (Ch. 2, 7, 8).',
              'Spiritual emptiness & commercialism of modern America; a silent, indifferent witness to moral corruption (Tom’s affair, Myrtle’s death). George Wilson tragically mistakes them for the eyes of God ("God sees everything").'
            ],
            [
              'The Valley of Ashes',
              'Desolate industrial dumping ground halfway between West Egg and NYC; "where ashes grow like wheat" and "ash-grey men" toil (Ch. 2).',
              'The moral, spiritual, and environmental wasteland created by the pursuit of wealth; the exploited working class crushed by the rich.'
            ],
            [
              'Gatsby’s Uncut Books',
              'Real leather-bound volumes ("Stoddard Lectures") in Gatsby’s Gothic library whose pages have never been cut apart (Ch. 3).',
              'Gatsby’s wealth and persona are real on the surface ("bona fide printed matter"), yet hollow/unlived beneath—status purchased for show rather than genuine culture.'
            ],
            [
              'Daisy’s Voice ("full of money")',
              'Low, thrilling, singing voice; Gatsby says "Her voice is full of money" (Ch. 7, p. 128).',
              'Daisy is inseparable from wealth and privilege; Gatsby’s love for her is intertwined with his desire for the golden, protected world of money ("the king’s daughter, the golden girl").'
            ],
            [
              'The Mantlepiece Clock',
              'A defunct (broken) clock in Nick’s living room that tilts when Gatsby leans his head against it and nearly smashes (Ch. 5, p. 92–93).',
              'Gatsby’s desperate, doomed attempt to stop or turn back time ("Can’t repeat the past? Why of course you can!").'
            ],
            [
              'Weather (Heat & Rain)',
              'Pouring rain during the Ch. 5 reunion (clearing to sun); broiling, suffocating heat during the Ch. 7 Plaza showdown; autumn chill when Gatsby is shot (Ch. 8) & rain at his funeral (Ch. 9).',
              'Pathetic fallacy mirroring emotional tension: rain = awkwardness/rebirth then grief; oppressive heat = boiling conflict; autumn chill = death of Gatsby’s dream.'
            ],
            [
              'Gatsby’s Yellow/Cream Rolls-Royce',
              'Rich cream color, bright with nickel, green leather interior (Ch. 4); witnesses call it "a big yellow car" (Ch. 7).',
              'Ostentatious New Money status symbol; transforms into the "death car" that kills Myrtle and seals Gatsby’s doom.'
            ]
          ]
        }
      }
    ],
    quotes: [
      {
        text: '“Involuntarily I glanced seaward—and distinguished nothing except a single green light, minute and far away, that might have been the end of a dock.”',
        speaker: 'Nick Carraway',
        context: 'First sight of Gatsby stretching his arms toward Daisy’s dock.',
        ref: 'Chapter 1, p. 24'
      },
      {
        text: '“This is a valley of ashes—a fantastic farm where ashes grow like wheat into ridges and hills and grotesque gardens...”',
        speaker: 'Nick Carraway',
        context: 'Introducing the desolate industrial zone between West Egg and Manhattan.',
        ref: 'Chapter 2, p. 26'
      },
      {
        text: '“Standing behind him Michaelis saw with a shock that he was looking at the eyes of Doctor T. J. Eckleburg... ‘God sees everything,’ repeated Wilson.”',
        speaker: 'Nick Carraway & George Wilson',
        context: 'Dawn after Myrtle’s death, just before Wilson goes to hunt down Gatsby.',
        ref: 'Chapter 8, p. 170'
      }
    ],
    examTraps: [
      'TRAP: Doctor T. J. Eckleburg is a real person who watches the characters. FALSE — He is a long-abandoned oculist’s billboard advertisement ("That’s an advertisement," Michaelis reminds Wilson).',
      'TRAP: The green light stays just as magical to Gatsby after he reunites with Daisy. FALSE — Nick notes in Ch. 5 (p. 100) that "Now it was again a green light on a dock. His count of enchanted objects had diminished by one."'
    ]
  },
  {
    id: 'ch-5-setting',
    number: 5,
    title: 'Setting & Historical Context',
    studyGuideBullet: 'Setting/time period of the novel',
    subtitle:
      'The Jazz Age of Summer 1922: Prohibition, post-WWI disillusionment, and the contrast of East vs. Midwest.',
    keyTakeaways: [
      'Time period: Summer of 1922 (the Roaring Twenties / Jazz Age), just after World War I ("the Great War") and during Prohibition (18th Amendment).',
      'Key locations: West Egg & East Egg (Long Island, 20 miles east of NYC), the Valley of Ashes (Queens), Manhattan (42nd St. cellar speakeasy, Plaza Hotel, 158th St. apartment), and Louisville, Kentucky (flashbacks to 1917).',
      'Regional contrast: The Midwest represents traditional, grounded (if provincial) moral order; the East represents glittering excitement, anonymity, and moral distortion.'
    ],
    sections: [
      {
        title: 'Historical Backdrop: The Roaring Twenties (1922)',
        badge: 'Jazz Age Context',
        bullets: [
          {
            label: 'Prohibition & Bootlegging (1920–1933)',
            detail:
              'Alcohol was illegal, yet Gatsby’s parties overflow with champagne, gin, and cordials. Gatsby and Wolfshiem made their fortune buying up side-street drugstores in NY and Chicago to sell grain alcohol over the counter (Ch. 7).'
          },
          {
            label: 'Post-WWI Restlessness',
            detail:
              'Both Nick and Gatsby fought in WWI (the Argonne, Third Division). Returning home, Nick finds the Midwest "like the ragged edge of the universe" and heads East to learn the bond business (Ch. 1, p. 5).'
          },
          {
            label: '1919 World’s Series Scandal',
            detail:
              'Fitzgerald anchors the novel in real 1920s history through Meyer Wolfshiem, "the man who fixed the World’s Series back in 1919" (alluding to the Black Sox scandal), showing how corruption penetrated even America’s favorite pastime.'
          },
          {
            label: 'Consumerism, Cars & Jazz',
            detail:
              'Automobiles (Gatsby’s Rolls-Royce, Tom’s blue coupé, Nick’s old Dodge) symbolize modern freedom and reckless speed. Jazz ("Vladimir Tostoff’s Jazz History of the World," "Beale Street Blues") captures the era’s feverish energy.'
          }
        ]
      },
      {
        title: 'Key Settings & Their Functions',
        badge: 'Geography',
        table: {
          headers: ['Location', 'Atmosphere & Function in the Plot'],
          rows: [
            ['West Egg & East Egg', 'Long Island Sound; twin peninsulas representing New Money vs. Old Money.'],
            ['The Valley of Ashes', 'Queens; industrial wasteland bounded by a "small foul river"; site of Wilson’s garage and Myrtle’s death.'],
            ['Manhattan (158th St., 42nd St., Plaza Hotel)', 'Myrtle’s cramped, gaudy apartment (Ch. 2); the speakeasy where Nick meets Wolfshiem (Ch. 4); the stifling Plaza Hotel suite where Gatsby and Tom clash (Ch. 7).'],
            ['Queensboro Bridge', 'Nick’s ride into NYC with Gatsby: "the city seen from the Queensboro Bridge is always the city seen for the first time, in its first wild promise" (Ch. 4, p. 74).'],
            ['The Midwest ("my middle west")', 'Nick’s home (St. Paul/Chicago vibe, hardware business, "thrilling, returning trains" at Christmas). Represents moral rootedness Nick returns to in Ch. 9.']
          ]
        }
      }
    ],
    quotes: [
      {
        text: '“The city seen from the Queensboro Bridge is always the city seen for the first time, in its first wild promise of all the mystery and the beauty in the world.”',
        speaker: 'Nick Carraway',
        context: 'Crossing into Manhattan with Gatsby in his cream Rolls-Royce.',
        ref: 'Chapter 4, p. 74'
      },
      {
        text: '“I see now that this has been a story of the West, after all—Tom and Gatsby, Daisy and Jordan and I, were all Westerners, and perhaps we possessed some deficiency in common which made us subtly unadaptable to Eastern life.”',
        speaker: 'Nick Carraway',
        context: 'Reflecting on why all five main characters struggled in New York.',
        ref: 'Chapter 9, p. 188'
      }
    ],
    examTraps: [
      'TRAP: The novel takes place in the 1930s during the Great Depression. FALSE — It takes place in the summer of 1922 (Nick’s timetable is dated "July 5th, 1922" in Ch. 4, p. 66), during the booming Jazz Age.',
      'TRAP: All the main characters are native New Yorkers. FALSE — Nick explicitly notes in Ch. 9 (p. 188) that Tom, Gatsby, Daisy, Jordan, and he were ALL Westerners (Midwest / Louisville / North Dakota).'
    ]
  }
];
