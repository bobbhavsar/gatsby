import { MultipleChoiceQuestion } from '../types';

/** 36 Multiple Choice Questions — exact exam proportion */
export const multipleChoiceQuestions: MultipleChoiceQuestion[] = [
  {
    id: 'mc-1',
    chapterId: 'ch-1-characters',
    type: 'multiple_choice',
    prompt: 'How is Nick Carraway related to Daisy Buchanan?',
    options: [
      'He is her first cousin',
      'He is her second cousin once removed',
      'He is her brother-in-law',
      'They are unrelated childhood neighbors from Chicago'
    ],
    correctIndex: 1,
    explanation: 'Nick states in Ch. 1 (p. 8): "Daisy was my second cousin once removed and I’d known Tom in college."',
    textRef: 'Ch. 1, p. 8'
  },
  {
    id: 'mc-2',
    chapterId: 'ch-1-characters',
    type: 'multiple_choice',
    prompt: 'What sport is Jordan Baker famous for playing, and what scandal surrounded her?',
    options: [
      'Tennis; she bribed a referee at Palm Beach',
      'Polo; she rode an injured horse in Westchester',
      'Golf; she was accused of moving her ball from a bad lie in a semi-final',
      'Swimming; she lied about her qualifying time'
    ],
    correctIndex: 2,
    explanation: 'Jordan is a golf champion; Nick recalls a nearly publicized scandal where she allegedly moved her ball from a bad lie in the semi-final round (Ch. 3, p. 63).',
    textRef: 'Ch. 3, p. 63'
  },
  {
    id: 'mc-3',
    chapterId: 'ch-1-characters',
    type: 'multiple_choice',
    prompt: 'What does Gatsby’s "boarder" Ewing Klipspringer call Nick about in Chapter 9?',
    options: [
      'To offer to pay for Gatsby’s funeral flowers',
      'To ask if the butler can send him the pair of tennis shoes he left behind',
      'To warn Nick that Meyer Wolfshiem is coming to West Egg',
      'To ask for the sheet music to "The Love Nest"'
    ],
    correctIndex: 1,
    explanation: 'Klipspringer refuses to come to the funeral (citing a picnic in Greenwich) and admits he only called about a pair of tennis shoes he left at the mansion (Ch. 9, p. 180–181).',
    textRef: 'Ch. 9, p. 180–181'
  },
  {
    id: 'mc-4',
    chapterId: 'ch-1-characters',
    type: 'multiple_choice',
    prompt: 'What unusual material are Meyer Wolfshiem’s cufflinks made of?',
    options: [
      'Solid Montenegrin gold',
      'Finest specimens of human molars',
      'Carved elephant ivory from Africa',
      'Uncut diamonds from Chicago'
    ],
    correctIndex: 1,
    explanation: 'At lunch in Ch. 4 (p. 78), Wolfshiem proudly informs Nick that his cuff buttons are "Finest specimens of human molars."',
    textRef: 'Ch. 4, p. 78'
  },
  {
    id: 'mc-5',
    chapterId: 'ch-3-eggs',
    type: 'multiple_choice',
    prompt: 'How do West Egg and East Egg differ despite being "identical in contour"?',
    options: [
      'West Egg is rural farmland, while East Egg is an industrial zone',
      'West Egg represents flashy New Money, while East Egg represents established Old Money',
      'West Egg is where Tom and Daisy live, while East Egg is where Gatsby lives',
      'West Egg is inside Manhattan, while East Egg is in Connecticut'
    ],
    correctIndex: 1,
    explanation: 'West Egg is the "less fashionable" New Money peninsula (Gatsby, Nick), whereas East Egg’s "white palaces" belong to Old Money (Tom & Daisy) (Ch. 1, p. 7–8).',
    textRef: 'Ch. 1, p. 7–8'
  },
  {
    id: 'mc-6',
    chapterId: 'ch-3-eggs',
    type: 'multiple_choice',
    prompt: 'What is Gatsby’s mansion modeled after, and who originally built it?',
    options: [
      'A Roman villa; built by Dan Cody',
      'An Hôtel de Ville in Normandy; built by a brewer a decade earlier',
      'A Georgian Colonial estate; built by Gatsby’s father',
      'A Venetian palace; built by Meyer Wolfshiem'
    ],
    correctIndex: 1,
    explanation: 'In Ch. 1 (p. 7) it is a "factual imitation of some Hôtel de Ville in Normandy," and in Ch. 5 (p. 94–95) Nick notes a brewer built it early in the "period" craze.',
    textRef: 'Ch. 1, p. 7; Ch. 5, p. 94–95'
  },
  {
    id: 'mc-7',
    chapterId: 'ch-3-eggs',
    type: 'multiple_choice',
    prompt: 'How does Daisy react to Gatsby’s West Egg party in Chapter 6?',
    options: [
      'She is thrilled by the spontaneity and begs Gatsby to host another',
      'She is appalled by its "raw vigor" and dislikes everything except her half-hour alone with Gatsby',
      'She immediately announces she is leaving Tom for Gatsby',
      'She gets roaring drunk and dances on the canvas platform'
    ],
    correctIndex: 1,
    explanation: 'Nick observes that Daisy was "appalled by West Egg... She saw something awful in the very simplicity she failed to understand," enjoying only her half-hour alone with Gatsby on Nick’s steps (Ch. 6, p. 113–115).',
    textRef: 'Ch. 6, p. 113–115'
  },
  {
    id: 'mc-8',
    chapterId: 'ch-4-symbols',
    type: 'multiple_choice',
    prompt: 'What happens to the symbolic power of the green light in Chapter 5 when Daisy finally visits Gatsby?',
    options: [
      'It shines twice as brightly across the Sound',
      'Its "colossal significance" vanishes because Daisy is now physically present',
      'Tom turns the light off permanently',
      'Gatsby realizes the light belongs to Jordan Baker’s dock'
    ],
    correctIndex: 1,
    explanation: 'Nick reflects that compared to the great distance that had separated them, the light had seemed as close as a star to the moon; now "it was again a green light on a dock. His count of enchanted objects had diminished by one" (Ch. 5, p. 100).',
    textRef: 'Ch. 5, p. 100'
  },
  {
    id: 'mc-9',
    chapterId: 'ch-4-symbols',
    type: 'multiple_choice',
    prompt: 'What happens to Nick’s defunct mantelpiece clock during Gatsby and Daisy’s reunion in Chapter 5?',
    options: [
      'Gatsby smashes it on the floor in anger',
      'It tilts dangerously under Gatsby’s head, and he catches it with trembling fingers',
      'Daisy winds it up so it starts chiming',
      'Nick throws it out the window into the rain'
    ],
    correctIndex: 1,
    explanation: 'Leaning back in strained boredom, Gatsby’s head tilts the defunct clock; he catches it with trembling fingers and apologizes, symbolizing his desire to arrest time (Ch. 5, p. 92–93).',
    textRef: 'Ch. 5, p. 92–93'
  },
  {
    id: 'mc-10',
    chapterId: 'ch-5-setting',
    type: 'multiple_choice',
    prompt: 'In what year does the main action of The Great Gatsby take place?',
    options: ['1919', '1922', '1925', '1929'],
    correctIndex: 1,
    explanation: 'Nick moves East in the spring of "twenty-two" (Ch. 1, p. 5), and his timetable of Gatsby’s guests is headed "July 5th, 1922" (Ch. 4, p. 66).',
    textRef: 'Ch. 1, p. 5; Ch. 4, p. 66'
  },
  {
    id: 'mc-11',
    chapterId: 'ch-5-setting',
    type: 'multiple_choice',
    prompt: 'Why does Nick Carraway originally move to New York in the spring of 1922?',
    options: [
      'To escape a criminal investigation in Chicago',
      'To learn the bond business after returning restless from WWI',
      'To marry Jordan Baker',
      'To manage Gatsby’s estate'
    ],
    correctIndex: 1,
    explanation: 'After WWI, the Midwest felt "like the ragged edge of the universe," so Nick decided to go East and learn the bond business, financed by his father for a year (Ch. 1, p. 5).',
    textRef: 'Ch. 1, p. 5'
  },
  {
    id: 'mc-12',
    chapterId: 'ch-5-setting',
    type: 'multiple_choice',
    prompt: 'What real-world 1919 event is Meyer Wolfshiem credited with fixing?',
    options: [
      'The Presidential Election',
      'The World’s Series',
      'The Kentucky Derby',
      'The New York Stock Exchange crash'
    ],
    correctIndex: 1,
    explanation: 'Gatsby tells Nick in Ch. 4 (p. 79) that Meyer Wolfshiem is "the man who fixed the World’s Series back in 1919."',
    textRef: 'Ch. 4, p. 79'
  },
  {
    id: 'mc-13',
    chapterId: 'ch-6-pov',
    type: 'multiple_choice',
    prompt: 'Which statement BEST describes Nick Carraway as a narrator?',
    options: [
      'Third-person omniscient and completely objective',
      'First-person peripheral narrator who claims objectivity but is deeply subjective and biased toward Gatsby',
      'Uninvolved bystander who never participates in the plot',
      'Second-person narrator addressing Daisy directly'
    ],
    correctIndex: 1,
    explanation: 'Nick is a first-person observer who claims to reserve judgment, yet he actively facilitates Gatsby and Daisy’s affair and openly exempts Gatsby from his moral scorn (Ch. 1, p. 4).',
    textRef: 'Ch. 1, p. 3–4'
  },
  {
    id: 'mc-14',
    chapterId: 'ch-6-pov',
    type: 'multiple_choice',
    prompt: 'What undermines Nick’s claim in Chapter 3 that he is "one of the few honest people that I have ever known"?',
    options: [
      'He steals money from the Probity Trust',
      'He is still writing "Love, Nick" to a girl out West while pursuing Jordan, and he conceals facts from Tom and Daisy',
      'He admits he lied about fighting in World War I',
      'He accepts a bribe from Meyer Wolfshiem'
    ],
    correctIndex: 1,
    explanation: 'Right before his boast, Nick admits he had a "vague understanding" with a girl back home (signing letters "Love, Nick"), and in Ch. 9 Jordan calls him out for throwing her over.',
    textRef: 'Ch. 3, p. 64–65; Ch. 9, p. 189–190'
  },
  {
    id: 'mc-15',
    chapterId: 'ch-6-pov',
    type: 'multiple_choice',
    prompt: 'How does Nick’s attitude toward Jordan Baker change by Chapter 9?',
    options: [
      'He proposes marriage to her at Gatsby’s funeral',
      'He becomes disgusted with the East’s carelessness, breaks off with her, and she tells him she is engaged to another man',
      'He discovers she was driving the car that killed Myrtle',
      'He moves to Louisville to live near her aunt'
    ],
    correctIndex: 1,
    explanation: 'Nick has "had enough of all of them" in Ch. 7, and in Ch. 9 he visits Jordan to leave things in order; she says he threw her over on the phone and claims she is engaged to another man (p. 189–190).',
    textRef: 'Ch. 9, p. 189–190'
  },
  {
    id: 'mc-16',
    chapterId: 'ch-7-gatsby-background',
    type: 'multiple_choice',
    prompt: 'What was Jay Gatsby’s legal birth name, and where was he from?',
    options: [
      'James Gatz, from North Dakota',
      'Jay Gatz, from San Francisco',
      'James Cody, from Louisville',
      'Jimmy Buchanan, from Minnesota'
    ],
    correctIndex: 0,
    explanation: 'Chapter 6 (p. 104–105) reveals he was born James Gatz of North Dakota, son of shiftless, unsuccessful farm people.',
    textRef: 'Ch. 6, p. 104–105'
  },
  {
    id: 'mc-17',
    chapterId: 'ch-7-gatsby-background',
    type: 'multiple_choice',
    prompt: 'Why did 17-year-old James Gatz drop out of St. Olaf College after two weeks?',
    options: [
      'He was drafted into World War I',
      'He was dismayed by its indifference to his destiny and despised the janitor’s work he had to do to pay his way',
      'He won a $25,000 scholarship to Oxford',
      'He met Daisy Fay in Minnesota'
    ],
    correctIndex: 1,
    explanation: 'Gatz stayed at St. Olaf only two weeks, "despising the janitor’s work with which he was to pay his way through" (Ch. 6, p. 106).',
    textRef: 'Ch. 6, p. 106'
  },
  {
    id: 'mc-18',
    chapterId: 'ch-7-gatsby-background',
    type: 'multiple_choice',
    prompt: 'What is the truth behind Gatsby’s claim that he was "educated at Oxford"?',
    options: [
      'He never set foot in England; the photograph was forged',
      'He attended Oxford for four years on a family tradition',
      'He spent five months at Oxford in 1919 through a post-Armistice military program for officers',
      'He only visited Oxford for a single weekend with Dan Cody'
    ],
    correctIndex: 2,
    explanation: 'Under Tom’s questioning at the Plaza Hotel, Gatsby explains it was an Armistice opportunity for officers and he stayed only five months in 1919 (Ch. 7, p. 137–138).',
    textRef: 'Ch. 7, p. 137–138'
  },
  {
    id: 'mc-19',
    chapterId: 'ch-7-gatsby-background',
    type: 'multiple_choice',
    prompt: 'How did Dan Cody influence the young Jay Gatsby?',
    options: [
      'Cody taught him how to bootleg alcohol in Chicago',
      'Cody gave him yachting clothes, took him around the continent for 5 years, and indirectly taught him not to drink',
      'Cody paid for Gatsby’s wedding to Daisy',
      'Cody introduced Gatsby to Meyer Wolfshiem'
    ],
    correctIndex: 1,
    explanation: 'Cody bought Gatsby a blue coat and duck trousers, employed him for 5 years on the Tuolomee, and Cody’s drunken excesses caused Gatsby to "let liquor alone" (Ch. 6, p. 107–108).',
    textRef: 'Ch. 6, p. 107–108'
  },
  {
    id: 'mc-20',
    chapterId: 'ch-8-gatsby-money',
    type: 'multiple_choice',
    prompt: 'In Chapter 5, how long does Gatsby admit it actually took him to earn the money for his mansion?',
    options: [
      'Ten years',
      'Just three years',
      'He inherited all of it from his parents',
      'Six months'
    ],
    correctIndex: 1,
    explanation: 'Gatsby slips up in Ch. 5 (p. 96): "It took me just three years to earn the money that bought it," before hastily claiming he lost his inheritance in the war panic.',
    textRef: 'Ch. 5, p. 96'
  },
  {
    id: 'mc-21',
    chapterId: 'ch-8-gatsby-money',
    type: 'multiple_choice',
    prompt: 'What does Tom Buchanan reveal Gatsby’s "drug stores" actually were?',
    options: [
      'Legitimate pharmacies in Louisville',
      'Fronts in New York and Chicago that sold illegal grain alcohol over the counter',
      'Warehouses storing stolen European art',
      'Cover businesses for Dan Cody’s copper mines'
    ],
    correctIndex: 1,
    explanation: 'At the Plaza Hotel, Tom exposes that Gatsby and Wolfshiem bought side-street drugstores to sell grain alcohol over the counter (Ch. 7, p. 143).',
    textRef: 'Ch. 7, p. 143'
  },
  {
    id: 'mc-22',
    chapterId: 'ch-8-gatsby-money',
    type: 'multiple_choice',
    prompt: 'What does Slagle’s phone call from Chicago in Chapter 9 reveal about Gatsby’s other illegal business?',
    options: [
      'Gatsby was running an illegal gambling casino in Detroit',
      'Gatsby was trafficking stolen or fraudulent bonds ("Young Parke’s in trouble")',
      'Gatsby was smuggling diamonds from Montenegro',
      'Gatsby was bribing the Governor of New York'
    ],
    correctIndex: 1,
    explanation: 'Slagle calls to report that Young Parke was arrested handing bonds over the counter in Chicago five minutes after a circular arrived from NY with the bond numbers (Ch. 9, p. 177).',
    textRef: 'Ch. 9, p. 177'
  },
  {
    id: 'mc-23',
    chapterId: 'ch-9-owl-eyes',
    type: 'multiple_choice',
    prompt: 'Why does Owl Eyes compare Gatsby to "a regular Belasco" in Chapter 3?',
    options: [
      'Because Gatsby is a famous Italian opera singer',
      'Because Gatsby’s library is staged with hyper-realistic props (real books), yet the pages are uncut—like a Broadway set',
      'Because Gatsby’s mansion has secret underground tunnels',
      'Because Gatsby speaks fluent French and German'
    ],
    correctIndex: 1,
    explanation: 'David Belasco was a Broadway producer famous for ultra-realistic stage sets. Owl Eyes marvels that the books are real printed matter, yet Gatsby "knew when to stop too—didn’t cut the pages" (Ch. 3, p. 50).',
    textRef: 'Ch. 3, p. 50'
  },
  {
    id: 'mc-24',
    chapterId: 'ch-9-owl-eyes',
    type: 'multiple_choice',
    prompt: 'What happens to Owl Eyes right after Nick leaves Gatsby’s party in Chapter 3?',
    options: [
      'He is arrested for stealing books from the library',
      'He is standing beside a wrecked coupé that lost a wheel in a ditch, insisting he wasn’t the one driving',
      'He falls asleep in Gatsby’s marble swimming pool',
      'He leaves with Jordan Baker for Westchester'
    ],
    correctIndex: 1,
    explanation: 'Fifty feet from Gatsby’s door, a coupé loses a wheel on a wall; Owl Eyes insists "I wasn’t even trying [to drive]" because another drunk man was behind the wheel (Ch. 3, p. 59–60).',
    textRef: 'Ch. 3, p. 59–60'
  },
  {
    id: 'mc-25',
    chapterId: 'ch-10-tom-myrtle',
    type: 'multiple_choice',
    prompt: 'How does Tom Buchanan react when Myrtle refuses to stop shouting Daisy’s name in Chapter 2?',
    options: [
      'He walks out of the apartment and never returns',
      'He breaks Myrtle’s nose with a short deft movement of his open hand',
      'He forces George Wilson to come up to the apartment',
      'He laughs and pours her another glass of whiskey'
    ],
    correctIndex: 1,
    explanation: 'When Myrtle shouts "Daisy! Daisy! Daisy!", Tom breaks her nose with his open hand, leaving bloody towels on the bathroom floor (Ch. 2, p. 41).',
    textRef: 'Ch. 2, p. 41'
  },
  {
    id: 'mc-26',
    chapterId: 'ch-10-tom-myrtle',
    type: 'multiple_choice',
    prompt: 'Why did Myrtle Wilson run out into the road in front of Gatsby’s yellow car in Chapter 7?',
    options: [
      'She wanted to ask Gatsby for a job at his mansion',
      'She thought Tom was driving the yellow car (having seen him in it earlier) and ran out to speak to him / escape George',
      'She was chasing her Airedale puppy',
      'She saw Daisy waving from the passenger seat'
    ],
    correctIndex: 1,
    explanation: 'Myrtle had seen Tom driving the yellow car earlier when he stopped for gas; locked upstairs by George, she broke out and ran toward the yellow car thinking Tom was inside (Ch. 7, p. 131–133, 146, 154).',
    textRef: 'Ch. 7, p. 146, 154'
  },
  {
    id: 'mc-27',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'multiple_choice',
    prompt: 'What does Gatsby demand Daisy tell Tom at the Plaza Hotel in Chapter 7?',
    options: [
      'That she is moving to Chicago with Jordan',
      'That she never loved Tom, so they can erase the past and marry in Louisville',
      'That Pammy is actually Gatsby’s daughter',
      'That Tom should pay Gatsby for the yellow car'
    ],
    correctIndex: 1,
    explanation: 'Gatsby insists Daisy say "I never loved him" so the past three/five years can be "wiped out forever" and they can marry from her house in Louisville (Ch. 6, p. 118; Ch. 7, p. 141).',
    textRef: 'Ch. 7, p. 141'
  },
  {
    id: 'mc-28',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'multiple_choice',
    prompt: 'Why does Gatsby wait outside the Buchanans’ house until 4:00 a.m. after Myrtle’s death?',
    options: [
      'He is waiting to steal Tom’s blue coupé',
      'He wants to make sure Tom doesn’t hurt Daisy—if Tom tries any brutality, Daisy is supposed to blink her bedroom light',
      'He is waiting for Nick to bring his taxi back',
      'He is hiding from the police in the bushes'
    ],
    correctIndex: 1,
    explanation: 'Gatsby tells Nick he is guarding Daisy in case Tom bothers her about the afternoon; meanwhile, Nick peeks in and sees Tom and Daisy conspiring calmly in the kitchen (Ch. 7, p. 154–156).',
    textRef: 'Ch. 7, p. 154–156'
  },
  {
    id: 'mc-29',
    chapterId: 'ch-12-tom-daisy',
    type: 'multiple_choice',
    prompt: 'What does Nick see when he peers through the Buchanans’ pantry window at the end of Chapter 7?',
    options: [
      'Tom packing a suitcase alone while Daisy cries upstairs',
      'Tom and Daisy sitting opposite each other at the kitchen table over cold fried chicken, Tom’s hand covering hers as if conspiring',
      'Daisy calling the police to confess she hit Myrtle',
      'Jordan Baker arguing with Tom about Gatsby'
    ],
    correctIndex: 1,
    explanation: 'Nick sees an "unmistakable air of natural intimacy" as Tom talks intently across the table, his hand covering Daisy’s, looking as though "they were conspiring together" (Ch. 7, p. 155).',
    textRef: 'Ch. 7, p. 155'
  },
  {
    id: 'mc-30',
    chapterId: 'ch-12-tom-daisy',
    type: 'multiple_choice',
    prompt: 'What did Tom Buchanan do during the "three missing hours" after Myrtle’s death when George Wilson came to East Egg?',
    options: [
      'He told Wilson that Daisy was driving the yellow car',
      'He told Wilson that Gatsby owned the yellow car, knowing Wilson had a revolver in his pocket',
      'He gave Wilson $10,000 to leave town',
      'He called the police to arrest Wilson'
    ],
    correctIndex: 1,
    explanation: 'In Ch. 9 (p. 190–191), Tom admits to Nick: "I told him the truth... He was crazy enough to kill me if I hadn’t told him who owned the car."',
    textRef: 'Ch. 9, p. 190–191'
  },
  {
    id: 'mc-31',
    chapterId: 'ch-13-ending-irony',
    type: 'multiple_choice',
    prompt: 'Which of Gatsby’s former party guests actually attends his funeral in Chapter 9?',
    options: [
      'Ewing Klipspringer',
      'Meyer Wolfshiem',
      'Owl Eyes',
      'Daisy Buchanan'
    ],
    correctIndex: 2,
    explanation: 'Only Owl Eyes arrives at the cemetery in the rain, marveling "Why, my God! they used to go there by the hundreds" (Ch. 9, p. 186–187).',
    textRef: 'Ch. 9, p. 186–187'
  },
  {
    id: 'mc-32',
    chapterId: 'ch-13-ending-irony',
    type: 'multiple_choice',
    prompt: 'What does Nick do on his final night in West Egg when he visits Gatsby’s empty mansion?',
    options: [
      'He takes a swim in Gatsby’s pool',
      'He erases an obscene word scrawled with a piece of brick on Gatsby’s white steps',
      'He burns Gatsby’s Hopalong Cassidy book',
      'He leaves a wreath of flowers on the front door'
    ],
    correctIndex: 1,
    explanation: 'Nick erases an obscene word scrawled by a boy on the white steps with his shoe, then walks down to the beach to meditate on the Dutch sailors and the green light (Ch. 9, p. 192).',
    textRef: 'Ch. 9, p. 192'
  },
  {
    id: 'mc-33',
    chapterId: 'ch-14-themes',
    type: 'multiple_choice',
    prompt: 'What does Nick compare Long Island to in the closing paragraphs of the novel?',
    options: [
      'A "fresh, green breast of the new world" that once flowered for Dutch sailors’ eyes',
      'A "vast, howling wilderness" destroyed by railroads',
      'A "golden palace" built for kings',
      'An "unquiet grave" for lost soldiers'
    ],
    correctIndex: 0,
    explanation: 'As the houses melt away in the moonlight, Nick imagines the island as the "fresh, green breast of the new world" that pandered to humanity’s "capacity for wonder" (Ch. 9, p. 192–193).',
    textRef: 'Ch. 9, p. 192–193'
  },
  {
    id: 'mc-34',
    chapterId: 'ch-14-themes',
    type: 'multiple_choice',
    prompt: 'Which theme is BEST illustrated by the contrast between Gatsby’s 1906 Hopalong Cassidy schedule and his 1922 wealth?',
    options: [
      'The triumph of rural farming over urban industry',
      'The corruption of the American Dream from disciplined self-improvement into materialism and illegal shortcuts',
      'The importance of formal university education at St. Olaf',
      'The superiority of European aristocracy over American democracy'
    ],
    correctIndex: 1,
    explanation: 'Gatsby’s boyish Benjamin-Franklin-style schedule ("Study electricity," "Save $3.00 per week") contrasts tragically with the bootlegging and stolen bonds that funded his mansion.',
    textRef: 'Ch. 9, p. 184–185'
  },
  {
    id: 'mc-35',
    chapterId: 'ch-15-colors',
    type: 'multiple_choice',
    prompt: 'What outfit does Gatsby wear to Nick’s house for his nervous Chapter 5 tea reunion with Daisy?',
    options: [
      'A pink suit and red tie',
      'A white flannel suit, silver shirt, and gold-colored tie',
      'A dark blue yachting uniform',
      'A caramel-colored suit'
    ],
    correctIndex: 1,
    explanation: 'Gatsby arrives pale and sleepless in a "white flannel suit, silver shirt and gold-colored tie" (Ch. 5, p. 90)—wearing colors of purity and wealth.',
    textRef: 'Ch. 5, p. 90'
  },
  {
    id: 'mc-36',
    chapterId: 'ch-15-colors',
    type: 'multiple_choice',
    prompt: 'What colors are used to describe Gatsby’s parties and estate in Chapter 3?',
    options: [
      'Ash-grey walls and black curtains',
      '"Blue gardens," "yellow cocktail music," and a chauffeur in "robin’s egg blue"',
      'Crimson carpets and white Georgian columns',
      'Green neon signs and brown muslin'
    ],
    correctIndex: 1,
    explanation: 'In Ch. 3, guests come and go like moths in Gatsby’s "blue gardens" (p. 43), the orchestra plays "yellow cocktail music" (p. 44), and his chauffeur wears "robin’s egg blue" (p. 45).',
    textRef: 'Ch. 3, p. 43–45'
  }
];
