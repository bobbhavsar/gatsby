import { MultipleChoiceQuestion } from '../types';

/**
 * 22 Quote Identification Questions — exact exam proportion.
 * Split into two types: 11 "Who Said This?" + 11 "Who Is Being Described?"
 * Every quote is checked against the novel's text.
 */
export const quoteIdQuestions: MultipleChoiceQuestion[] = [
  // ───────────────────────── Who Said This? ─────────────────────────
  {
    id: 'qid-1',
    chapterId: 'ch-6-pov',
    type: 'quote_speaker',
    prompt: 'Who said this?',
    quote:
      '“Whenever you feel like criticizing anyone, just remember that all the people in this world haven’t had the advantages that you’ve had.”',
    options: ['Nick’s father', 'Jay Gatsby', 'Tom Buchanan', 'Nick’s great-uncle'],
    correctIndex: 0,
    explanation:
      'Nick quotes the advice his father gave him in the opening pages of Ch. 1. He says it made him “inclined to reserve all judgements.”',
    textRef: 'Ch. 1, p. 3'
  },
  {
    id: 'qid-2',
    chapterId: 'ch-1-characters',
    type: 'quote_speaker',
    prompt: 'Who says this about her own daughter?',
    quote:
      '“All right, I’m glad it’s a girl. And I hope she’ll be a fool—that’s the best thing a girl can be in this world, a beautiful little fool.”',
    options: ['Jordan Baker', 'Daisy Buchanan', 'Myrtle Wilson', 'Catherine'],
    correctIndex: 1,
    explanation:
      'Daisy says this on the porch in Ch. 1 while telling Nick about waking from ether after Pammy was born, with Tom “God knows where.”',
    textRef: 'Ch. 1, p. 20'
  },
  {
    id: 'qid-3',
    chapterId: 'ch-5-setting',
    type: 'quote_speaker',
    prompt: 'Who delivers this outburst at dinner?',
    quote:
      '“Civilization’s going to pieces... Have you read The Rise of the Coloured Empires by this man Goddard? ... if we don’t look out the white race will be—will be utterly submerged.”',
    options: ['Tom Buchanan', 'Nick Carraway', 'Mr. Sloane', 'George Wilson'],
    correctIndex: 0,
    explanation:
      'Tom breaks out with this racist argument during dinner at East Egg in Ch. 1, after Nick asks him to talk about crops.',
    textRef: 'Ch. 1, p. 15–16'
  },
  {
    id: 'qid-4',
    chapterId: 'ch-10-tom-myrtle',
    type: 'quote_speaker',
    prompt: 'Who thinks this during her first ride with Tom?',
    quote:
      '“All I kept thinking about, over and over, was ‘You can’t live forever; you can’t live forever.’”',
    options: ['Jordan Baker', 'Daisy Buchanan', 'Myrtle Wilson', 'Catherine'],
    correctIndex: 2,
    explanation:
      'Myrtle tells Nick how she met Tom at the station and then rode with him in a taxi: “I was so excited that when I got into a taxi with him I didn’t hardly know I wasn’t getting into a subway train.”',
    textRef: 'Ch. 2, p. 40'
  },
  {
    id: 'qid-5',
    chapterId: 'ch-9-owl-eyes',
    type: 'quote_speaker',
    prompt: 'Who says this in Gatsby’s library?',
    quote:
      '“It’s a bona-fide piece of printed matter. It fooled me. This fella’s a regular Belasco. It’s a triumph. What thoroughness! What realism! Knew when to stop too—didn’t cut the pages.”',
    options: ['Klipspringer', 'Owl Eyes', 'Nick Carraway', 'Meyer Wolfshiem'],
    correctIndex: 1,
    explanation:
      'Owl Eyes is amazed that the library books are real, but he sees that Gatsby never cut the pages—so they were never read.',
    textRef: 'Ch. 3, p. 50'
  },
  {
    id: 'qid-6',
    chapterId: 'ch-6-pov',
    type: 'quote_speaker',
    prompt: 'Who says this at the end of Chapter 3?',
    quote:
      '“Everyone suspects himself of at least one of the cardinal virtues, and this is mine: I am one of the few honest people that I have ever known.”',
    options: ['Jay Gatsby', 'Nick Carraway', 'Jordan Baker', 'George Wilson'],
    correctIndex: 1,
    explanation:
      'Nick claims honesty right after he calls Jordan “incurably dishonest” and admits he must break off a “vague understanding” back home.',
    textRef: 'Ch. 3, p. 65'
  },
  {
    id: 'qid-7',
    chapterId: 'ch-8-gatsby-money',
    type: 'quote_speaker',
    prompt: 'Who says this about Gatsby during lunch in New York?',
    quote:
      '“Fine fellow, isn’t he? Handsome to look at and a perfect gentleman... He’s an Oggsford man... He would never so much as look at a friend’s wife.”',
    options: ['Tom Buchanan', 'Meyer Wolfshiem', 'Dan Cody', 'Nick Carraway'],
    correctIndex: 1,
    explanation:
      'Meyer Wolfshiem praises Gatsby to Nick in Ch. 4. The claim that Gatsby would never look at a friend’s wife is bitterly ironic.',
    textRef: 'Ch. 4, p. 77'
  },
  {
    id: 'qid-8',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'quote_speaker',
    prompt: 'Who cries over Gatsby’s shirts?',
    quote:
      '“They’re such beautiful shirts. It makes me sad because I’ve never seen such—such beautiful shirts before.”',
    options: ['Myrtle Wilson', 'Jordan Baker', 'Daisy Buchanan', 'Lucille McKee'],
    correctIndex: 2,
    explanation:
      'Daisy bends her head into the heap of shirts and cries “stormily” in Ch. 5, when Gatsby shows her his house.',
    textRef: 'Ch. 5, p. 99'
  },
  {
    id: 'qid-9',
    chapterId: 'ch-4-symbols',
    type: 'quote_speaker',
    prompt: 'Who says this about Daisy’s voice?',
    quote: '“Her voice is full of money.”',
    options: ['Nick Carraway', 'Tom Buchanan', 'Jay Gatsby', 'Jordan Baker'],
    correctIndex: 2,
    explanation:
      'Gatsby says this “suddenly” in Ch. 7. Nick then understands the “inexhaustible charm” of Daisy’s voice: it is full of money.',
    textRef: 'Ch. 7, p. 128'
  },
  {
    id: 'qid-10',
    chapterId: 'ch-4-symbols',
    type: 'quote_speaker',
    prompt: 'Who says this while staring at Doctor T. J. Eckleburg’s eyes?',
    quote: '“You may fool me, but you can’t fool God! ... God sees everything.”',
    options: ['Michaelis', 'George Wilson', 'Tom Buchanan', 'Henry C. Gatz'],
    correctIndex: 1,
    explanation:
      'George Wilson says this at dawn after Myrtle’s death. Michaelis sees that Wilson is looking at the old billboard and tells him, “That’s an advertisement.”',
    textRef: 'Ch. 8, p. 170'
  },
  {
    id: 'qid-11',
    chapterId: 'ch-13-ending-irony',
    type: 'quote_speaker',
    prompt: 'Who says this at Gatsby’s funeral?',
    quote:
      '“‘Why, my God! they used to go there by the hundreds.’ ... ‘The poor son-of-a-bitch,’ he said.”',
    options: ['Henry C. Gatz', 'Nick Carraway', 'Owl Eyes', 'The Lutheran minister'],
    correctIndex: 2,
    explanation:
      'Owl Eyes is the only former party guest at the funeral in Ch. 9. He takes off his glasses and wipes them before he speaks.',
    textRef: 'Ch. 9, p. 187'
  },

  // ───────────────────── Who Is Being Described? ─────────────────────
  {
    id: 'qid-12',
    chapterId: 'ch-1-characters',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“Two shining arrogant eyes had established dominance over his face and gave him the appearance of always leaning aggressively forward... It was a body capable of enormous leverage—a cruel body.”',
    options: ['George Wilson', 'Jay Gatsby', 'Tom Buchanan', 'Meyer Wolfshiem'],
    correctIndex: 2,
    explanation:
      'Nick describes Tom Buchanan in riding clothes on the front porch of his East Egg house in Ch. 1.',
    textRef: 'Ch. 1, p. 9'
  },
  {
    id: 'qid-13',
    chapterId: 'ch-1-characters',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“She was a slender, small-breasted girl, with an erect carriage, which she accentuated by throwing her body backward at the shoulders like a young cadet.”',
    options: ['Daisy Buchanan', 'Jordan Baker', 'Myrtle Wilson', 'Lucille McKee'],
    correctIndex: 1,
    explanation:
      'Nick describes Jordan Baker at the Buchanans’ dinner in Ch. 1, right after he enjoys looking at her.',
    textRef: 'Ch. 1, p. 14'
  },
  {
    id: 'qid-14',
    chapterId: 'ch-1-characters',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“Her face was sad and lovely with bright things in it, bright eyes and a bright passionate mouth, but there was an excitement in her voice that men who had cared for her found difficult to forget.”',
    options: ['Jordan Baker', 'Daisy Buchanan', 'Myrtle Wilson', 'Catherine'],
    correctIndex: 1,
    explanation:
      'Nick describes Daisy in Ch. 1. He goes on to call her voice “a singing compulsion, a whispered ‘Listen.’”',
    textRef: 'Ch. 1, p. 12'
  },
  {
    id: 'qid-15',
    chapterId: 'ch-10-tom-myrtle',
    type: 'quote_subject',
    prompt: 'Who is being described at the garage?',
    quote:
      '“She smiled slowly and, walking through her husband as if he were a ghost, shook hands with Tom, looking him flush in the eye.”',
    options: ['Daisy Buchanan', 'Catherine', 'Myrtle Wilson', 'Lucille McKee'],
    correctIndex: 2,
    explanation:
      'Myrtle Wilson ignores George completely when Tom and Nick stop for gas in Ch. 2.',
    textRef: 'Ch. 2, p. 25'
  },
  {
    id: 'qid-16',
    chapterId: 'ch-10-tom-myrtle',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“He was a blond, spiritless man, anaemic, and faintly handsome. When he saw us a damp gleam of hope sprang into his light blue eyes.”',
    options: ['Chester McKee', 'George Wilson', 'Michaelis', 'Jay Gatsby'],
    correctIndex: 1,
    explanation:
      'George Wilson appears in the doorway of his garage in Ch. 2, wiping his hands on a piece of waste.',
    textRef: 'Ch. 2, p. 25'
  },
  {
    id: 'qid-17',
    chapterId: 'ch-10-tom-myrtle',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“She was a slender, worldly girl of about thirty, with a solid, sticky bob of red hair, and a complexion powdered milky white.”',
    options: ['Jordan Baker', 'Catherine', 'Myrtle Wilson', 'Daisy Buchanan'],
    correctIndex: 1,
    explanation:
      'Catherine, Myrtle’s sister, arrives at the 158th Street apartment in Ch. 2. Nick says her eyebrows were “drawn out at the corners.”',
    textRef: 'Ch. 2, p. 30'
  },
  {
    id: 'qid-18',
    chapterId: 'ch-9-owl-eyes',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“A stout, middle-aged man, with enormous owl-eyed spectacles, was sitting somewhat drunk on the edge of a great table, staring with unsteady concentration at the shelves of books.”',
    options: ['Klipspringer', 'Meyer Wolfshiem', 'Owl Eyes', 'Nick Carraway'],
    correctIndex: 2,
    explanation:
      'Nick finds this man in Gatsby’s Gothic library in Ch. 3. The party guests call him Owl Eyes.',
    textRef: 'Ch. 3, p. 45'
  },
  {
    id: 'qid-19',
    chapterId: 'ch-7-gatsby-background',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“He smiled understandingly—much more than understandingly. It was one of those rare smiles with a quality of eternal reassurance in it, that you may come across four or five times in life.”',
    options: ['Tom Buchanan', 'Jay Gatsby', 'Jordan Baker', 'Meyer Wolfshiem'],
    correctIndex: 1,
    explanation:
      'Nick describes Gatsby’s smile at the first party in Ch. 3. The smile is part of the “Platonic conception” of himself that Gatsby built.',
    textRef: 'Ch. 3, p. 48'
  },
  {
    id: 'qid-20',
    chapterId: 'ch-7-gatsby-background',
    type: 'quote_subject',
    prompt: 'Who is being described?',
    quote:
      '“...a product of the Nevada silver fields, of the Yukon, of every rush for metal since seventy-five.”',
    options: ['Dan Cody', 'Meyer Wolfshiem', 'Henry C. Gatz', 'George Wilson'],
    correctIndex: 0,
    explanation:
      'Nick describes Dan Cody in Ch. 6. Gatsby rowed out to Cody’s yacht, the Tuolomee, when he was seventeen.',
    textRef: 'Ch. 6, p. 100'
  },
  {
    id: 'qid-21',
    chapterId: 'ch-13-ending-irony',
    type: 'quote_subject',
    prompt: 'Whose arrival at the mansion is being described?',
    quote:
      '“...a solemn old man, very helpless and dismayed, bundled up in a long cheap ulster against the warm September day.”',
    options: ['Henry C. Gatz', 'Dan Cody', 'Meyer Wolfshiem', 'Michaelis'],
    correctIndex: 0,
    explanation:
      'Gatsby’s father, Henry C. Gatz, arrives from Minnesota in Ch. 9 and postpones the funeral until he gets there.',
    textRef: 'Ch. 9, p. 167'
  },
  {
    id: 'qid-22',
    chapterId: 'ch-15-colors',
    type: 'quote_subject',
    prompt: 'Who are being described?',
    quote:
      '“They were both in white, and their dresses were rippling and fluttering as if they had just been blown back in after a short flight around the house.”',
    options: [
      'Daisy Buchanan and Jordan Baker',
      'Myrtle Wilson and Catherine',
      'Daisy Buchanan and Pammy',
      'Jordan Baker and Lucille McKee'
    ],
    correctIndex: 0,
    explanation:
      'Nick describes Daisy and Jordan on the couch in Ch. 1. Their white dresses suggest purity, but both women are careless.',
    textRef: 'Ch. 1, p. 8'
  }
];
