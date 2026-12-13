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
      'Chapter-by-chapter chronological mastery, plus a full-novel timeline, so you ace all 12 Plot Sequencing questions on the exam.',
    keyTakeaways: [
      'The novel spans the summer of 1922 (June to September), framed by Nick’s return to the Midwest two years later (1924).',
      'Flashbacks are NOT in chronological order of the narrative: we learn about Gatsby & Daisy in 1917 (Ch. 4 & 8) and James Gatz’s youth with Dan Cody (Ch. 6 & 8) AFTER meeting Gatsby in Ch. 3.',
      'Ch. 7 is the structural climax: Gatsby fires his servants -> broiling hot lunch at Buchanans’ -> Plaza Hotel confrontation -> Myrtle killed by Daisy in Gatsby’s yellow car -> Gatsby’s futile vigil outside Daisy’s house.'
    ],
    sections: [
      {
        title: 'True Chronological Backstory (Before Summer 1922)',
        badge: 'Pre-Novel Timeline',
        bullets: [
          {
            label: '1906 (Sept 12)',
            detail: 'Young James Gatz writes his "SCHEDULE" and "GENERAL RESOLVES" in the back of Hopalong Cassidy (Ch. 9).'
          },
          {
            label: 'c. 1907 (Age 17)',
            detail: 'Gatz drops out of St. Olaf College after 2 weeks; rows out to Dan Cody’s yacht Tuolomee on Lake Superior and reinvents himself as "Jay Gatsby"; sails with Cody for 5 years until Cody dies in Boston and Ella Kaye takes the fortune (Ch. 6).'
          },
          {
            label: '1915',
            detail: 'Nick Carraway graduates from Yale (New Haven), 25 years after his father (Ch. 1).'
          },
          {
            label: 'October 1917',
            detail: 'Lieutenant Jay Gatsby (Camp Taylor) meets 18-year-old Daisy Fay in Louisville; they fall deeply in love before he ships out to WWI (Ch. 4 & 8).'
          },
          {
            label: '1918–1919',
            detail: 'Gatsby fights in the Argonne Forest, earns a promotion to Major and a medal from Montenegro; spends 5 months at Oxford in an Armistice officer program (Ch. 4, 7, 8). Daisy marries Tom Buchanan in June 1919 after a drunken breakdown over Gatsby’s letter (Ch. 4).'
          },
          {
            label: 'Post-1919',
            detail: 'Penniless Gatsby returns to Louisville for a week, then meets Meyer Wolfshiem at Winebrenner’s poolroom in NYC and builds his bootlegging/bond fortune in 3 years (Ch. 5, 8, 9).'
          }
        ]
      },
      {
        title: 'Chapter-by-Chapter Narrative Sequence (Summer 1922)',
        badge: 'Chapters 1–9 Order',
        table: {
          headers: ['Chapter', 'Key Events in Exact Order'],
          rows: [
            ['Chapter 1', 'Nick moves to West Egg -> Dinner at Tom & Daisy’s in East Egg with Jordan Baker -> Tom gets a phone call from his mistress -> Daisy’s "beautiful little fool" speech -> Nick returns home and sees Gatsby stretching his arms toward the green light.'],
            ['Chapter 2', 'Valley of Ashes & Eckleburg’s eyes introduced -> Tom forces Nick off the train to meet George & Myrtle Wilson -> They go to the 158th St. apartment with Catherine & the McKees -> Myrtle buys a puppy -> Tom breaks Myrtle’s nose for shouting "Daisy!"'],
            ['Chapter 3', 'Nick receives a formal invitation to Gatsby’s Saturday party -> Meets Jordan there -> They find Owl Eyes in the library ("real" uncut books) -> Nick meets Gatsby without realizing who he is -> Gatsby speaks privately with Jordan -> Car crash outside; Nick begins dating Jordan.'],
            ['Chapter 4', 'Gatsby drives Nick to NYC in his cream Rolls-Royce, tells his fabricated "middle-west / San Francisco / Oxford" story, shows Montenegro medal & Oxford photo, waves white card to avoid speeding ticket -> Lunch with Meyer Wolfshiem -> Nick runs into Tom -> Jordan tells Nick about 1917 Louisville & asks him to host tea for Daisy.'],
            ['Chapter 5', 'Gatsby offers Nick a "confidential" side-business (Nick refuses) -> Gatsby has Nick’s grass cut & sends a greenhouse of flowers -> Awkward reunion in the rain (broken/tilted clock) -> Gatsby tours his mansion with Daisy & throws silk/linen shirts -> Klipspringer plays piano.'],
            ['Chapter 6', 'Reporter visits Gatsby -> Narrator reveals James Gatz’s true origin with Dan Cody -> Tom, Mr. Sloane & a lady stop by on horseback -> Tom & Daisy attend Gatsby’s party (Daisy dislikes West Egg) -> Gatsby tells Nick "Can’t repeat the past? Why of course you can!"'],
            ['Chapter 7', 'Gatsby fires his servants (replaces with Wolfshiem’s people) -> Sweltering lunch at Buchanans’ (Pammy appears; Daisy says Gatsby looks "cool") -> Stop at Wilson’s garage for gas (Myrtle watches, mistakes Jordan for Tom’s wife) -> Plaza Hotel confrontation (Tom exposes Gatsby’s "drug stores"; Daisy falters) -> Daisy drives Gatsby’s yellow car and hits/kills Myrtle -> Nick peeks in pantry window at Tom & Daisy conspiring; Gatsby keeps futile vigil outside.'],
            ['Chapter 8', 'Nick advises Gatsby to flee; Gatsby tells Nick the full truth about 1917 Daisy -> Nick leaves for work ("You’re worth the whole damn bunch put together") -> Flashback to George Wilson telling Michaelis "God sees everything" -> Wilson walks to West Egg, shoots Gatsby in the pool, and kills himself.'],
            ['Chapter 9', 'Nick arranges the funeral alone (Tom & Daisy fled; Wolfshiem refuses; Klipspringer asks for tennis shoes) -> Henry C. Gatz arrives with Hopalong Cassidy schedule -> Only Nick, Mr. Gatz, Owl Eyes, minister & servants attend funeral -> Nick breaks up with Jordan & confronts Tom on Fifth Avenue -> Final night meditation on the beach ("boats against the current").']
          ]
        }
      }
    ],
    quotes: [
      {
        text: '“So we drove on toward death through the cooling twilight.”',
        speaker: 'Nick Carraway',
        context: 'As Nick, Tom, and Jordan drive back from the Plaza Hotel toward the Valley of Ashes.',
        ref: 'Chapter 7, p. 145'
      }
    ],
    examTraps: [
      'TRAP: Does Nick meet Gatsby BEFORE or AFTER going to Myrtle’s apartment? AFTER — Myrtle’s apartment is Ch. 2; Gatsby’s first party where Nick meets him is Ch. 3.',
      'TRAP: Does Gatsby’s reunion with Daisy at Nick’s house happen BEFORE or AFTER Tom stops by Gatsby’s house on horseback? BEFORE — Tea is Ch. 5; Tom on horseback is Ch. 6.',
      'TRAP: When does Nick turn 30? On the exact day of the Plaza Hotel confrontation and Myrtle’s death in Ch. 7 (p. 145).'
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
