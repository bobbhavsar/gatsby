export interface VocabWord {
  /** The word as it appears in the novel */
  word: string;
  /** Part of speech */
  type: string;
  /** Plain-English meaning */
  meaning: string;
  /** Where Fitzgerald uses it and why it matters */
  usage: string;
}

/**
 * Hard words from The Great Gatsby, grouped by the novel chapter where they appear.
 * Reference only: these words are not used in any quiz or exam question.
 */
export const VOCAB_CHAPTERS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

export const vocabularyByChapter: Record<number, VocabWord[]> = {
  1: [
    {
      word: 'supercilious',
      type: 'adjective',
      meaning: 'Showing arrogant pride; looking down on other people.',
      usage: 'Nick uses it for Tom’s manner at dinner in East Egg, before Tom says one word. It sets Tom up as a man who thinks he is above everyone.'
    },
    {
      word: 'fractious',
      type: 'adjective',
      meaning: 'Irritable and hard to control.',
      usage: 'Nick hears "fractiousness" in Tom’s gruff, husky voice. A word for a restless animal, and Tom is the "cruel body" of the novel.'
    },
    {
      word: 'feign',
      type: 'verb',
      meaning: 'To pretend; to put on a show of a feeling.',
      usage: 'Nick has "feigned sleep" to escape other people’s confidences. It shows how much of Nick’s story is performance.'
    },
    {
      word: 'reproach',
      type: 'noun / verb',
      meaning: 'Blame, or to blame someone.',
      usage: 'Tom’s family was rich, so his wild spending in college was "a matter for reproach". Money hides bad behaviour in this book.'
    },
    {
      word: 'complacent',
      type: 'adjective',
      meaning: 'Smug; too pleased with yourself to see your own faults.',
      usage: 'The word fits Tom, who believes his money and his body make him right. It also fits Nick, who calls himself tolerant.'
    },
    {
      word: 'unobtrusive',
      type: 'adjective',
      meaning: 'Quiet; not asking to be noticed.',
      usage: 'Used for small, careful movements and gestures. Gatsby’s servants, his parties and his lies all work the same way: they stay quiet.'
    },
    {
      word: 'proximity',
      type: 'noun',
      meaning: 'Nearness; being close to something.',
      usage: 'Nick rents his bungalow for eighty dollars a month because of the "consoling proximity of millionaires". Distance and money are the theme of the eggs.'
    },
    {
      word: 'wistful',
      type: 'adjective',
      meaning: 'Full of a quiet, sad longing.',
      usage: 'Tom drifts on, "a little wistfully", looking for the excitement of an old football game. Even the rich are missing something.'
    }
  ],
  2: [
    {
      word: 'grotesque',
      type: 'adjective',
      meaning: 'Strangely ugly; twisted out of shape.',
      usage: 'The ash heaps are "grotesque gardens" where "ashes grow like wheat". The word turns a dump into a fake paradise.'
    },
    {
      word: 'contiguous',
      type: 'adjective',
      meaning: 'Touching; next to something without a gap.',
      usage: 'The yellow brick block by the road is "contiguous to absolutely nothing". The Valley of Ashes is cut off from the world.'
    },
    {
      word: 'anemic',
      type: 'adjective',
      meaning: 'Pale, weak, without energy.',
      usage: 'George Wilson is "anæmic" and "spiritless", veiled in ash. He is the drained man that the rich feed on.'
    },
    {
      word: 'hauteur',
      type: 'noun',
      meaning: 'Arrogant pride; a superior manner.',
      usage: 'Myrtle’s garage vitality turns into "impressive hauteur" in the New York flat. The word shows her copying East Egg manners.'
    },
    {
      word: 'sensuous',
      type: 'adjective',
      meaning: 'Pleasing to the senses; physical and rich.',
      usage: 'Myrtle carries her "surplus flesh sensuously". Fitzgerald links her body to the warmth and mess that the Buchanans hide away.'
    },
    {
      word: 'apathetically',
      type: 'adverb',
      meaning: 'With no interest at all; carelessly.',
      usage: 'A dog biscuit decomposes "apathetically" in a saucer of milk. Nobody in the flat cares about anything small.'
    },
    {
      word: 'proprietary',
      type: 'adjective',
      meaning: 'Behaving like the owner of something.',
      usage: 'Myrtle enters the flat with "proprietary haste" and looks at the furniture as if it were hers. She owns nothing there.'
    },
    {
      word: 'oculist',
      type: 'noun',
      meaning: 'An eye doctor.',
      usage: 'Doctor T. J. Eckleburg’s sign was put up by "some wild wag of an oculist" to win customers. The eyes of God are an advert.'
    }
  ],
  3: [
    {
      word: 'bona fide',
      type: 'adjective',
      meaning: 'Genuine; the real thing.',
      usage: 'Owl Eyes calls the books "a bona fide piece of printed matter". The library is real and the life inside it is not.'
    },
    {
      word: 'spectroscopic',
      type: 'adjective',
      meaning: 'Spread out into many colours, like light through a prism.',
      usage: 'East Egg watches West Egg’s "spectroscopic gayety". The parties are a rainbow that the old money refuses to join.'
    },
    {
      word: 'jaunty',
      type: 'adjective',
      meaning: 'Lively, cheerful and a little too confident.',
      usage: 'The word suits the party guests who arrive without invitations and leave without names. Their ease is borrowed from Gatsby’s money.'
    },
    {
      word: 'turbulence',
      type: 'noun',
      meaning: 'Violent movement; disorder.',
      usage: 'Nick says Tom will drift on, looking for the "dramatic turbulence" of a football game. Rich men still want a fight.'
    }
  ],
  4: [
    {
      word: 'somnambulatory',
      type: 'adjective',
      meaning: 'Like a sleepwalker; moving without being awake.',
      usage: 'Wolfshiem "lapsed into a somnambulatory abstraction" at lunch. Gatsby’s criminal world runs on people who are half asleep to its evil.'
    },
    {
      word: 'juxtaposition',
      type: 'noun',
      meaning: 'Two very different things placed side by side.',
      usage: 'Nick calls the "juxtaposition" of Wolfshiem’s two remarks startling. The whole chapter places Gatsby’s romance next to a rigged World’s Series.'
    },
    {
      word: 'benediction',
      type: 'noun',
      meaning: 'A blessing, often at the end of a religious service.',
      usage: 'Wolfshiem raises his hand "in a sort of benediction". A gangster gives the only blessing in Gatsby’s life.'
    },
    {
      word: 'facade',
      type: 'noun',
      meaning: 'The front of a building; a false front.',
      usage: 'Nick sees "the façade of Fifty-ninth Street" beam down into the park. The word also names Gatsby’s whole personality.'
    },
    {
      word: 'amour',
      type: 'noun',
      meaning: 'A secret love affair.',
      usage: 'Nick wonders whether Daisy "never went in for amour at all". Gatsby’s five-year love may be a story he told himself.'
    }
  ],
  5: [
    {
      word: 'defunct',
      type: 'adjective',
      meaning: 'Dead; no longer working.',
      usage: 'Gatsby rests his head on a "defunct mantelpiece clock" and nearly knocks it over. The broken clock is his broken plan to turn back time.'
    },
    {
      word: 'counterfeit',
      type: 'adjective',
      meaning: 'Fake; copied to trick people.',
      usage: 'Gatsby leans on the mantel in a "strained counterfeit of perfect ease". The man who invented himself cannot relax.'
    },
    {
      word: 'harrowed',
      type: 'adjective',
      meaning: 'Deeply distressed; torn up inside.',
      usage: 'Nick is "a little harrowed" after the tea. Daisy’s presence wounds everyone in the room.'
    },
    {
      word: 'abortive',
      type: 'adjective',
      meaning: 'Failed; stopped before it worked.',
      usage: 'Gatsby gives an "abortive attempt at a laugh". Even his small gestures fail when Daisy is near.'
    },
    {
      word: 'receptacle',
      type: 'noun',
      meaning: 'A container for holding things.',
      usage: 'A whole greenhouse arrives with "innumerable receptacles". Gatsby tries to buy love with flowers.'
    }
  ],
  6: [
    {
      word: 'platonic',
      type: 'adjective',
      meaning: 'Ideal; existing as a perfect idea rather than a real thing.',
      usage: 'Gatsby "sprang from his Platonic conception of himself". He loves an idea of Gatsby, not the farm boy James Gatz.'
    },
    {
      word: 'meretricious',
      type: 'adjective',
      meaning: 'Showy and cheap; attractive in a false way.',
      usage: 'Gatsby serves a "vast, vulgar and meretricious beauty". His wealth looks splendid and is built on crime.'
    },
    {
      word: 'ineffable',
      type: 'adjective',
      meaning: 'Too great or too strange to put into words.',
      usage: 'A universe of "ineffable gaudiness" spins out in young Gatz’s head at night. The dream is bigger than any words he can use.'
    },
    {
      word: 'turgid',
      type: 'adjective',
      meaning: 'Swollen; overblown in style.',
      usage: 'Used for the crowded, over-rich world of Gatsby’s imagination. Fitzgerald’s own prose swells in the same way.'
    },
    {
      word: 'conceit',
      type: 'noun',
      meaning: 'A fanciful idea; an elaborate fancy.',
      usage: 'The "most grotesque and fantastic conceits" haunt Gatsby in bed. His self-invention starts as a daydream.'
    },
    {
      word: 'oblivious',
      type: 'adjective',
      meaning: 'Not aware of what is happening.',
      usage: 'Gatsby is oblivious to the fact that Daisy is "appalled by West Egg". He cannot see his own party through her eyes.'
    },
    {
      word: 'bracing',
      type: 'adjective',
      meaning: 'Fresh and energising.',
      usage: 'Young Gatz lives through the "bracing days" of hard work on the lake and on Cody’s yacht. The body is honest; the dream is not.'
    }
  ],
  7: [
    {
      word: 'broiling',
      type: 'adjective',
      meaning: 'Extremely hot; burning.',
      usage: 'The day of the Plaza scene is "broiling". The heat pushes every character past control.'
    },
    {
      word: 'portentous',
      type: 'adjective',
      meaning: 'Ominous; a sign that something bad will come.',
      usage: 'Used for the heavy, warning mood of the day. Nick keeps telling us that this day ends in death.'
    },
    {
      word: 'tumultuous',
      type: 'adjective',
      meaning: 'Noisy, wild and disordered.',
      usage: 'Used for the crowded, shouting movement of the hotel and the road. The order of the Buchanans’ world breaks apart in public.'
    },
    {
      word: 'tentative',
      type: 'adjective',
      meaning: 'Unsure; not decided; done with hesitation.',
      usage: 'Used for hesitant looks, touches and answers in the suite. Daisy cannot say a clear sentence about Gatsby or Tom.'
    },
    {
      word: 'vicarious',
      type: 'adjective',
      meaning: 'Felt through another person, not first-hand.',
      usage: 'Nick watches the love affair and lives through it. His storytelling is the vicarious thrill of a man on the edge of the party.'
    },
    {
      word: 'irreverent',
      type: 'adjective',
      meaning: 'Showing no respect for something serious.',
      usage: 'Tom is irreverent about Gatsby’s Oxford claim and his pink suit. Old money laughs at new money in public.'
    }
  ],
  8: [
    {
      word: 'incorruptible',
      type: 'adjective',
      meaning: 'Cannot be spoiled, bought or made worse.',
      usage: 'Nick calls Gatsby’s dream incorruptible. It is also the reason Gatsby never sees the truth about Daisy.'
    },
    {
      word: 'ghostly',
      type: 'adjective',
      meaning: 'Like a ghost; pale and unreal.',
      usage: 'Gatsby stores up his vision in his "ghostly heart". By Chapter 8 his love exists only inside his head.'
    },
    {
      word: 'holocaust',
      type: 'noun',
      meaning: 'Total destruction, usually by fire.',
      usage: 'Nick ends the chapter with "the holocaust was complete". Two deaths close the story of the summer.'
    }
  ],
  9: [
    {
      word: 'orgastic',
      type: 'adjective',
      meaning: 'Intensely excited; full of wild feeling.',
      usage: 'Nick writes of "the orgastic future that year by year recedes before us". The American Dream always stays one year ahead.'
    },
    {
      word: 'pasquinade',
      type: 'noun',
      meaning: 'A public joke or satire, often about a person.',
      usage: 'One of Gatsby’s guests writes a "pasquinade" about him. The people he fed mock him in the end.'
    },
    {
      word: 'adventitious',
      type: 'adjective',
      meaning: 'Accidental; happening by chance, not by plan.',
      usage: 'Gatsby’s fortune and fame arrive in adventitious ways. His careful plan always depended on luck.'
    },
    {
      word: 'superfluous',
      type: 'adjective',
      meaning: 'More than is needed; extra and useless.',
      usage: 'The funeral flowers and the crowd of cars are superfluous when nobody comes. Gatsby’s wealth cannot buy one friend.'
    }
  ]
};

export const getVocabularyForChapter = (chapter: number): VocabWord[] =>
  vocabularyByChapter[chapter] ?? [];
