import { MultipleChoiceQuestion } from '../types';

/** 22 Quote Identification Questions — exact exam proportion */
export const quoteIdQuestions: MultipleChoiceQuestion[] = [
  {
    id: 'qid-1',
    chapterId: 'ch-6-pov',
    type: 'quote_id',
    prompt: 'Who spoke these opening words of advice to Nick Carraway?',
    quote: '“Whenever you feel like criticizing any one, just remember that all the people in this world haven’t had the advantages that you’ve had.”',
    options: ['Nick’s father', 'Jay Gatsby', 'Tom Buchanan', 'Nick’s great-uncle'],
    correctIndex: 0,
    explanation: 'Nick quotes his father in the very first paragraph of Chapter 1 (p. 3), establishing his claimed habit of reserving judgment.',
    textRef: 'Ch. 1, p. 3'
  },
  {
    id: 'qid-2',
    chapterId: 'ch-1-characters',
    type: 'quote_id',
    prompt: 'Who makes this cynical remark about her newborn daughter?',
    quote: '“All right, I’m glad it’s a girl. And I hope she’ll be a fool—that’s the best thing a girl can be in this world, a beautiful little fool.”',
    options: ['Jordan Baker', 'Daisy Buchanan', 'Myrtle Wilson', 'Catherine'],
    correctIndex: 1,
    explanation: 'Daisy tells Nick this on the porch in Ch. 1 (p. 20), explaining how she felt waking up from ether after Pammy’s birth while Tom was "God knows where."',
    textRef: 'Ch. 1, p. 20'
  },
  {
    id: 'qid-3',
    chapterId: 'ch-1-characters',
    type: 'quote_id',
    prompt: 'Who is Nick describing in this passage?',
    quote: '“Two shining, arrogant eyes had established dominance over his face and gave him the appearance of always leaning aggressively forward... It was a body capable of enormous leverage—a cruel body.”',
    options: ['George Wilson', 'Jay Gatsby', 'Tom Buchanan', 'Meyer Wolfshiem'],
    correctIndex: 2,
    explanation: 'Nick describes Tom Buchanan standing on his East Egg front porch in riding clothes in Ch. 1 (p. 9).',
    textRef: 'Ch. 1, p. 9'
  },
  {
    id: 'qid-4',
    chapterId: 'ch-5-setting',
    type: 'quote_id',
    prompt: 'Which character delivers this racist diatribe at dinner?',
    quote: '“Civilization’s going to pieces... Have you read ‘The Rise of the Coloured Empires’ by this man Goddard? ... if we don’t look out the white race will be—will be utterly submerged.”',
    options: ['Tom Buchanan', 'Nick Carraway', 'Mr. Sloane', 'George Wilson'],
    correctIndex: 0,
    explanation: 'Tom Buchanan erupts with this white supremacist argument during dinner in Ch. 1 (p. 15–16).',
    textRef: 'Ch. 1, p. 15–16'
  },
  {
    id: 'qid-5',
    chapterId: 'ch-10-tom-myrtle',
    type: 'quote_id',
    prompt: 'Who is described in this passage at the garage?',
    quote: '“She smiled slowly and walking through her husband as if he were a ghost shook hands with Tom, looking him flush in the eye.”',
    options: ['Daisy Buchanan', 'Catherine', 'Myrtle Wilson', 'Lucille McKee'],
    correctIndex: 2,
    explanation: 'Myrtle Wilson ignores George Wilson completely as she greets Tom in Ch. 2 (p. 29).',
    textRef: 'Ch. 2, p. 29'
  },
  {
    id: 'qid-6',
    chapterId: 'ch-6-pov',
    type: 'quote_id',
    prompt: 'Who reflects on his dual role as participant and observer with these words?',
    quote: '“I was within and without, simultaneously enchanted and repelled by the inexhaustible variety of life.”',
    options: ['Jay Gatsby', 'Nick Carraway', 'Owl Eyes', 'Chester McKee'],
    correctIndex: 1,
    explanation: 'Nick says this while drinking at Tom and Myrtle’s 158th Street apartment in Ch. 2 (p. 39).',
    textRef: 'Ch. 2, p. 39'
  },
  {
    id: 'qid-7',
    chapterId: 'ch-10-tom-myrtle',
    type: 'quote_id',
    prompt: 'Who repeats this phrase in her mind when she first meets Tom on the train?',
    quote: '“All I kept thinking about, over and over, was ‘You can’t live forever, you can’t live forever.’”',
    options: ['Jordan Baker', 'Daisy Buchanan', 'Myrtle Wilson', 'Catherine'],
    correctIndex: 2,
    explanation: 'Myrtle tells Nick the story of meeting Tom in patent leather shoes on the train in Ch. 2 (p. 40).',
    textRef: 'Ch. 2, p. 40'
  },
  {
    id: 'qid-8',
    chapterId: 'ch-9-owl-eyes',
    type: 'quote_id',
    prompt: 'Who speaks these excited words in Gatsby’s Gothic library?',
    quote: '“See! It’s a bona fide piece of printed matter. It fooled me. This fella’s a regular Belasco. It’s a triumph. What thoroughness! What realism! Knew when to stop too—didn’t cut the pages.”',
    options: ['Klipspringer', 'Owl Eyes', 'Nick Carraway', 'Meyer Wolfshiem'],
    correctIndex: 1,
    explanation: 'Owl Eyes is amazed that Gatsby’s books are real printed volumes, yet notes their pages are uncut (Ch. 3, p. 50).',
    textRef: 'Ch. 3, p. 50'
  },
  {
    id: 'qid-9',
    chapterId: 'ch-1-characters',
    type: 'quote_id',
    prompt: 'Who insists on this philosophy about careless driving?',
    quote: '“They’ll keep out of my way... It takes two to make an accident.”',
    options: ['Daisy Buchanan', 'Myrtle Wilson', 'Jordan Baker', 'Tom Buchanan'],
    correctIndex: 2,
    explanation: 'Jordan Baker tells Nick this after nearly hitting a workman’s coat button with her car (Ch. 3, p. 64).',
    textRef: 'Ch. 3, p. 64'
  },
  {
    id: 'qid-10',
    chapterId: 'ch-6-pov',
    type: 'quote_id',
    prompt: 'Who makes this famous claim at the end of Chapter 3?',
    quote: '“Every one suspects himself of at least one of the cardinal virtues, and this is mine: I am one of the few honest people that I have ever known.”',
    options: ['Jay Gatsby', 'Nick Carraway', 'Jordan Baker', 'George Wilson'],
    correctIndex: 1,
    explanation: 'Nick declares himself one of the few honest people he has ever known right after noting Jordan’s dishonesty (Ch. 3, p. 65).',
    textRef: 'Ch. 3, p. 65'
  },
  {
    id: 'qid-11',
    chapterId: 'ch-8-gatsby-money',
    type: 'quote_id',
    prompt: 'Who says this about Jay Gatsby during lunch in Manhattan?',
    quote: '“He’s an Oggsford man... Fine fellow, isn’t he? Handsome to look at and a perfect gentleman... He would never so much as look at a friend’s wife.”',
    options: ['Tom Buchanan', 'Meyer Wolfshiem', 'Dan Cody', 'Nick Carraway'],
    correctIndex: 1,
    explanation: 'Meyer Wolfshiem praises Gatsby to Nick in Ch. 4 (p. 77–78), ironically claiming Gatsby would never look at a friend’s wife.',
    textRef: 'Ch. 4, p. 77–78'
  },
  {
    id: 'qid-12',
    chapterId: 'ch-12-tom-daisy',
    type: 'quote_id',
    prompt: 'Who cries these words half an hour before her bridal dinner?',
    quote: '“Take ‘em downstairs and give ‘em back to whoever they belong to. Tell ‘em all Daisy’s change’ her mine!”',
    options: [
      'Jordan Baker, at the wedding',
      'Daisy Fay, the bride',
      'Myrtle Wilson, the mistress',
      'Catherine, Myrtle’s sister'
    ],
    correctIndex: 1,
    explanation: 'Jordan recalls finding Daisy drunk with a bottle of sauterne, Gatsby’s letter, and Tom’s $350,000 pearls in a waste-basket (Ch. 4, p. 82).',
    textRef: 'Ch. 4, p. 82'
  },
  {
    id: 'qid-13',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'quote_id',
    prompt: 'Who sobs into a pile of colorful garments with these words?',
    quote: '“They’re such beautiful shirts. It makes me sad because I’ve never seen such—such beautiful shirts before.”',
    options: ['Myrtle Wilson', 'Jordan Baker', 'Daisy Buchanan', 'Lucille McKee'],
    correctIndex: 2,
    explanation: 'Daisy cries stormily into Gatsby’s heap of sheer linen, silk, and flannel shirts in Ch. 5 (p. 99).',
    textRef: 'Ch. 5, p. 99'
  },
  {
    id: 'qid-14',
    chapterId: 'ch-7-gatsby-background',
    type: 'quote_id',
    prompt: 'Who is described as springing from his "Platonic conception of himself"?',
    quote: '“The truth was that Jay Gatsby, of West Egg, Long Island, sprang from his Platonic conception of himself. He was a son of God...”',
    options: [
      'Nick Carraway, the narrator',
      'Jay Gatsby, born James Gatz',
      'Tom Buchanan of East Egg',
      'Dan Cody, the yachtsman'
    ],
    correctIndex: 1,
    explanation: 'Nick reveals James Gatz’s self-invention at age 17 on Lake Superior in Ch. 6 (p. 105).',
    textRef: 'Ch. 6, p. 105'
  },
  {
    id: 'qid-15',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'quote_id',
    prompt: 'Who delivers this famous exchange?',
    quote: '“‘You can’t repeat the past.’ / ‘Can’t repeat the past?’ he cried incredulously. ‘Why of course you can!’”',
    options: [
      'Tom Buchanan to Daisy',
      'Nick Carraway to Jay Gatsby',
      'Jordan Baker to Nick Carraway',
      'George Wilson to Myrtle'
    ],
    correctIndex: 1,
    explanation: 'Nick warns Gatsby not to ask too much of Daisy, and Gatsby insists he can repeat the past (Ch. 6, p. 118).',
    textRef: 'Ch. 6, p. 118'
  },
  {
    id: 'qid-16',
    chapterId: 'ch-4-symbols',
    type: 'quote_id',
    prompt: 'Who makes this sudden observation about Daisy’s voice?',
    quote: '“Her voice is full of money.”',
    options: ['Nick Carraway', 'Tom Buchanan', 'Jay Gatsby', 'Jordan Baker'],
    correctIndex: 2,
    explanation: 'Gatsby says this suddenly in Ch. 7 (p. 128), and Nick realizes it explains the "inexhaustible charm" of Daisy’s voice.',
    textRef: 'Ch. 7, p. 128'
  },
  {
    id: 'qid-17',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'quote_id',
    prompt: 'Who cries these words during the Plaza Hotel confrontation?',
    quote: '“Oh, you want too much! I love you now—isn’t that enough? I can’t help what’s past.”',
    options: ['Myrtle Wilson', 'Jordan Baker', 'Daisy Buchanan', 'Catherine'],
    correctIndex: 2,
    explanation: 'Daisy breaks down when Gatsby demands she tell Tom she never loved him (Ch. 7, p. 141).',
    textRef: 'Ch. 7, p. 141'
  },
  {
    id: 'qid-18',
    chapterId: 'ch-4-symbols',
    type: 'quote_id',
    prompt: 'Who says "God sees everything" while staring at the billboard eyes of Doctor T. J. Eckleburg?',
    quote: '“You may fool me but you can’t fool God! ... God sees everything.”',
    options: ['Michaelis', 'George Wilson', 'Tom Buchanan', 'Henry C. Gatz'],
    correctIndex: 1,
    explanation: 'George Wilson stares at Eckleburg’s eyes in the dawn after Myrtle’s death; Michaelis gently reminds him "That’s an advertisement" (Ch. 8, p. 170–171).',
    textRef: 'Ch. 8, p. 170'
  },
  {
    id: 'qid-19',
    chapterId: 'ch-1-characters',
    type: 'quote_id',
    prompt: 'Who shouts this final compliment to Gatsby across the lawn?',
    quote: '“They’re a rotten crowd. You’re worth the whole damn bunch put together.”',
    options: ['Owl Eyes', 'Nick Carraway', 'Meyer Wolfshiem', 'Klipspringer'],
    correctIndex: 1,
    explanation: 'Nick shouts this to Gatsby on the morning of Gatsby’s death—the only compliment Nick ever gives him (Ch. 8, p. 164).',
    textRef: 'Ch. 8, p. 164'
  },
  {
    id: 'qid-20',
    chapterId: 'ch-13-ending-irony',
    type: 'quote_id',
    prompt: 'Who says this at Gatsby’s rainy graveside?',
    quote: '“‘Why, my God! they used to go there by the hundreds.’ ... ‘The poor son-of-a-bitch,’ he said.”',
    options: ['Henry C. Gatz', 'Nick Carraway', 'Owl Eyes', 'The Lutheran minister'],
    correctIndex: 2,
    explanation: 'Owl Eyes, the sole party guest to attend Gatsby’s funeral, speaks this epitaph in Ch. 9 (p. 187).',
    textRef: 'Ch. 9, p. 187'
  },
  {
    id: 'qid-21',
    chapterId: 'ch-12-tom-daisy',
    type: 'quote_id',
    prompt: 'Who is Nick condemning in this famous passage?',
    quote: '“They were careless people, Tom and Daisy—they smashed up things and creatures and then retreated back into their money or their vast carelessness...”',
    options: [
      'Gatsby and Wolfshiem',
      'Tom and Daisy Buchanan',
      'Jordan Baker and Klipspringer',
      'George and Myrtle Wilson'
    ],
    correctIndex: 1,
    explanation: 'Nick passes this final verdict on Tom and Daisy after encountering Tom on Fifth Avenue in October (Ch. 9, p. 191).',
    textRef: 'Ch. 9, p. 191'
  },
  {
    id: 'qid-22',
    chapterId: 'ch-13-ending-irony',
    type: 'quote_id',
    prompt: 'Where do these closing lines appear in the novel?',
    quote: '“So we beat on, boats against the current, borne back ceaselessly into the past.”',
    options: [
      'At the end of Chapter 1 when Gatsby reaches for the green light',
      'At the end of Chapter 5 after Daisy tours Gatsby’s mansion',
      'At the end of Chapter 7 after Myrtle’s death',
      'The final line of Chapter 9 (and the entire novel)'
    ],
    correctIndex: 3,
    explanation: 'These are the iconic final words of Chapter 9 (p. 193), spoken by Nick as he sits on the West Egg beach.',
    textRef: 'Ch. 9, p. 193'
  }
];
