import { TrueFalseQuestion } from '../types';

/** 39 True/False Questions — exact exam proportion */
export const trueFalseQuestions: TrueFalseQuestion[] = [
  {
    id: 'tf-1',
    chapterId: 'ch-1-characters',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Tom Buchanan played football at Yale (New Haven) and was one of the most powerful ends of his era.',
    correctAnswer: true,
    explanation: 'True. Nick notes Tom was "one of the most powerful ends that ever played football at New Haven—a national figure in a way" (Ch. 1, p. 8).',
    textRef: 'Ch. 1, p. 8'
  },
  {
    id: 'tf-2',
    chapterId: 'ch-1-characters',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby drinks heavily at his own parties to keep up with his rowdy guests.',
    correctAnswer: false,
    explanation: 'False. Gatsby does NOT drink ("I wondered if the fact that he was not drinking helped to set him off from his guests," Ch. 3, p. 55), a habit formed because of Dan Cody’s drunken excesses (Ch. 6, p. 108).',
    textRef: 'Ch. 3, p. 55; Ch. 6, p. 108'
  },
  {
    id: 'tf-3',
    chapterId: 'ch-1-characters',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick Carraway was in the same Senior Society at Yale as Tom Buchanan and graduated in 1915.',
    correctAnswer: true,
    explanation: 'True. Nick graduated from New Haven (Yale) in 1915 (Ch. 1, p. 5) and notes he and Tom "were in the same Senior Society" (Ch. 1, p. 10).',
    textRef: 'Ch. 1, p. 5, 10'
  },
  {
    id: 'tf-4',
    chapterId: 'ch-1-characters',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Daisy’s daughter Pammy is a ten-year-old girl who attends boarding school in New York.',
    correctAnswer: false,
    explanation: 'False. Daisy says Pammy “is three years old” in Ch. 1, and Pammy appears briefly at the Buchanans’ lunch in Ch. 7.',
    textRef: 'Ch. 1, p. 12'
  },
  {
    id: 'tf-5',
    chapterId: 'ch-1-characters',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Catherine, Myrtle’s sister, tells the coroner at the inquest that Myrtle had been seeing Gatsby.',
    correctAnswer: false,
    explanation: 'False. Catherine surprises Nick by swearing to the coroner that Myrtle had NEVER seen Gatsby and was completely happy with George (Ch. 9, p. 174).',
    textRef: 'Ch. 9, p. 174'
  },
  {
    id: 'tf-6',
    chapterId: 'ch-2-plot',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick is formally invited to Gatsby’s first party by a chauffeur in a robin’s-egg blue uniform.',
    correctAnswer: true,
    explanation: 'True. Unlike most guests who simply showed up, Nick received a formal note delivered by Gatsby’s chauffeur (Ch. 3, p. 45).',
    textRef: 'Ch. 3, p. 45'
  },
  {
    id: 'tf-7',
    chapterId: 'ch-2-plot',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick recognizes Gatsby immediately as his neighbor the moment they begin talking about the war in Chapter 3.',
    correctAnswer: false,
    explanation: 'False. Nick complains to him that he hasn’t even met the host yet, and the man smiles and says "I’m Gatsby" (Ch. 3, p. 52).',
    textRef: 'Ch. 3, p. 52'
  },
  {
    id: 'tf-8',
    chapterId: 'ch-2-plot',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby fires all his longtime servants in Chapter 7 and replaces them with Wolfshiem’s people so they won’t gossip about Daisy.',
    correctAnswer: true,
    explanation: 'True. Gatsby tells Nick, "I wanted somebody who wouldn’t gossip. Daisy comes over quite often—in the afternoons" (Ch. 7, p. 121).',
    textRef: 'Ch. 7, p. 121'
  },
  {
    id: 'tf-9',
    chapterId: 'ch-2-plot',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'In Chapter 8, Gatsby takes Nick’s advice and flees to Atlantic City for a week.',
    correctAnswer: false,
    explanation: 'False. Gatsby refuses to leave Daisy until he knows what she is going to do, and stays at his mansion where Wilson shoots him (Ch. 8, p. 158).',
    textRef: 'Ch. 8, p. 158'
  },
  {
    id: 'tf-10',
    chapterId: 'ch-3-eggs',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick Carraway rents a small, overlooked "cardboard bungalow" in West Egg for eighty dollars a month.',
    correctAnswer: true,
    explanation: 'True. Nick pays $80/month for his small eye-sore of a house squeezed between two huge mansions in West Egg (Ch. 1, p. 5, 7–8).',
    textRef: 'Ch. 1, p. 5, 8'
  },
  {
    id: 'tf-11',
    chapterId: 'ch-3-eggs',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Tom Buchanan’s East Egg estate formerly belonged to Demaine the oil man.',
    correctAnswer: true,
    explanation: 'True. Tom brags to Nick on the porch, "It belonged to Demaine the oil man" (Ch. 1, p. 10).',
    textRef: 'Ch. 1, p. 10'
  },
  {
    id: 'tf-12',
    chapterId: 'ch-3-eggs',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Mr. Sloane and the woman in the brown riding habit warmly welcome Gatsby to their supper party in Chapter 6.',
    correctAnswer: false,
    explanation: 'False. Sloane is haughty and determined Gatsby shouldn’t come; while Gatsby goes inside for his coat, Sloane and the lady mount their horses and ride off without him (Ch. 6, p. 110–111).',
    textRef: 'Ch. 6, p. 110–111'
  },
  {
    id: 'tf-13',
    chapterId: 'ch-4-symbols',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'The eyes of Doctor T. J. Eckleburg are blue and gigantic—their retinas are one yard high—set in yellow spectacles.',
    correctAnswer: true,
    explanation: 'True. Nick describes them in Ch. 2 (p. 26) as "blue and gigantic—their retinas are one yard high" looking out from "enormous yellow spectacles."',
    textRef: 'Ch. 2, p. 26'
  },
  {
    id: 'tf-14',
    chapterId: 'ch-4-symbols',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'The Valley of Ashes is located in East Egg, right behind Tom Buchanan’s stables.',
    correctAnswer: false,
    explanation: 'False. The Valley of Ashes lies between West Egg and New York, beside the road and the railroad, not in East Egg (Ch. 2, p. 26).',
    textRef: 'Ch. 2, p. 26'
  },
  {
    id: 'tf-15',
    chapterId: 'ch-4-symbols',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'In Chapter 5, it stops raining right after Gatsby and Daisy reconcile in Nick’s living room.',
    correctAnswer: true,
    explanation: 'True. After pouring rain during their awkward start, the sun shines again once their embarrassment vanishes (Ch. 5, p. 95–96).',
    textRef: 'Ch. 5, p. 95–96'
  },
  {
    id: 'tf-16',
    chapterId: 'ch-5-setting',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick Carraway served in the First Division, Twenty-eighth Infantry, and Gatsby says he was in the Sixteenth until June 1918.',
    correctAnswer: true,
    explanation: 'True. At Gatsby’s party in Ch. 3, Gatsby asks, “Weren’t you in the First Division during the war?” Nick answers, “Why yes. I was in the Twenty-eighth Infantry.” Gatsby replies, “I was in the Sixteenth until June nineteen-eighteen” (Ch. 3, p. 52).',
    textRef: 'Ch. 3, p. 52'
  },
  {
    id: 'tf-17',
    chapterId: 'ch-5-setting',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'The Great Gatsby is set during the 1930s Great Depression, when alcohol was legal.',
    correctAnswer: false,
    explanation: 'False. It is set in the summer of 1922 during Prohibition, when selling alcohol was illegal.',
    textRef: 'Ch. 1, p. 5; Ch. 4, p. 66'
  },
  {
    id: 'tf-18',
    chapterId: 'ch-6-pov',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick Carraway admits he has been drunk only twice in his life, and the second time was at Myrtle’s 158th Street apartment.',
    correctAnswer: true,
    explanation: 'True. Nick states in Ch. 2 (p. 33): "I have been drunk just twice in my life and the second time was that afternoon."',
    textRef: 'Ch. 2, p. 33'
  },
  {
    id: 'tf-19',
    chapterId: 'ch-6-pov',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick Carraway is an objective narrator who never passes moral judgment on any character.',
    correctAnswer: false,
    explanation: 'False. Although he claims to reserve judgment, Nick is a subjective narrator who passes sharp moral judgments (calling Tom and Daisy "careless people" and telling Gatsby "You’re worth the whole damn bunch put together").',
    textRef: 'Ch. 1, p. 4; Ch. 8, p. 164; Ch. 9, p. 191'
  },
  {
    id: 'tf-20',
    chapterId: 'ch-6-pov',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick leaves New York and returns to the Midwest in the autumn because the East has become "distorted beyond [his] eyes’ power of correction."',
    correctAnswer: true,
    explanation: 'True. Haunted by Gatsby’s death and his El Greco nightmare of West Egg, Nick decides to come back home (Ch. 9, p. 188–189).',
    textRef: 'Ch. 9, p. 188–189'
  },
  {
    id: 'tf-21',
    chapterId: 'ch-7-gatsby-background',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby’s claim to Nick that he grew up in "San Francisco" as part of the "middle-west" makes Nick suspect he is lying.',
    correctAnswer: true,
    explanation: 'True. In Ch. 4 (p. 70), Gatsby’s geographical blunder ("San Francisco") and his choking on "educated at Oxford" make Nick wonder if there is something sinister about him.',
    textRef: 'Ch. 4, p. 70'
  },
  {
    id: 'tf-22',
    chapterId: 'ch-7-gatsby-background',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby actually received the $25,000 legacy left to him by Dan Cody and used it to buy his West Egg mansion.',
    correctAnswer: false,
    explanation: 'False. Gatsby never got the $25,000—Ella Kaye used a legal device to take the fortune after Cody died (Ch. 6, p. 108).',
    textRef: 'Ch. 6, p. 108'
  },
  {
    id: 'tf-23',
    chapterId: 'ch-7-gatsby-background',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby’s Montenegro war medal ("Major Jay Gatsby, For Valour Extraordinary") and his Oxford Trinity Quad photograph are both real.',
    correctAnswer: true,
    explanation: 'True. Both artifacts are authentic; Gatsby genuinely served bravely in the Argonne Forest and spent 5 months at Oxford after the Armistice (Ch. 4, p. 72; Ch. 7, p. 137–138).',
    textRef: 'Ch. 4, p. 72'
  },
  {
    id: 'tf-24',
    chapterId: 'ch-8-gatsby-money',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick enthusiastically accepts Gatsby’s offer in Chapter 5 to join his confidential "sideline" bond business.',
    correctAnswer: false,
    explanation: 'False. Nick cuts Gatsby off immediately ("I’ve got my hands full... I couldn’t take on any more work") because the offer is tactlessly tied to the favor of inviting Daisy (Ch. 5, p. 88–89).',
    textRef: 'Ch. 5, p. 89'
  },
  {
    id: 'tf-25',
    chapterId: 'ch-8-gatsby-money',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Meyer Wolfshiem’s New York office door is marked "The Swastika Holding Company."',
    correctAnswer: true,
    explanation: 'True. When Nick goes to find Wolfshiem on the morning of Gatsby’s funeral, the office door is marked "The Swastika Holding Company" (Ch. 9, p. 181).',
    textRef: 'Ch. 9, p. 181'
  },
  {
    id: 'tf-26',
    chapterId: 'ch-8-gatsby-money',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby avoids a speeding ticket in Chapter 4 by waving a white Christmas card from the police commissioner.',
    correctAnswer: true,
    explanation: 'True. Gatsby had done the commissioner a favor once, so the policeman tips his cap and apologizes (Ch. 4, p. 74).',
    textRef: 'Ch. 4, p. 74'
  },
  {
    id: 'tf-27',
    chapterId: 'ch-9-owl-eyes',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'In Chapter 3, Owl Eyes expected Gatsby’s library books to be fake cardboard, so he is shocked that they are real printed books.',
    correctAnswer: true,
    explanation: 'True. He exclaims, "I thought they’d be a nice durable cardboard. Matter of fact, they’re absolutely real" (Ch. 3, p. 50).',
    textRef: 'Ch. 3, p. 50'
  },
  {
    id: 'tf-28',
    chapterId: 'ch-9-owl-eyes',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Owl Eyes is impressed that Gatsby has read and annotated every book in his library.',
    correctAnswer: false,
    explanation: 'False. Owl Eyes specifically points out that Gatsby "didn’t cut the pages"—meaning the books have never been opened or read (Ch. 3, p. 50).',
    textRef: 'Ch. 3, p. 50'
  },
  {
    id: 'tf-29',
    chapterId: 'ch-10-tom-myrtle',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Catherine tells Nick that Daisy is a Catholic who doesn’t believe in divorce, which Nick knows is a complete lie.',
    correctAnswer: true,
    explanation: 'True. Nick notes, "Daisy was not a Catholic and I was a little shocked at the elaborateness of the lie" (Ch. 2, p. 37).',
    textRef: 'Ch. 2, p. 37'
  },
  {
    id: 'tf-30',
    chapterId: 'ch-10-tom-myrtle',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'When George Wilson married Myrtle, he wore his own expensive tailored tuxedo.',
    correctAnswer: false,
    explanation: 'False. Myrtle tells Nick that George borrowed somebody’s best suit to get married in, and the man came to reclaim it one day when George was out (Ch. 2, p. 39).',
    textRef: 'Ch. 2, p. 39'
  },
  {
    id: 'tf-31',
    chapterId: 'ch-10-tom-myrtle',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'George Wilson locks Myrtle in the upstairs room after discovering a new, expensive leather-and-silver dog leash in her bureau.',
    correctAnswer: true,
    explanation: 'True. George shows Michaelis the braided-silver dog leash he found wrapped in tissue paper, realizing Myrtle has a secret life (Ch. 8, p. 168–169).',
    textRef: 'Ch. 8, p. 168–169'
  },
  {
    id: 'tf-32',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'In 1917, Gatsby deliberately allowed Daisy to believe he came from a wealthy social stratum like hers.',
    correctAnswer: true,
    explanation: 'True. Nick explains in Ch. 8 (p. 159) that Gatsby "had certainly taken her under false pretenses," giving her a sense of security though he was penniless.',
    textRef: 'Ch. 8, p. 159'
  },
  {
    id: 'tf-33',
    chapterId: 'ch-11-gatsby-daisy',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Daisy sends a large bouquet of white roses to Gatsby’s funeral in Chapter 9.',
    correctAnswer: false,
    explanation: 'False. Nick specifically remembers "without resentment, that Daisy hadn’t sent a message or a flower" (Ch. 9, p. 186).',
    textRef: 'Ch. 9, p. 186'
  },
  {
    id: 'tf-34',
    chapterId: 'ch-12-tom-daisy',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'On the evening before her wedding to Tom, Daisy got drunk and tried to give back Tom’s $350,000 pearls because of a letter from Gatsby.',
    correctAnswer: true,
    explanation: 'True. Jordan found Daisy drunk with a bottle of sauterne and Gatsby’s letter, which Daisy clutched even in a cold bath until it came to pieces like snow (Ch. 4, p. 82–83).',
    textRef: 'Ch. 4, p. 82–83'
  },
  {
    id: 'tf-35',
    chapterId: 'ch-12-tom-daisy',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Tom Buchanan’s infidelity began only after he and Daisy moved to East Egg in 1922.',
    correctAnswer: false,
    explanation: 'False. Shortly after their honeymoon in Santa Barbara, Tom crashed his car with a hotel chambermaid whose arm was broken, and Daisy later left Chicago because of another "little spree" (Ch. 4, p. 83; Ch. 7, p. 141).',
    textRef: 'Ch. 4, p. 83; Ch. 7, p. 141'
  },
  {
    id: 'tf-36',
    chapterId: 'ch-13-ending-irony',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Gatsby had never used his marble swimming pool all summer until the day he was shot.',
    correctAnswer: true,
    explanation: 'True. Gatsby tells the gardener not to drain the pool yet: "You know, old sport, I’ve never used that pool all summer?" (Ch. 8, p. 164).',
    textRef: 'Ch. 8, p. 164'
  },
  {
    id: 'tf-37',
    chapterId: 'ch-13-ending-irony',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Henry C. Gatz insists on taking Gatsby’s body back to Minnesota for burial.',
    correctAnswer: false,
    explanation: 'False. Mr. Gatz shakes his head: "Jimmy always liked it better down East. He rose up to his position in the East" (Ch. 9, p. 179).',
    textRef: 'Ch. 9, p. 179'
  },
  {
    id: 'tf-38',
    chapterId: 'ch-14-themes',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Nick concludes that Tom, Daisy, Gatsby, Jordan, and he were all Westerners who were "subtly unadaptable to Eastern life."',
    correctAnswer: true,
    explanation: 'True. Nick states in Ch. 9 (p. 188): "I see now that this has been a story of the West, after all."',
    textRef: 'Ch. 9, p. 188'
  },
  {
    id: 'tf-39',
    chapterId: 'ch-15-colors',
    type: 'true_false',
    prompt: 'Determine whether this statement is True or False:',
    statement: 'Tom Buchanan drives a blue coupé on the day of the Plaza Hotel confrontation, while Gatsby’s car is cream/yellow.',
    correctAnswer: true,
    explanation: 'True. Tom drives Gatsby’s yellow/cream car to NYC and tells the policeman at the garage that his own car is "a blue car, a coupé" (Ch. 7, p. 151).',
    textRef: 'Ch. 7, p. 151'
  }
];
