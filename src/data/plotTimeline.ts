/**
 * Chronological timeline of the whole novel, from Gatsby's boyhood in 1906
 * to Nick's last night on the West Egg beach.
 */
export interface TimelineEntry {
  when: string;
  chapter: string;
  event: string;
  note?: string;
}

export interface TimelineEra {
  label: string;
  blurb: string;
  entries: TimelineEntry[];
}

export const plotTimeline: TimelineEra[] = [
  {
    label: 'The Backstory (1906–1919)',
    blurb:
      'None of this happens on the page. Nick pieces it together from Gatsby himself, from Jordan, and from Gatsby’s father.',
    entries: [
      {
        when: 'September 12, 1906',
        chapter: 'Ch. 9',
        event:
          'Young James Gatz writes a “Schedule” and “General Resolves” on the last page of his copy of Hopalong Cassidy: rise at 6.00, study electricity, save $3.00 a week, be better to parents.',
        note: 'His father shows this list to Nick after the funeral. It is the first draft of the man Gatsby means to become.'
      },
      {
        when: 'Age 17',
        chapter: 'Ch. 6',
        event:
          'James Gatz rows out to Dan Cody’s yacht Tuolomee on Lake Superior, warns Cody of a wind that will “cut him in two,” and introduces himself as Jay Gatsby.',
        note: 'He had been loafing the beaches of Lake Superior for over a year and had already dropped out of St. Olaf College after two weeks.'
      },
      {
        when: '1907–1912',
        chapter: 'Ch. 6',
        event:
          'Gatsby works five years for Cody as steward, mate, skipper, secretary and jailer, in Cody’s blue yachting clothes.',
        note: 'Cody’s drunken rages teach Gatsby to leave liquor alone. Cody’s $25,000 legacy is taken by Ella Kaye.'
      },
      {
        when: 'October 1917',
        chapter: 'Ch. 8',
        event:
          'Lieutenant Jay Gatsby meets Daisy Fay in Louisville. She is eighteen, “the king’s daughter, the golden girl,” and he lets her believe he comes from money like hers.',
        note: 'In Ch. 4 Jordan puts the romance in “October, 1917.”'
      },
      {
        when: '1918',
        chapter: 'Ch. 4; Ch. 8',
        event:
          'Gatsby ships out with the American army. Daisy drifts back into her own world and begins to want “her life shaped now, immediately.”',
        note: 'Gatsby fights in the Argonne, is promoted to major, and is decorated by Montenegro.'
      },
      {
        when: 'June 1919',
        chapter: 'Ch. 4',
        event:
          'Daisy marries Tom Buchanan in Louisville. Half an hour before the bridal dinner she is drunk on sauterne, tries to give back Tom’s $350,000 pearls, and will not let go of Gatsby’s letter — even in a cold bath.',
        note: 'She marries Tom the next day “without so much as a shiver.”'
      },
      {
        when: '1919',
        chapter: 'Ch. 4; Ch. 9',
        event:
          'Broke and out of the army, Gatsby meets Meyer Wolfshiem at Winebrenner’s poolroom. They become partners in bootlegging and bond fraud.',
        note: 'Wolfshiem also fixed the World’s Series in 1919.'
      },
      {
        when: '1919',
        chapter: 'Ch. 7',
        event:
          'After the Armistice Gatsby spends five months at Oxford in a program for officers — the true source of his “educated at Oxford” line.',
        note: 'Tom later forces this confession out of him at the Plaza Hotel.'
      }
    ]
  },
  {
    label: 'Spring 1922 — Arrival in the East',
    blurb: 'Chapters 1–2 set the two Eggs, the green light, and the ash heaps.',
    entries: [
      {
        when: 'Spring 1922',
        chapter: 'Ch. 1',
        event:
          'Nick Carraway moves from the Midwest to an $80-a-month bungalow in West Egg and starts work in the bond business.',
        note: 'His neighbour is a mysterious millionaire named Gatsby; across the bay live his second cousin once removed, Daisy, and her husband Tom.'
      },
      {
        when: 'One evening in June',
        chapter: 'Ch. 1',
        event:
          'At dinner in East Egg, Tom takes a phone call from a woman in New York. Jordan Baker tells Nick the call is from Tom’s mistress.',
        note: 'Daisy: “I hope she’ll be a fool — that’s the best thing a girl can be in this world, a beautiful little fool.”'
      },
      {
        when: 'That same night',
        chapter: 'Ch. 1',
        event:
          'Nick comes home to see his neighbour in evening clothes, stretching his arms toward a single green light at the end of a distant dock.',
        note: 'Nick turns to look for Gatsby and finds the figure has vanished.'
      },
      {
        when: 'A few days later',
        chapter: 'Ch. 2',
        event:
          'Tom takes Nick by train past the Valley of Ashes to George Wilson’s garage, then to the 158th Street apartment he keeps for Myrtle Wilson.',
        note: 'When Myrtle chants “Daisy! Daisy! Daisy!” Tom breaks her nose with his open hand.'
      }
    ]
  },
  {
    label: 'Summer 1922 — The Party and the Past',
    blurb: 'Chapters 3–6: Gatsby’s parties, his criminal partner, and the reunion.',
    entries: [
      {
        when: 'A Saturday night in summer',
        chapter: 'Ch. 3',
        event:
          'Nick attends a Gatsby party, meets Owl Eyes in the library (“It’s a bona fide piece of printed matter”), and finally meets his host, who smiles: “I’m Gatsby.”',
        note: 'Gatsby does not drink. Guests come and go like moths in his blue gardens.'
      },
      {
        when: 'Late July',
        chapter: 'Ch. 4',
        event:
          'Gatsby drives Nick to New York, waves a white card at a policeman, and takes him to lunch with Meyer Wolfshiem, who wears human molar cuff buttons.',
        note: 'Gatsby’s story slips: he says he is from “San Francisco,” which he calls the Middle West.'
      },
      {
        when: 'Later that afternoon',
        chapter: 'Ch. 4',
        event:
          'Jordan Baker tells Nick about Gatsby and Daisy in 1917 and asks him to invite Daisy to tea at his house so Gatsby can “come over.”',
        note: '“He wants her to see his house,” Jordan explains.'
      },
      {
        when: 'A rainy afternoon',
        chapter: 'Ch. 5',
        event:
          'Gatsby’s reunion with Daisy takes place in Nick’s living room. Gatsby nearly knocks the defunct clock off the mantel, and Daisy cries into his heap of shirts: “They’re such beautiful shirts.”',
        note: 'Afterwards the green light is “again a green light on a dock.” His count of enchanted objects has gone down by one.'
      },
      {
        when: 'A few weeks later',
        chapter: 'Ch. 6',
        event:
          'Tom, Mr. Sloane and a woman on horseback stop at Gatsby’s door, then ride off without him. Gatsby, humiliated, decides he will show Daisy his house himself.',
        note: 'At his next party Tom and Daisy come. Daisy is “appalled by West Egg” and only enjoys her half-hour alone with Gatsby.'
      },
      {
        when: 'August',
        chapter: 'Ch. 7',
        event:
          'Gatsby stops giving parties and fires his old servants, replacing them with Wolfshiem’s people so nobody gossips about Daisy’s afternoon visits.',
        note: '“I wanted somebody who wouldn’t gossip. Daisy comes over quite often — in the afternoons.”'
      }
    ]
  },
  {
    label: 'The Hottest Day of the Summer',
    blurb: 'Chapter 7, all of it in one day: lunch, the Plaza, and Myrtle.',
    entries: [
      {
        when: 'Late morning',
        chapter: 'Ch. 7',
        event:
          'Gatsby and Nick arrive at the Buchanans’ for a sweltering lunch. Daisy tells Gatsby he “always looks so cool,” and Tom realises what is going on.',
        note: 'Gatsby sees Pammy and is startled; Tom watches the pair and announces they will all go to town.'
      },
      {
        when: 'Midday',
        chapter: 'Ch. 7',
        event:
          'Tom insists on driving Gatsby’s yellow car to Wilson’s garage for gas, where Myrtle watches from the upstairs window and mistakes Jordan for Tom’s wife.',
        note: 'Wilson is sick and pale. Tom learns Wilson plans to take Myrtle West.'
      },
      {
        when: 'Afternoon',
        chapter: 'Ch. 7',
        event:
          'At the Plaza Hotel Tom exposes Gatsby’s “drug stores” and his bootlegging. Daisy says “I love you now — isn’t that enough?” and admits she loved Tom once.',
        note: 'Tom sends Daisy and Gatsby home together in the yellow car.'
      },
      {
        when: 'Dusk',
        chapter: 'Ch. 7',
        event:
          'Myrtle breaks out of the upstairs room, runs into the road, and is killed by the yellow car, driven by Daisy. Gatsby stops the car and keeps going.',
        note: 'Wilson on the pavement: “I told her she might fool me but she couldn’t fool God.”'
      },
      {
        when: 'About 4.00 a.m.',
        chapter: 'Ch. 7',
        event:
          'Gatsby keeps watch outside the Buchanans’ house for any sign of Tom hurting Daisy. Nick looks through the pantry window and sees Tom and Daisy conspiring over cold fried chicken.',
        note: 'Gatsby is the only one who cannot accept that the day has changed everything.'
      }
    ]
  },
  {
    label: 'The Next Day — Gatsby’s Death',
    blurb: 'Chapter 8: from dawn to the pool.',
    entries: [
      {
        when: 'Dawn',
        chapter: 'Ch. 8',
        event:
          'Wilson shows Michaelis the silver dog leash he found and tells him Myrtle “might fool me but she couldn’t fool God,” staring at the Eckleburg billboard.',
        note: 'Michaelis reminds him that it is only an advertisement.'
      },
      {
        when: 'Morning',
        chapter: 'Ch. 8',
        event:
          'Gatsby tells Nick the truth about Louisville in 1917. He will not leave Daisy. Nick calls across the lawn: “They’re a rotten crowd. You’re worth the whole damn bunch put together.”',
        note: 'Gatsby has never used his pool all summer and asks the gardener to wait another day before draining it.'
      },
      {
        when: 'Afternoon',
        chapter: 'Ch. 8',
        event:
          'Wilson walks from the Valley of Ashes to West Egg, shoots Gatsby in the pool, and kills himself on the lawn.',
        note: 'Tom had told Wilson who owned the yellow car.'
      }
    ]
  },
  {
    label: 'Aftermath — Autumn 1922',
    blurb: 'Chapter 9: the calls, the funeral week, and Nick’s last night.',
    entries: [
      {
        when: 'The day after the death',
        chapter: 'Ch. 9',
        event:
          'Nick sends a letter to Meyer Wolfshiem asking him to come out to West Egg. Wolfshiem answers with a letter refusing: “I cannot get mixed up in this thing now.”',
        note: 'No wire comes from Daisy, and no one arrives except more police, photographers and reporters.'
      },
      {
        when: 'That afternoon',
        chapter: 'Ch. 9',
        event:
          'Slagle telephones from Chicago: “Young Parke’s in trouble” — picked up while handing stolen bonds over a drug-store counter.',
        note: 'Nick tells him that Mr. Gatsby is dead. The line goes quiet and then breaks.'
      },
      {
        when: 'The third day',
        chapter: 'Ch. 9',
        event:
          'A telegram from Minnesota brings Henry C. Gatz. He is proud of the mansion, and he shows Nick the 1906 Hopalong Cassidy schedule and a photograph of the house.',
        note: 'He refuses to bury his son in the West: “Jimmy always liked it better down East.”'
      },
      {
        when: 'That night',
        chapter: 'Ch. 9',
        event:
          'Klipspringer calls. He will not come to the funeral — he has a picnic at Greenwich — and he has only called about a pair of tennis shoes he left behind.',
        note: 'Nick hangs up on him.'
      },
      {
        when: 'The morning of the funeral',
        chapter: 'Ch. 9',
        event:
          'Nick goes up to New York and finds Wolfshiem behind the door marked “The Swastika Holding Company.” Wolfshiem refuses to come: “I can’t get mixed up in it.”',
        note: '“Let us learn to show our friendship for a man when he is alive and not after he is dead,” Wolfshiem says.'
      },
      {
        when: 'Three o’clock, then five',
        chapter: 'Ch. 9',
        event:
          'The Lutheran minister waits in the hall; nobody comes. At five the three cars reach the cemetery in the rain, and Owl Eyes is the only old guest at the grave.',
        note: 'Daisy sends no message and no flower. Owl Eyes: “The poor son-of-a-bitch.”'
      },
      {
        when: 'October',
        chapter: 'Ch. 9',
        event:
          'Nick breaks with Jordan Baker, then meets Tom on Fifth Avenue. Tom admits he told Wilson the car was Gatsby’s — he calls Gatsby a coward.',
        note: 'Nick sees Tom and Daisy as careless people who “smashed up things and creatures.”'
      },
      {
        when: 'Nick’s last night',
        chapter: 'Ch. 9',
        event:
          'Nick erases an obscene word from Gatsby’s white steps, walks down to the beach, and thinks of the Dutch sailors and the “fresh, green breast of the new world.”',
        note: '“So we beat on, boats against the current, borne back ceaselessly into the past.”'
      }
    ]
  }
];
