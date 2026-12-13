import { PlotSequenceQuestion, MultipleChoiceQuestion } from '../types';

/** 12 Plot Sequencing Questions */
export const plotSequenceQuestions: PlotSequenceQuestion[] = [
  {
    id: 'seq-1',
    chapterId: 'ch-2-plot',
    type: 'plot_sequence',
    prompt: 'Arrange these early-novel events (Chapters 1–3) in true narrative order (first to last):',
    eventsInOrder: [
      'Nick attends dinner at Tom and Daisy’s East Egg mansion where Tom receives a phone call from his mistress.',
      'Nick sees Gatsby for the first time at night, trembling and stretching his arms toward a distant green light.',
      'Tom takes Nick to the Valley of Ashes and 158th Street, where he breaks Myrtle’s nose.',
      'Nick attends Gatsby’s Saturday night party, meets Owl Eyes in the library, and finally meets Gatsby.'
    ],
    explanation: 'Dinner at the Buchanans’ and seeing Gatsby by the green light happen in Ch. 1; the trip to Myrtle’s apartment is Ch. 2; Gatsby’s first party with Owl Eyes is Ch. 3.',
    textRef: 'Chapters 1–3'
  },
  {
    id: 'seq-2',
    chapterId: 'ch-7-gatsby-background',
    type: 'plot_sequence',
    prompt: 'Arrange Gatsby’s TRUE chronological backstory (before Summer 1922) from earliest to latest:',
    eventsInOrder: [
      'Young James Gatz writes his self-improvement "Schedule" and "General Resolves" in a copy of Hopalong Cassidy (1906).',
      'At 17, James Gatz drops out of St. Olaf College and rows out to Dan Cody’s yacht Tuolomee on Lake Superior.',
      'Lieutenant Jay Gatsby falls in love with 18-year-old Daisy Fay in Louisville before shipping out to WWI (1917).',
      'Gatsby fights in the Argonne Forest, spends five months at Oxford, and meets Meyer Wolfshiem at Winebrenner’s poolroom.'
    ],
    explanation: '1906 Schedule (Ch. 9) -> Age 17 with Dan Cody (Ch. 6) -> Oct 1917 Louisville (Ch. 4/8) -> 1918–1919 Argonne, Oxford, and Wolfshiem (Ch. 4/7/9).',
    textRef: 'Chapters 4, 6, 8, 9'
  },
  {
    id: 'seq-3',
    chapterId: 'ch-2-plot',
    type: 'plot_sequence',
    prompt: 'Arrange these mid-novel events (Chapters 4–6) in true narrative order:',
    eventsInOrder: [
      'Gatsby drives Nick to NYC, flashes a white card to a policeman, and introduces Nick to Meyer Wolfshiem.',
      'Jordan Baker tells Nick about Gatsby and Daisy’s 1917 romance and asks Nick to invite Daisy to tea.',
      'Gatsby has Nick’s grass cut, reunites awkwardly with Daisy in the rain, and throws his colorful shirts.',
      'Tom, Mr. Sloane, and a woman on horseback stop by Gatsby’s mansion, then ride off without him.'
    ],
    explanation: 'Drive & lunch with Wolfshiem (Ch. 4) -> Jordan’s Plaza tea story (Ch. 4) -> Tea reunion & shirts (Ch. 5) -> Tom on horseback (Ch. 6).',
    textRef: 'Chapters 4–6'
  },
  {
    id: 'seq-4',
    chapterId: 'ch-2-plot',
    type: 'plot_sequence',
    prompt: 'Arrange the events of the climactic Chapter 7 in exact chronological order:',
    eventsInOrder: [
      'Gatsby fires all his servants and replaces them with Wolfshiem’s people so they won’t gossip about Daisy.',
      'At the Buchanans’ sweltering lunch, Daisy tells Gatsby "You always look so cool," alerting Tom to their affair.',
      'Tom drives Gatsby’s yellow car to Wilson’s garage for gas, where Myrtle sees Jordan and mistakes her for Tom’s wife.',
      'At the Plaza Hotel, Tom exposes Gatsby’s "drug stores" and Daisy admits she loved Tom once.',
      'Daisy drives Gatsby’s yellow car back toward East Egg, fatally hitting Myrtle Wilson outside the garage.'
    ],
    explanation: 'Firing servants -> Lunch at Buchanans’ -> Gas stop at Wilson’s -> Plaza Hotel confrontation -> Fatal hit-and-run.',
    textRef: 'Chapter 7'
  },
  {
    id: 'seq-5',
    chapterId: 'ch-2-plot',
    type: 'plot_sequence',
    prompt: 'Arrange these events surrounding Gatsby’s death (Chapters 7–8) in order:',
    eventsInOrder: [
      'Nick peeks through the pantry window and sees Tom and Daisy conspiring over cold fried chicken.',
      'Gatsby tells Nick the full truth about 1917 Louisville; Nick tells him "You’re worth the whole damn bunch put together."',
      'George Wilson tells Michaelis "God sees everything" while staring at Doctor T. J. Eckleburg’s eyes.',
      'George Wilson walks to West Egg, shoots Gatsby on his pool mattress, and kills himself.'
    ],
    explanation: 'Pantry window scene ends Ch. 7; Gatsby’s confession & Nick’s compliment open Ch. 8; Wilson’s vigil with Michaelis precedes his walk to West Egg to shoot Gatsby.',
    textRef: 'Chapters 7–8'
  },
  {
    id: 'seq-6',
    chapterId: 'ch-13-ending-irony',
    type: 'plot_sequence',
    prompt: 'Arrange these final events of Chapter 9 in exact narrative order:',
    eventsInOrder: [
      'Slagle calls from Chicago to warn Gatsby that "Young Parke" was arrested handing stolen/fake bonds over the counter.',
      'Henry C. Gatz arrives from Minnesota and shows Nick Gatsby’s 1906 Hopalong Cassidy schedule.',
      'Only Nick, Mr. Gatz, Owl Eyes, the minister, and a few servants attend Gatsby’s rainy funeral.',
      'Nick breaks off with Jordan Baker, confronts Tom on Fifth Avenue, and meditates on the green light on his last night.'
    ],
    explanation: 'Slagle’s call -> Mr. Gatz’s arrival -> Rainy funeral with Owl Eyes -> Nick’s farewells to Jordan, Tom, and West Egg.',
    textRef: 'Chapter 9'
  },
  {
    id: 'seq-7',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'plot_sequence',
    prompt: 'Arrange these events from Gatsby and Daisy’s early romance in true chronological order:',
    eventsInOrder: [
      'In October 1917, Lieutenant Jay Gatsby meets eighteen-year-old Daisy Fay at her home in Louisville and falls in love with her.',
      'Gatsby lets Daisy believe that he comes from a family nearly as wealthy as her own.',
      'Gatsby ships out to France, and Daisy, feeling the pressure of the world outside, begins seeing Tom Buchanan.',
      'In June 1919, on the night before her wedding, Daisy gets drunk and tries to give back Tom’s pearls because of Gatsby’s letter.',
      'Tom and Daisy marry, and on their honeymoon in Santa Barbara Tom is in a car crash with a hotel chambermaid.'
    ],
    explanation: 'Louisville 1917 (Ch. 8, p. 159) -> the false sense of security Gatsby gave her (Ch. 8) -> Daisy meets Tom in 1918 (Ch. 8) -> the pearl-and-letter breakdown in June 1919 (Ch. 4, p. 82–83) -> the Santa Barbara honeymoon scandal (Ch. 4, p. 83).',
    textRef: 'Chapters 4, 8'
  },
  {
    id: 'seq-8',
    chapterId: 'ch-7-gatsby-background',
    type: 'plot_sequence',
    prompt: 'Arrange these events in Gatsby’s rise from James Gatz to Jay Gatsby:',
    eventsInOrder: [
      'At seventeen, James Gatz rows out to Dan Cody’s yacht Tuolomee on Lake Superior to warn him that the wind may shift.',
      'Cody hires him as steward, mate and skipper and gives him the name Jay Gatsby.',
      'Gatsby sails with Cody for five years, and Cody’s drunken rages teach him to leave liquor alone.',
      'When Cody dies, Gatsby loses the twenty-five thousand dollars left to him to Ella Kaye’s legal trickery.',
      'Gatsby serves in the Argonne Forest, spends five months at Oxford, and later meets Meyer Wolfshiem at Winebrenner’s poolroom.'
    ],
    explanation: 'The rowboat on Lake Superior when Gatz is 17 (Ch. 6, p. 106) -> hired by Cody (Ch. 6) -> five years on the Tuolomee (Ch. 6, p. 107–108) -> Cody’s death and the lost legacy (Ch. 6, p. 108) -> the war, Oxford and Wolfshiem (Ch. 4, p. 78–79; Ch. 7, p. 137–138).',
    textRef: 'Chapters 4, 6, 7'
  },
  {
    id: 'seq-9',
    chapterId: 'ch-2-plot',
    type: 'plot_sequence',
    prompt: 'Arrange these events of Nick’s first three chapters in true narrative order:',
    eventsInOrder: [
      'Nick has dinner at Tom and Daisy’s East Egg house and hears Tom take a telephone call from a woman in New York.',
      'Nick comes home to see Gatsby standing on his lawn, stretching his arms toward the green light across the bay.',
      'Tom takes Nick through the Valley of Ashes and on to Myrtle’s flat on 158th Street, where he breaks her nose.',
      'Gatsby’s chauffeur in a robin’s-egg blue uniform brings Nick a formal invitation to the next Saturday party.',
      'At the party Nick sits in the library with Owl Eyes, then talks with a stranger about the war and learns that his host is Gatsby.'
    ],
    explanation: 'Buchanan dinner and the telephone call (Ch. 1, p. 13–16) -> Gatsby alone with the green light (Ch. 1, p. 25) -> the trip to Myrtle’s flat (Ch. 2, p. 29–41) -> the chauffeur’s written invitation (Ch. 3, p. 45) -> Owl Eyes and the meeting with Gatsby (Ch. 3, p. 50–53).',
    textRef: 'Chapters 1–3'
  },
  {
    id: 'seq-10',
    chapterId: 'ch-13-ending-irony',
    type: 'plot_sequence',
    prompt: 'Arrange these events of the day after Myrtle’s death in true narrative order:',
    eventsInOrder: [
      'In the small hours, Michaelis sits up with George Wilson in the garage, where Wilson insists that God sees everything.',
      'At dawn Gatsby comes to Nick’s bungalow and confesses that Daisy was driving the yellow car and that he will take the blame.',
      'Nick leaves for work and shouts from the lawn, “They’re a rotten crowd. You’re worth the whole damn bunch put together.”',
      'Gatsby asks the gardener to wait a day before draining the pool, then floats on an air mattress in the water.',
      'Wilson crosses the lawn, shoots Gatsby in the pool and then shoots himself.'
    ],
    explanation: 'Wilson’s night vigil with Michaelis and “God sees everything” (Ch. 8, p. 168–171) -> Gatsby’s confession at dawn (Ch. 8, p. 159–164) -> Nick’s one compliment (Ch. 8, p. 164) -> the pool and the gardener (Ch. 8, p. 164–165) -> the murder and the suicide on the lawn (Ch. 8, p. 171–172).',
    textRef: 'Chapter 8'
  },
  {
    id: 'seq-11',
    chapterId: 'ch-13-ending-irony',
    type: 'plot_sequence',
    prompt: 'Arrange these events of the funeral week in Chapter 9 in true narrative order:',
    eventsInOrder: [
      'Meyer Wolfshiem answers Nick’s letter with a refusal to come out to West Egg.',
      'Slagle telephones from Chicago to report that “Young Parke” was arrested handing bonds over a counter.',
      'A telegram from Minnesota brings Henry C. Gatz, who shows Nick his son’s 1906 Hopalong Cassidy schedule.',
      'Klipspringer telephones that night, but only to ask for a pair of tennis shoes he left behind.',
      'On the morning of the funeral Nick goes to New York, where Wolfshiem refuses to come to the burial.',
      'At the grave, only Mr. Gatz, the minister, Nick, Owl Eyes and a few servants stand in the rain.'
    ],
    explanation: 'Wolfshiem’s letter (Ch. 9, p. 176–177) -> Slagle’s call about Young Parke (Ch. 9, p. 177) -> Mr. Gatz’s arrival on the third day and the schedule (Ch. 9, p. 177–181) -> Klipspringer’s tennis shoes that night (Ch. 9, p. 180–181) -> Wolfshiem’s refusal in his office on the morning of the funeral (Ch. 9, p. 181–183) -> the burial in the rain (Ch. 9, p. 185–187).',
    textRef: 'Chapter 9'
  },
  {
    id: 'seq-12',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'plot_sequence',
    prompt: 'Arrange these events of the Chapter 5 tea reunion in true narrative order:',
    eventsInOrder: [
      'Gatsby has Nick’s overgrown lawn cut and fills Nick’s living room with a greenhouse of flowers.',
      'Gatsby arrives at Nick’s bungalow pale and sleepless in a white flannel suit and nearly knocks the defunct clock off the mantel.',
      'Gatsby and Daisy meet awkwardly, then relax as the rain stops and Nick leaves them alone.',
      'During the tour of the mansion, Daisy cries into the pile of shirts and says she has never seen such beautiful shirts.',
      'Looking across the bay at her dock, Gatsby tells Daisy that her green light has burned there all night, and the light loses its “colossal significance.”'
    ],
    explanation: 'The lawn and the flowers (Ch. 5, p. 88–90) -> the white suit and the clock (Ch. 5, p. 90–93) -> the awkward meeting and the cleared rain (Ch. 5, p. 95–96) -> the shirts (Ch. 5, p. 99) -> the green light across the bay (Ch. 5, p. 100).',
    textRef: 'Chapter 5'
  }
];

