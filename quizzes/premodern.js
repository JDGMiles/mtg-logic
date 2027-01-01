// A quiz cartridge. Cells run left to right, then down: A1, B1, C1…
//   img     = file name in the images folder
//   answers = accepted names (capitals, spaces and punctuation are ignored)
//   clue    = the clue. [B4] becomes a link to that square, {U} a mana symbol.
//   given   = true if the card is turned over at the start
loadQuiz({
  title: "Premodern",
  cols: 5,
  rows: 5,
  info: [
    "Every answer is a Magic card that was legal in Premodern on 1 January 2027. The format covers Fourth Edition (1995) to Scourge (2003), subject to its banned list.",
    "No card appears more than once.",
    "Adjacent squares (neighbours) share an edge or a corner, including diagonals.",
    "All references to card names and rules text use English Oracle text and are case-insensitive.",
    "When comparing animated lands, ignore combat damage and assume their normal power and toughness, no damage marked, and one spell or ability at a time."
  ],
  cells: [
    // Row 1
    { img: "lea-288-island.webp", given: true, answers: ["Island"],
      clue: "Each card in column C has mana value equal to its row number. You may return two of me to their owner’s hand instead of paying [C5]’s mana cost." },
    { img: "ice-213-pyroblast.webp", answers: ["Pyroblast"],
      clue: "If you control one untapped copy of each land in column A, then only one pair of those lands can pay for [C2]." },
    { img: "scg-52-stifle.webp", answers: ["Stifle"],
      clue: "Column A contains only lands. [A2] enters with two counters and [A3] with three." },
    { img: "lea-49-blue-elemental-blast.webp", answers: ["Blue Elemental Blast", "BEB"],
      clue: "One tap of [A2] pays for Sylvan Library in full." },
    { img: "mir-180-goblin-tinkerer.webp", answers: ["Goblin Tinkerer"],
      clue: "[B5] and [D1] can each counter [B1] or [D5], and vice versa. Neither card in a pair can counter the other. “Careful, boss! [D1] kills me!”" },
    // Row 2
    { img: "mmq-319-hickory-woodlot.webp", answers: ["Hickory Woodlot"],
      clue: "Both [A4] and [A5] can become creatures. Each card in column E can kill an animated [A4] but not an animated [A5]." },
    { img: "mir-315-phyrexian-dreadnought.webp", answers: ["Phyrexian Dreadnought"],
      clue: "I can be targeted by the card above me." },
    { img: "lea-54-counterspell.webp", answers: ["Counterspell"],
      clue: "[C4] does not have flashback. The card directly to my right has defender." },
    { img: "mir-253-wall-of-roots.webp", answers: ["Wall of Roots"],
      clue: "While your opponent has the card below me in play, casting your own copy costs you {2} more!" },
    { img: "ons-275-naturalize.webp", answers: ["Naturalize"],
      clue: "" },
    // Row 3
    { img: "wth-164-gemstone-mine.webp", answers: ["Gemstone Mine"],
      clue: "[E1] is the only Goblin in the grid and has a tap ability that can destroy artifacts. Every card in column D has a three-word name." },
    { img: "jud-62-cabal-therapy.webp", answers: ["Cabal Therapy"],
      clue: "If you Swords to Plowshares the card above me, its controller will gain 12 life." },
    { img: "exo-35-forbid.webp", answers: ["Forbid"],
      clue: "Two copies of [D2] can supply the mana to turn [A5] into a creature." },
    { img: "wth-7-aura-of-silence.webp", answers: ["Aura of Silence"],
      clue: "My Oracle text includes the entire Oracle text of the card directly below me." },
    { img: "lea-18-disenchant.webp", answers: ["Disenchant"],
      clue: "" },
    // Row 4
    { img: "atq-80a-mishra-s-factory.webp", answers: ["Mishra's Factory"],
      clue: "[E2] and [E3] have identical Oracle text. Either [D3] or [D4] can target itself for destruction. In each case the ability fails to resolve." },
    { img: "pls-116-meddling-mage.webp", answers: ["Meddling Mage"],
      clue: "[C2] and [C3] can counter each other. The word ‘Ape’ appears in [A5]’s Oracle text." },
    { img: "vis-35-inspiration.webp", answers: ["Inspiration"],
      clue: "[E5] is red." },
    { img: "nem-18-seal-of-cleansing.webp", answers: ["Seal of Cleansing"],
      clue: "[E5] is a creature." },
    { img: "ody-193-firebolt.webp", answers: ["Firebolt"],
      clue: "[C3] has buyback. Name [B3] with [B4] and no one can cast [B3]. Name [B4] with [B3] and the target player discards every copy of [B4]." },
    // Row 5
    { img: "ulg-143-treetop-village.webp", answers: ["Treetop Village"],
      clue: "[C2] is not a creature. [C4] and [C5] draw the same number of cards as they resolve." },
    { img: "ice-72-hydroblast.webp", answers: ["Hydroblast"],
      clue: "[E4] has flashback {4}{R}. The card directly above me is a creature." },
    { img: "mmq-82-gush.webp", answers: ["Gush"],
      clue: "Cards in my column are monoblue. [C1] interacts well with shrimps, storms, and fetchlands." },
    { img: "lea-169-red-elemental-blast.webp", answers: ["Red Elemental Blast", "REB"],
      clue: "[E5] has mana value 1." },
    { img: "tor-100-grim-lavamancer.webp", answers: ["Grim Lavamancer"],
      clue: "[A5] and [A4] together can cast [E2], but not [E3]." }
  ]
});
