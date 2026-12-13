import { StudyChapter } from '../types';

export const chapters6to10: StudyChapter[] = [
  {
    id: 'ch-6-pov',
    number: 6,
    title: 'Point of View & Narrator',
    studyGuideBullet:
      'Point-of-view the novel is told in / the narrator (Nick’s background, reliability, relationships with other characters, etc.); Is Nick an objective or a subjective narrator?',
    subtitle:
      'First-person peripheral narration: Nick’s background, selective honesty, and the Objective vs. Subjective debate.',
    keyTakeaways: [
      'POV: First-person peripheral (observer) narrator—Nick Carraway tells Gatsby’s story retrospectively (~2 years after 1922), filtering every character and event through his own perspective.',
      'Nick’s background: Prominent Midwestern family for 3 generations (great-uncle sent a substitute to the Civil War and founded a wholesale hardware business); Yale (1915); WWI veteran; works in bonds at the Probity Trust.',
      'Objective vs. Subjective: Nick is a SUBJECTIVE narrator who presents himself as objective/tolerant. While he observes keenly ("within and without"), he is biased in Gatsby’s favor, conceals his own flaws, and passes harsh moral judgments by the end.'
    ],
    sections: [
      {
        title: 'Nick Carraway’s Background & Relationships',
        badge: 'Who Is Nick?',
        bullets: [
          {
            label: 'Family & Roots',
            detail:
              'Midwestern "clan" rumored to descend from the Dukes of Buccleuch, though actually founded by his great-uncle in 1851. Financed by his father for one year to learn the bond business in New York (Ch. 1, p. 5).'
          },
          {
            label: 'Relationship to Daisy & Tom',
            detail:
              'Daisy is Nick’s "second cousin once removed"; Nick knew Tom at Yale (same Senior Society) and visited them in Chicago after the war (Ch. 1, p. 8). This insider connection gives him access to East Egg.'
          },
          {
            label: 'Relationship to Jordan Baker',
            detail:
              'Initially flattered by her golf fame, then feels "tender curiosity" even after realizing she is "incurably dishonest" (Ch. 3, p. 63–64). He breaks it off over the phone/in person in Ch. 9, and Jordan calls him out for being just as careless/dishonest ("I met another bad driver").'
          },
          {
            label: 'Relationship to Gatsby',
            detail:
              'Next-door neighbor in West Egg. Initially suspicious ("something a little sinister"), then deeply sympathetic ("You’re worth the whole damn bunch put together") and fiercely loyal after Gatsby’s death.'
          }
        ]
      },
      {
        title: 'Is Nick Objective or Subjective? (Crucial 11AP Question)',
        badge: 'Reliability Analysis',
        table: {
          headers: ['Evidence of Claimed Objectivity', 'Evidence That Nick Is Subjective / Unreliable'],
          rows: [
            ['Claims his father taught him to "reserve all judgments" (Ch. 1, p. 3).', 'Immediately judges everyone: calls Tom’s body "cruel," Myrtle’s sister "horrible," and Jordan "incurably dishonest," yet excuses Gatsby ("Gatsby turned out all right at the end").'],
            ['Describes himself as "within and without, simultaneously enchanted and repelled" (Ch. 2, p. 39)—an impartial observer.', 'Actively participates: helps arrange the affair between his married cousin Daisy and Gatsby; gets drunk only twice in his life (one is in Ch. 2, distorting his memory).'],
            ['Declares: "I am one of the few honest people that I have ever known" (Ch. 3, p. 65).', 'Leaves a girl out West ("vague understanding" with a "faint mustache of perspiration") without breaking it off cleanly; lies by omission to Tom and Daisy; Jordan accuses him of hypocrisy in Ch. 9.'],
            ['Reconstructs scenes he did not witness (e.g., Gatsby’s 1917 romance, Wilson’s night with Michaelis, Myrtle’s death).', 'Relies on secondhand accounts (Jordan, Michaelis, Gatsby) and romanticizes Gatsby’s "incorruptible dream" while glossing over Gatsby’s criminal ties to Wolfshiem.']
          ]
        }
      }
    ],
    quotes: [
      {
        text: '“I was within and without, simultaneously enchanted and repelled by the inexhaustible variety of life.”',
        speaker: 'Nick Carraway',
        context: 'At Tom and Myrtle’s drunken party in the 158th Street apartment.',
        ref: 'Chapter 2, p. 39'
      },
      {
        text: '“Every one suspects himself of at least one of the cardinal virtues, and this is mine: I am one of the few honest people that I have ever known.”',
        speaker: 'Nick Carraway',
        context: 'End of Chapter 3, right after describing Jordan’s dishonesty and his own unresolved entanglement back home.',
        ref: 'Chapter 3, p. 65'
      },
      {
        text: '“Only Gatsby, the man who gives his name to this book, was exempt from my reaction—Gatsby who represented everything for which I have an unaffected scorn.”',
        speaker: 'Nick Carraway',
        context: 'Admitting his personal bias toward Gatsby in the opening pages.',
        ref: 'Chapter 1, p. 4'
      }
    ],
    examTraps: [
      'TRAP: Nick is a completely objective, third-person omniscient narrator. FALSE — He is a FIRST-PERSON peripheral narrator, and he is clearly SUBJECTIVE (biased toward Gatsby, retrospective, and emotionally involved).',
      'TRAP: Nick was Daisy’s first cousin. FALSE — She is his "second cousin once removed" (Ch. 1, p. 8).'
    ]
  },
  {
    id: 'ch-7-gatsby-background',
    number: 7,
    title: 'Gatsby’s Background & Reinvention',
    studyGuideBullet: 'Gatsby’s background (what is true/what is not/why does he invent a new persona?)',
    subtitle:
      'Separating James Gatz of North Dakota from the mythical "Jay Gatsby" — what is fact, what is fiction, and why.',
    keyTakeaways: [
      'True Origin: Born James Gatz to "shiftless and unsuccessful farm people" in North Dakota; attended St. Olaf College in Minnesota for 2 weeks (hated janitor work); met millionaire Dan Cody at age 17 on Lake Superior.',
      'The Reinvention: "Jay Gatsby... sprang from his Platonic conception of himself" (Ch. 6, p. 105)—an idealized self-made persona designed to escape poverty and be worthy of wealth and Daisy.',
      'The Oxford & War Truth: He DID fight bravely in WWI (Argonne Forest, Major, Montenegro medal) and DID attend Oxford—but only for 5 months in 1919 through a post-Armistice military program, NOT as a "family tradition."'
    ],
    sections: [
      {
        title: 'Fact vs. Fiction: Gatsby’s Biography',
        badge: 'True vs. False',
        table: {
          headers: ['Claim / Rumor', 'True or False?', 'The Actual Reality in the Text'],
          rows: [
            ['"Son of some wealthy people in the middle-west—all dead now" (Ch. 4)', 'FALSE', 'His parents were poor North Dakota farmers; his father, Henry C. Gatz, is still alive in Minnesota and attends his funeral (Ch. 9).'],
            ['"Middle-west... San Francisco" (Ch. 4)', 'FALSE', 'San Francisco is on the West Coast, not the Midwest—a slip-up that makes Nick suspect Gatsby is lying!'],
            ['"Educated at Oxford" as a family tradition (Ch. 4)', 'HALF-TRUE (Misleading)', 'He has an authentic photo from Trinity Quad, Oxford—but he only stayed 5 months in 1919 via a post-Armistice U.S. Army officer program (Ch. 7, p. 137–138).'],
            ['WWI hero in the Argonne Forest & Montenegro medal (Ch. 4)', 'TRUE', 'Nick sees the real medal ("Major Jay Gatsby, For Valour Extraordinary"); he was a captain, promoted to major, commanding divisional machine guns (Ch. 8, p. 160–161).'],
            ['"Lived like a young rajah in all the capitals of Europe" hunting tigers & collecting rubies (Ch. 4)', 'FALSE', 'Fabricated melodrama to sound aristocratic; Nick barely restrains his laughter.'],
            ['Inherited money from Dan Cody (Ch. 6)', 'HALF-TRUE', 'Cody left him $25,000 after 5 years on the yacht Tuolomee, but Cody’s mistress Ella Kaye used a legal device to cheat Gatsby out of it (Ch. 6, p. 108).'],
            ['Rumors: German spy / killed a man / Kaiser Wilhelm’s nephew (Ch. 3 & 4)', 'FALSE', 'Wild party gossip from guests who knew nothing about him.']
          ]
        }
      },
      {
        title: 'Why Does James Gatz Invent "Jay Gatsby"?',
        paragraphs: [
          '1. Rejection of his humble past: "His imagination had never really accepted them as his parents at all" (Ch. 6, p. 105). As a boy, he wrote his Hopalong Cassidy schedule because he believed he was destined for greatness ("a son of God").',
          '2. To win and keep Daisy: In 1917, Gatsby was a "penniless young man without a past" in an army uniform. He deliberately let Daisy believe he came from "much the same stratum as herself—that he was fully able to take care of her" (Ch. 8, p. 159). Every lie about Oxford, inherited wealth, and European palaces is built to erase the class gap between West Egg and East Egg.'
        ]
      }
    ],
    quotes: [
      {
        text: '“The truth was that Jay Gatsby, of West Egg, Long Island, sprang from his Platonic conception of himself. He was a son of God... and he must be about His Father’s Business, the service of a vast, vulgar and meretricious beauty.”',
        speaker: 'Nick Carraway',
        context: 'Revealing Gatsby’s true origin as James Gatz at the start of Chapter 6.',
        ref: 'Chapter 6, p. 105'
      },
      {
        text: '“It was in nineteen-nineteen, I only stayed five months. That’s why I can’t really call myself an Oxford man.”',
        speaker: 'Jay Gatsby',
        context: 'Admitting the truth about Oxford under Tom’s interrogation at the Plaza Hotel.',
        ref: 'Chapter 7, p. 137–138'
      }
    ],
    examTraps: [
      'TRAP: Gatsby lied completely about ever stepping foot at Oxford. FALSE — He DID go to Oxford for 5 months in 1919 after the Armistice as part of an officers’ program.',
      'TRAP: Gatsby actually received the $25,000 inheritance from Dan Cody. FALSE — Ella Kaye cheated him out of it; he only received "his singularly appropriate education" (Ch. 6, p. 108).'
    ]
  },
  {
    id: 'ch-8-gatsby-money',
    number: 8,
    title: 'How Gatsby Made His Money',
    studyGuideBullet: 'Understand how Gatsby made his money',
    subtitle:
      'Bootlegging, crooked bond schemes, and Meyer Wolfshiem’s underworld network—earned in just three years.',
    keyTakeaways: [
      'Timeframe: Gatsby tells Nick in Ch. 5 (p. 96) "It took me just three years to earn the money that bought [the mansion]"—contradicting his claim of inherited wealth.',
      'Bootlegging ("Drug Stores"): Gatsby and Meyer Wolfshiem bought up side-street drugstores in New York and Chicago and sold grain alcohol over the counter during Prohibition (Ch. 7, p. 143).',
      'Fraudulent/Stolen Bonds: Gatsby runs a "confidential" bond sideline (offering Nick a cut in Ch. 5) and is connected to Slagle & Young Parke, who gets arrested in Chicago handing stolen/fake bonds over the counter (Ch. 9, p. 177).'
    ],
    sections: [
      {
        title: 'The Mechanics of Gatsby’s Fortune',
        badge: 'Organized Crime',
        bullets: [
          {
            label: '1. Desperation After WWI (Winebrenner’s Poolroom)',
            detail:
              'When Gatsby returned from the war, he was so broke he had to wear his army uniform because he couldn’t afford civilian clothes. Meyer Wolfshiem fed him $4 worth of food at Winebrenner’s poolroom on 43rd Street and "raised him up out of nothing" (Ch. 9, p. 182).'
          },
          {
            label: '2. Bootlegging via "Drug Stores"',
            detail:
              'Daisy tells Tom in Ch. 6 that Gatsby "owned some drug stores, a lot of drug stores." In Ch. 7 (p. 143), Tom exposes what they really were: fronts in New York and Chicago selling illegal grain alcohol over the counter.'
          },
          {
            label: '3. Walter Chase & Betting/Bond Schemes',
            detail:
              'Tom reveals that his friend Walter Chase joined Gatsby’s operation and went to jail for a month in New Jersey while Gatsby "left him in the lurch," and Wolfshiem scared Chase into silence about betting laws (Ch. 7, p. 143).'
          },
          {
            label: '4. The Chicago Bond Bust (Ch. 9)',
            detail:
              'After Gatsby’s death, a man named Slagle calls from Chicago to warn Gatsby that "Young Parke’s in trouble"—police arrested Parke five minutes after receiving a circular from New York with the bond serial numbers (Ch. 9, p. 177). This proves Gatsby was actively trafficking stolen or counterfeit bonds.'
          },
          {
            label: '5. Political/Police Protection',
            detail:
              'Gatsby avoids a speeding ticket in Ch. 4 by flashing a white Christmas card from the police commissioner, for whom he "did a favor once" (p. 74).'
          }
        ]
      }
    ],
    quotes: [
      {
        text: '“He and this Wolfshiem bought up a lot of side-street drug stores here and in Chicago and sold grain alcohol over the counter.”',
        speaker: 'Tom Buchanan',
        context: 'Exposing Gatsby’s bootlegging operation at the Plaza Hotel.',
        ref: 'Chapter 7, p. 143'
      },
      {
        text: '“Start him! I made him. I raised him up out of nothing, right out of the gutter.”',
        speaker: 'Meyer Wolfshiem',
        context: 'Explaining how he recruited Gatsby after WWI.',
        ref: 'Chapter 9, p. 182'
      }
    ],
    examTraps: [
      'TRAP: Gatsby’s only illegal business was bootlegging. FALSE — He was also involved in fraudulent/stolen securities (bonds), as shown by Slagle’s phone call about Young Parke in Ch. 9 and Gatsby’s "confidential" offer to Nick in Ch. 5.',
      'TRAP: Gatsby inherited his mansion money from his parents. FALSE — He slips up in Ch. 5 (p. 96) and admits it took him "just three years to earn the money."'
    ]
  },
  {
    id: 'ch-9-owl-eyes',
    number: 9,
    title: 'The Owl Eyes Scene',
    studyGuideBullet: 'Owl Eyes scene – what is he so impressed with?',
    subtitle:
      'Chapter 3’s Gothic library: why real, uncut books make Gatsby "a regular Belasco," and why Owl Eyes returns in Chapter 9.',
    keyTakeaways: [
      'What he is impressed with: The books in Gatsby’s Gothic library are REAL—"bona fide piece[s] of printed matter" with real pages, NOT hollow cardboard props as he expected!',
      'The crucial catch: Gatsby "knew when to stop too—didn’t cut the pages" (Ch. 3, p. 50). The books have never been opened or read.',
      'Symbolic meaning: Gatsby’s entire persona and mansion are like a theatrical stage set ("a regular Belasco"—referring to Broadway producer David Belasco): authentic on the surface, yet unread and unlived underneath.',
      'Bookend in Ch. 9: Owl Eyes is the ONLY party guest who shows up to Gatsby’s funeral in the rain ("The poor son-of-a-bitch").'
    ],
    sections: [
      {
        title: 'Inside the Library (Chapter 3, pp. 49–51)',
        badge: 'Key Scene Breakdown',
        bullets: [
          {
            label: 'Who is there?',
            detail:
              'Nick and Jordan wander into the "high Gothic library, panelled with carved English oak" while searching for Gatsby. A stout, middle-aged man with "enormous owl-eyed spectacles" is sitting drunk on a table (trying to sober up).'
          },
          {
            label: 'What shocks Owl Eyes?',
            detail:
              'He pulls down Volume One of the Stoddard Lectures to prove to Nick and Jordan: "They’re real... Absolutely real—have pages and everything. I thought they’d be a nice durable cardboard."'
          },
          {
            label: 'Why "didn’t cut the pages"?',
            detail:
              'In the 1920s, new hardcover books came with folded signatures whose top/side edges had to be slit open with a paper knife before reading. Uncut pages prove Gatsby bought the library purely for aristocratic display, never reading a word.'
          },
          {
            label: 'The "Belasco" Reference',
            detail:
              'Owl Eyes calls Gatsby "a regular Belasco" (David Belasco was a famous Broadway producer known for hyper-realistic stage sets). He marvels that if you removed one brick (book), "the whole library was liable to collapse."'
          }
        ]
      }
    ],
    quotes: [
      {
        text: '“See! It’s a bona fide piece of printed matter. It fooled me. This fella’s a regular Belasco. It’s a triumph. What thoroughness! What realism! Knew when to stop too—didn’t cut the pages.”',
        speaker: 'Owl Eyes',
        context: 'Showing Nick and Jordan Volume One of the Stoddard Lectures in Gatsby’s library.',
        ref: 'Chapter 3, p. 50'
      },
      {
        text: '“‘Why, my God! they used to go there by the hundreds.’ He took off his glasses and wiped them again outside and in. ‘The poor son-of-a-bitch,’ he said.”',
        speaker: 'Owl Eyes',
        context: 'At Gatsby’s rainy funeral, the sole party guest to attend.',
        ref: 'Chapter 9, p. 187'
      }
    ],
    examTraps: [
      'TRAP: Owl Eyes is impressed because Gatsby has read every book in his library. FALSE — He is impressed because the books are REAL printed matter (not cardboard), and notes that the pages are UNCUT (unread).',
      'TRAP: Owl Eyes is never seen again after Chapter 3. FALSE — He crashes a car at the end of Ch. 3, Nick hears his "ghostly laughter" in Ch. 5, and he attends Gatsby’s funeral in Ch. 9.'
    ]
  },
  {
    id: 'ch-10-tom-myrtle',
    number: 10,
    title: 'Tom & Myrtle’s Affair',
    studyGuideBullet: 'Tom and Myrtle’s affair / how he treats her',
    subtitle:
      'Power, class condescension, materialism, and physical violence—from the Valley of Ashes to 158th Street.',
    keyTakeaways: [
      'How they met: On a train to NYC (facing seats); Tom wore a dress suit and patent leather shoes; Myrtle felt "You can’t live forever" (Ch. 2, p. 40).',
      'How Tom treats her: He uses her for ego and dominance, hides her on trains ("sat discreetly in another car"), buys her cheap luxuries (an apartment on 158th St., a $10 Airedale puppy, dresses), and physically abuses her—breaking her nose with his open hand when she dares to say Daisy’s name (Ch. 2, p. 41).',
      'Why Myrtle stays: She despises George Wilson (who borrowed a suit to marry her) and craves Tom’s wealth, status, and "breeding," believing the lie that Tom will marry her once he divorces Daisy.'
    ],
    sections: [
      {
        title: 'Key Details of the Affair',
        badge: 'Chapter 2 & Chapter 7',
        bullets: [
          {
            label: 'Public Disrespect & Secret Apartment',
            detail:
              'Tom flaunts her in NYC restaurants (leaving her at a table while chatting with acquaintances), yet makes her sit in a separate train car so East Eggers won’t see them together. He keeps a small, over-stuffed apartment at 158th Street (top floor, tapestry furniture).'
          },
          {
            label: 'The $10 Puppy & Class Pretension',
            detail:
              'Myrtle wants a "police dog" from a street vendor; Tom corrects her ("It’s a bitch") and tosses $10 ("Go and buy ten more dogs with it"). In the apartment, Myrtle changes into a cream chiffon dress and adopts an artificial hauteur, complaining about the "lower orders."'
          },
          {
            label: 'The Broken Nose (Ch. 2 Climax)',
            detail:
              'When Tom and Myrtle argue over whether she has any right to mention Daisy’s name, Myrtle shouts "Daisy! Daisy! Daisy! I’ll say it whenever I want to!" Tom breaks her nose with "a short deft movement... with his open hand" (p. 41).'
          },
          {
            label: 'Double Standard & Hypocrisy',
            detail:
              'Tom has no intention of leaving Daisy (and lets Catherine believe Daisy is a Catholic who "doesn’t believe in divorce"). Yet when Tom discovers Daisy’s affair with Gatsby in Ch. 7, he becomes a moralizing "prig" defending "family institutions."'
          },
          {
            label: 'Myrtle’s Death & Tom’s Grief',
            detail:
              'Locked upstairs by George Wilson (who found a braided-silver dog leash), Myrtle breaks out when she hears Gatsby’s yellow car—mistaking it for Tom’s—and is killed instantly by Daisy. Tom weeps driving away ("The God Damn coward!") and later cries over the box of dog biscuits in the flat (Ch. 9, p. 191).'
          }
        ]
      }
    ],
    quotes: [
      {
        text: '“‘Daisy! Daisy! Daisy!’ shouted Mrs. Wilson. ‘I’ll say it whenever I want to! Daisy! Dai——’ Making a short deft movement Tom Buchanan broke her nose with his open hand.”',
        speaker: 'Myrtle Wilson & Nick Carraway',
        context: 'The violent climax of the 158th Street apartment party.',
        ref: 'Chapter 2, p. 41'
      },
      {
        text: '“All I kept thinking about, over and over, was ‘You can’t live forever, you can’t live forever.’”',
        speaker: 'Myrtle Wilson',
        context: 'Recalling the night she first met Tom on the train.',
        ref: 'Chapter 2, p. 40'
      }
    ],
    examTraps: [
      'TRAP: Tom plans to divorce Daisy and marry Myrtle. FALSE — Tom never intends to leave Daisy; he uses Myrtle for pleasure and control, and Daisy’s supposed Catholicism is an elaborate lie.'
    ]
  }
];
