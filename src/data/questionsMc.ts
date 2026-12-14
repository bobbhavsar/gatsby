import { MultipleChoiceQuestion } from '../types';

/** 36 Multiple Choice Questions — exact exam proportion */
export const multipleChoiceQuestions: MultipleChoiceQuestion[] = [
  {
    id: 'mc-1',
    chapterId: 'ch-1-characters',
    type: 'multiple_choice',
    prompt: 'How is Nick Carraway related to Daisy Buchanan?',
    options: [
      'He is her first cousin once removed through his mother',
      'He is her second cousin once removed',
      'He is her cousin only by marriage, through Tom',
      'They are childhood neighbors from Chicago, unrelated'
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
      'Tennis; she bribed a referee to fix a club final in Palm Beach',
      'Polo; she rode an injured pony in a Westchester match',
      'Golf; she was accused of moving her ball in a semi-final',
      'Swimming; she lied about her qualifying time at a county meet'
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
      'To offer to pay for half of the cost of Gatsby’s funeral flowers and wreath',
      'To ask if the butler can send him the tennis shoes he left behind',
      'To warn Nick that Meyer Wolfshiem is coming out to West Egg',
      'To ask Nick to mail him the sheet music for “The Love Nest”'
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
      'West Egg is flashy New Money; East Egg is established Old Money',
      'West Egg is where Tom and Daisy live; East Egg is where Gatsby lives',
      'West Egg sits inside Manhattan; East Egg lies in Connecticut'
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
      'A Roman villa on the Grand Canal; built by Dan Cody in 1912',
      'An Hôtel de Ville in Normandy; built by a brewer a decade earlier',
      'A Georgian Colonial estate; built by Gatsby’s father in 1900',
      'A Venetian palace; built by Meyer Wolfshiem’s holding company in 1919'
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
      'She is thrilled by its raw vitality and begs him to host another party that same week',
      'She is appalled by its "raw vigor" and likes only her half-hour alone with Gatsby',
      'She immediately announces to the whole party that she is leaving Tom for Gatsby for good',
      'She gets roaring drunk and dances barefoot on the canvas platform till dawn'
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
      'It suddenly shines twice as brightly across the dark Sound',
      'Its "colossal significance" vanishes because Daisy is present',
      'Tom reaches across the bay and turns that light off for good',
      'Gatsby learns the light actually belongs to Jordan’s dock'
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
      'Gatsby smashes it on the marble hearth in a burst of nervous anger',
      'It tilts under Gatsby’s head; he catches it, fingers trembling',
      'Daisy winds it up so it starts chiming the wrong hour',
      'Nick tosses it out of the window into the rain-soaked garden'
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
      'To escape a criminal investigation waiting for him in Chicago',
      'To learn the bond business after returning restless from the war',
      'To marry Jordan Baker, whom he had met in Louisville',
      'To manage Gatsby’s estate while the owner was abroad'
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
    options: ['The Presidential Election', 'The World’s Series', 'The Kentucky Derby', 'The Stock Exchange crash'],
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
      'Third-person omniscient and completely objective, with no personal stake',
      'First-person peripheral narrator who claims objectivity but favors Gatsby',
      'An uninvolved bystander who observes but never enters the plot',
      'Second-person narrator who addresses Daisy directly throughout'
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
      'He quietly steals money from the Probity Trust where he works',
      'He writes “Love, Nick” to a girl back West while courting Jordan',
      'He admits he lied about fighting in the Third Division in the war',
      'He accepts a bribe from Meyer Wolfshiem to look the other way'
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
      'He proposes marriage to her in the rain at Gatsby’s funeral',
      'He breaks off with her, and she says she is marrying another man',
      'He learns that she, not Daisy, was driving the car that hit Myrtle',
      'He moves to Louisville to live near her aunt and play golf'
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
      'He was drafted into the army before his second semester had begun',
      'He resented its indifference to his destiny and the janitor’s work',
      'He won a $25,000 scholarship and left to study at Oxford first',
      'He met Daisy Fay at a dance in Minnesota and followed her East'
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
      'He never set foot in England; the Trinity photograph was faked',
      'He attended Oxford for four full years on a family tradition',
      'He spent five months there in 1919 under a military program',
      'He visited Oxford for one weekend only, touring with Dan Cody'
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
      'Cody taught him how to run bootleg liquor through Chicago speakeasies',
      'Cody gave him yachting clothes, kept him five years, cured him of drink',
      'Cody paid for Gatsby’s wedding to Daisy in Louisville in 1919',
      'Cody introduced Gatsby to Meyer Wolfshiem at Winebrenner’s poolroom in 1919'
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
      'About ten years of work',
      'Just three years',
      'Inherited it all from his parents',
      'No more than six months'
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
      'Legitimate pharmacies that Tom’s own family owned in Louisville',
      'Fronts in New York and Chicago selling grain alcohol illegally',
      'Warehouses where stolen European paintings were stored',
      'Cover businesses for Dan Cody’s failing copper mines'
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
      'Gatsby was quietly running an illegal gambling house in Detroit',
      'Gatsby was trafficking stolen or fraudulent bonds',
      'Gatsby was smuggling uncut diamonds out of Montenegro',
      'Gatsby was bribing the Governor of New York for protection'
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
      'Because Gatsby once sang professionally with an Italian opera company',
      'Because his real books are props with uncut pages, like a stage set',
      'Because his mansion hides a maze of secret underground tunnels',
      'Because he speaks fluent French, German and Italian'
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
      'He is arrested for trying to steal a rare book from the library',
      'He stands by a coupé that lost a wheel, denying he was driving',
      'He falls asleep on a raft in Gatsby’s marble swimming pool',
      'He leaves with Jordan Baker for a party in Westchester'
    ],
    correctIndex: 1,
    explanation: 'Fifty feet from Gatsby’s door, a new coupé loses a wheel in the ditch. Owl Eyes first says, “I know very little about driving,” then insists, “I wasn’t even trying,” and finally admits, “I wasn’t driving. There’s another man in the car” (Ch. 3, p. 59–60).',
    textRef: 'Ch. 3, p. 59–60'
  },
  {
    id: 'mc-25',
    chapterId: 'ch-10-tom-myrtle',
    type: 'multiple_choice',
    prompt: 'How does Tom Buchanan react when Myrtle refuses to stop shouting Daisy’s name in Chapter 2?',
    options: [
      'He walks out of the apartment and does not come back that night',
      'He breaks Myrtle’s nose with one short, deft movement of his hand',
      'He has Wolfshiem’s men drag George Wilson up to the apartment',
      'He laughs and pours her another glass of rye whiskey'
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
      'She wanted to ask Gatsby for a job and beg him to help George',
      'She thought Tom was driving and ran out to speak to him',
      'She was chasing the Airedale puppy Tom had bought her',
      'She had seen Daisy waving from the passenger seat'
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
      'That she is moving to Chicago with Jordan that same week',
      'That she never loved Tom, so the past can be wiped out',
      'That Pammy is really Gatsby’s daughter, not Tom’s',
      'That Tom owes Gatsby money for the wrecked yellow car'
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
      'He is waiting for a chance to steal Tom’s blue coupé from the drive',
      'He is guarding Daisy, who would blink her bedroom light for help',
      'He is waiting for Nick to bring the yellow car back',
      'He is hiding from the police in the shrubbery'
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
      'Tom packing a suitcase alone in the hall while Daisy sobs upstairs',
      'Tom and Daisy over cold fried chicken, hands clasped, conspiring',
      'Daisy on the telephone, confessing to the police that she hit Myrtle',
      'Jordan Baker in the kitchen, arguing with Tom about Gatsby'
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
      'He told Wilson that Daisy, not Gatsby, had been driving the car',
      'He told Wilson that Gatsby owned the yellow car',
      'He gave Wilson $10,000 in cash and told him to leave town',
      'He telephoned the police and had Wilson arrested that night'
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
    options: ['Ewing Klipspringer', 'Meyer Wolfshiem', 'Owl Eyes', 'Daisy Buchanan'],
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
      'He takes one last swim in Gatsby’s unused marble pool',
      'He erases an obscene word scrawled on the white steps',
      'He burns Gatsby’s Hopalong Cassidy book in the fireplace',
      'He leaves a wreath of white roses on the front door'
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
      'The “fresh, green breast of the new world” Dutch sailors saw',
      'A “vast, howling wilderness” destroyed by the new railroads',
      'A “golden palace” that was built for European kings',
      'An “unquiet grave” for the soldiers lost in the war'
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
      'The triumph of rural farming values over urban industrial life',
      'The corruption of the American Dream into materialism and shortcuts',
      'The lasting importance of the formal education he began at St. Olaf College',
      'The superiority of European aristocracy to American democracy'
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
      'A pink suit with a red tie and a white carnation boutonnière',
      'A white flannel suit, silver shirt and gold-colored tie',
      'A dark blue yachting uniform with brass buttons',
      'A caramel-colored suit with a pale straw boater'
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
      'Ash-grey walls, black curtains and a wheezing piano in the hall',
      '“Blue gardens,” “yellow cocktail music,” a robin’s egg chauffeur',
      'Crimson carpets, white Georgian columns and rows of gilded brass lamps',
      'Green neon signs, brown muslin drapes and a small jazz band'
    ],
    correctIndex: 1,
    explanation: 'In Ch. 3, guests come and go like moths in Gatsby’s "blue gardens" (p. 43), the orchestra plays "yellow cocktail music" (p. 44), and his chauffeur wears "robin’s egg blue" (p. 45).',
    textRef: 'Ch. 3, p. 43–45'
  }
];