/** 7 Symbolism Matching Questions — exact exam proportion */
export const symbolismMatchQuestions: MultipleChoiceQuestion[] = [
  {
    id: 'sym-1',
    chapterId: 'ch-4-symbols',
    type: 'symbolism_match',
    prompt: 'What does the GREEN LIGHT at the end of Daisy’s dock primarily symbolize?',
    options: [
      'Tom Buchanan’s brute strength and the entitlement of old money',
      'Gatsby’s unreachable dream of Daisy and the receding American Dream',
      'The industrial decay and the moral exhaustion of the working class',
      'Meyer Wolfshiem’s bootlegging network and his many criminal friendships'
    ],
    correctIndex: 1,
    explanation: 'The green light represents Gatsby’s longing for Daisy and, by extension, the "orgastic future that year by year recedes before us" (Ch. 1, 5, 9).',
    textRef: 'Ch. 1, 5, 9'
  },
  {
    id: 'sym-2',
    chapterId: 'ch-4-symbols',
    type: 'symbolism_match',
    prompt: 'What do the EYES OF DOCTOR T. J. ECKLEBURG symbolize?',
    options: [
      'Commercialism, spiritual emptiness, and a silent, judging witness',
      'Gatsby’s genuine scholarship and his very real intellectual curiosity',
      'Daisy’s untarnished innocence and her sheltered Southern girlhood',
      'Nick Carraway’s strict honesty and his Midwestern moral code'
    ],
    correctIndex: 0,
    explanation: 'The faded oculist’s billboard looms over the Valley of Ashes as a symbol of lost spiritual values; George Wilson mistakes them for God’s all-seeing eyes (Ch. 2, 8).',
    textRef: 'Ch. 2, p. 26; Ch. 8, p. 170'
  },
  {
    id: 'sym-3',
    chapterId: 'ch-4-symbols',
    type: 'symbolism_match',
    prompt: 'What does the VALLEY OF ASHES symbolize?',
    options: [
      'The romantic innocence of Gatsby’s 1917 courtship in Louisville',
      'The moral and social decay hidden under Jazz Age wealth',
      'The aristocratic elegance of East Egg’s established families',
      'The glamour and excitement of Manhattan’s fashionable nightlife'
    ],
    correctIndex: 1,
    explanation: 'The desolate dumping ground where "ash-grey men" toil represents the human and moral cost of reckless Jazz Age materialism (Ch. 2).',
    textRef: 'Ch. 2, p. 26'
  },
  {
    id: 'sym-4',
    chapterId: 'ch-9-owl-eyes',
    type: 'symbolism_match',
    prompt: 'What do the UNCUT PAGES of the real books in Gatsby’s library symbolize?',
    options: [
      'Wealth that is real on the surface but unlived and hollow beneath',
      'That Gatsby was a serious scholar who memorized his Oxford volumes',
      'That Gatsby leased his mansion from an impoverished nobleman',
      'That Owl Eyes was secretly working for Meyer Wolfshiem'
    ],
    correctIndex: 0,
    explanation: 'Owl Eyes notes the books are "bona fide printed matter" (not cardboard), yet Gatsby "didn’t cut the pages"—symbolizing theatrical illusion over genuine culture (Ch. 3, p. 50).',
    textRef: 'Ch. 3, p. 50'
  },
  {
    id: 'sym-5',
    chapterId: 'ch-15-colors',
    type: 'symbolism_match',
    prompt: 'What does the color WHITE (Daisy & Jordan’s dresses, East Egg’s "white palaces," Daisy’s white roadster) ironically symbolize?',
    options: [
      'Genuine moral purity and a selfless devotion to other people',
      'Apparent innocence masking carelessness, coldness and emptiness',
      'Poverty and the industrial despair of the ash-grey working class',
      'Gatsby’s criminal bootlegging empire and his gaudy new money'
    ],
    correctIndex: 1,
    explanation: 'Fitzgerald dresses Daisy and Jordan in white to project purity and detachment, contrasting sharply with their selfishness and carelessness (Ch. 1, 4, 7).',
    textRef: 'Ch. 1, 4, 7'
  },
  {
    id: 'sym-6',
    chapterId: 'ch-15-colors',
    type: 'symbolism_match',
    prompt: 'What does Gatsby’s YELLOW / CREAM ROLLS-ROYCE symbolize by the end of Chapter 7?',
    options: [
      'Midwestern humility and an honest taste for simple, quiet living',
      'New-money status that turns into a destructive “death car”',
      'George Wilson’s loyal hard work in the Valley of Ashes',
      'Tom Buchanan’s athletic glory and his Yale friendships'
    ],
    correctIndex: 1,
    explanation: 'Initially a dazzling status symbol ("bright with nickel"), Gatsby’s yellow car becomes the "death car" that kills Myrtle and leads Wilson to Gatsby (Ch. 4, 7).',
    textRef: 'Ch. 4, p. 69; Ch. 7, p. 147'
  },
  {
    id: 'sym-7',
    chapterId: 'ch-15-colors',
    type: 'symbolism_match',
    prompt: 'What does Gatsby’s PINK SUIT symbolize in Chapters 7 and 8?',
    options: [
      'An inherited old-money heritage and a real Oxford education',
      'Romantic vulnerability and gaudy new-money taste',
      'A secret affair between Tom Buchanan and Myrtle Wilson',
      'The cold and guarded manners of East Egg society'
    ],
    correctIndex: 1,
    explanation: 'Tom scoffs "An Oxford man! ... He wears a pink suit" (Ch. 7, p. 130), while Nick sees the "gorgeous pink rag of a suit" as a bright spot of romantic devotion against Gatsby’s white steps (Ch. 8, p. 165).',
    textRef: 'Ch. 7, p. 130; Ch. 8, p. 165'
  }
];
