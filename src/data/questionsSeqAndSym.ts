import { PlotSequenceQuestion, MultipleChoiceQuestion } from '../types';

/** 6 Plot Sequencing Questions — exact exam proportion */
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
      'Tom Buchanan’s brute physical dominance and old-money entitlement',
      'Gatsby’s unreachable dream (Daisy), hope, and the receding American Dream',
      'The industrial decay and spiritual death of the working class',
      'Meyer Wolfshiem’s underworld bootlegging network'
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
      'Commercialism, spiritual emptiness, and a silent witness to moral decay (mistaken by Wilson for God)',
      'Gatsby’s genuine intellectual curiosity and scholarly background',
      'Daisy’s innocence and untarnished Southern upbringing',
      'Nick Carraway’s strict Midwestern honesty'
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
      'The romantic innocence of Gatsby’s 1917 Louisville courtship',
      'The moral, social, and environmental decay hidden beneath 1920s wealth',
      'The aristocratic elegance of East Egg’s old-money families',
      'The excitement of Broadway and Manhattan nightlife'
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
      'That Gatsby’s wealth and persona are real on the surface yet unlived/hollow beneath—purely for show',
      'That Gatsby was an avid scholar who memorized every volume at Oxford',
      'That Gatsby’s mansion was rented from a European nobleman',
      'That Owl Eyes is secretly working for Meyer Wolfshiem'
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
      'True moral purity and selfless devotion to others',
      'Apparent innocence and aristocratic perfection masking coldness, emptiness, and moral carelessness',
      'Poverty and industrial despair in Queens',
      'Gatsby’s criminal bootlegging empire'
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
      'Midwestern humility and simple living',
      'Ostentatious New Money status that turns into a corrupt, destructive "death car"',
      'George Wilson’s hardworking loyalty',
      'Tom Buchanan’s athletic glory at Yale'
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
      'Gatsby’s aristocratic Old Money heritage from Oxford',
      'Gatsby’s romantic vulnerability and gaudy New Money taste that Tom mocks',
      'Tom Buchanan’s secret affair with Myrtle',
      'The coldness of East Egg society'
    ],
    correctIndex: 1,
    explanation: 'Tom scoffs "An Oxford man! ... He wears a pink suit" (Ch. 7, p. 130), while Nick sees the "gorgeous pink rag of a suit" as a bright spot of romantic devotion against Gatsby’s white steps (Ch. 8, p. 165).',
    textRef: 'Ch. 7, p. 130; Ch. 8, p. 165'
  }
];
