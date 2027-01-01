// A quiz cartridge. Cells run left to right, then down: A1, B1, C1…
//   img     = file name in the images folder
//   answers = accepted names (capitals, spaces and punctuation are ignored)
//   clue    = the clue. [B4] becomes a link to that square, {U} a mana symbol.
//   given   = true if the card is turned over at the start
loadQuiz({
  title: "Lands",
  cols: 5,
  rows: 5,
  info: [
    "Every answer is a Magic card with the card type ‘land’.",
    "The card pool includes all paper cards released up to and including Wilds of Eldraine (September 2023). Silver-bordered and acorn cards are excluded.",
    "No card appears more than once.",
    "Adjacent squares (neighbours) share an edge or a corner, including diagonals.",
    "All references to card names and rules text use English Oracle text and are case-insensitive."
  ],
  cells: [
    // Row 1
    { img: "lea-288-island.webp", given: true, answers: ["Island"],
      clue: "There are no double-faced cards. [E5] is a creature." },
    { img: "leb-287-volcanic-island.webp", answers: ["Volcanic Island"],
      clue: "[C4] taps for exactly the colours of mana that the cards adjacent to it can produce between them." },
    { img: "rav-286-watery-grave.webp", answers: ["Watery Grave"],
      clue: "The land directly below me can deal damage to any target when another land in its row enters under your control." },
    { img: "neo-271-otawara-soaring-city.webp", answers: ["Otawara, Soaring City", "Otawara"],
      clue: "I am adjacent to the only other card with a three-word name. When [B2] enters the battlefield, it exiles target player’s graveyard." },
    { img: "atq-85a-urza-s-tower.webp", answers: ["Urza's Tower"],
      clue: "Aside from me, all lands in my row tap for blue mana. Column A contains the five basic lands from Alpha." },
    // Row 2
    { img: "lea-292-mountain.webp", answers: ["Mountain"],
      clue: "Together, [B1] and [C1] can cast Terminate." },
    { img: "wwk-132-bojuka-bog.webp", answers: ["Bojuka Bog"],
      clue: "One neighbour can fetch every land with a basic land type in that neighbour’s own row or column. [D4] has no activated or mana abilities on the battlefield." },
    { img: "zen-228-valakut-the-molten-pinnacle.webp", answers: ["Valakut, the Molten Pinnacle", "Valakut"],
      clue: "Forest, the land directly above it, and the land directly to its right can cast Leovold, Emissary of Trest." },
    { img: "ths-223-nykthos-shrine-to-nyx.webp", answers: ["Nykthos, Shrine to Nyx", "Nykthos"],
      clue: "[B4] can be sacrificed to draw a card." },
    { img: "atq-84a-urza-s-power-plant.webp", answers: ["Urza's Power Plant"],
      clue: "The leftmost land in my row can, by itself, cast either Figure of Destiny or Wild Cantor." },
    // Row 3
    { img: "lea-286-plains.webp", answers: ["Plains"],
      clue: "[D3] can produce only white mana." },
    { img: "ons-316-flooded-strand.webp", answers: ["Flooded Strand"],
      clue: "A card in row 5 has the word ‘Ape’ in its Oracle text." },
    { img: "con-143-reliquary-tower.webp", answers: ["Reliquary Tower"],
      clue: "There are no snow cards. [E1] shares a word with me. [B1] and [B5] are on the Reserved List and share a basic land type." },
    { img: "leg-303-karakas.webp", answers: ["Karakas"],
      clue: "" },
    { img: "atq-83a-urza-s-mine.webp", answers: ["Urza's Mine"],
      clue: "[C1] was printed in the original Ravnica block and cannot cast Lightning Bolt." },
    // Row 4
    { img: "lea-290-swamp.webp", answers: ["Swamp"],
      clue: "Nykthos, Shrine to Nyx is adjacent to exactly three lands with ‘Urza’ in their names." },
    { img: "fut-177-horizon-canopy.webp", answers: ["Horizon Canopy"],
      clue: "A card in the grid has ‘return target legendary creature’ in its Oracle text." },
    { img: "snc-257-spara-s-headquarters.webp", answers: ["Spara's Headquarters"],
      clue: "" },
    { img: "leg-307-the-tabernacle-at-pendrell-vale.webp", answers: ["The Tabernacle at Pendrell Vale", "Tabernacle", "The Tabernacle", "Tabernacle at Pendrell Vale"],
      clue: "The land below me can produce arbitrarily large amounts of mana. It first appeared in the set named by [E4]." },
    { img: "mh2-259-urza-s-saga.webp", answers: ["Urza's Saga"],
      clue: "All lands in row 5 tap for green mana. [C3] gives its controller no maximum hand size." },
    // Row 5
    { img: "lea-294-forest.webp", answers: ["Forest"],
      clue: "All lands in column D are legendary. [D1] has an activated ability whose mana component is {3}{U}." },
    { img: "lea-283-tropical-island.webp", answers: ["Tropical Island"],
      clue: "No card in my column was printed in Modern Horizons." },
    { img: "ulg-143-treetop-village.webp", answers: ["Treetop Village"],
      clue: "A card above me has cycling." },
    { img: "usg-321-gaea-s-cradle.webp", answers: ["Gaea's Cradle"],
      clue: "Only [B3], [B4], and [C1] let you pay life. There are no factories or workshops." },
    { img: "fut-174-dryad-arbor.webp", answers: ["Dryad Arbor"],
      clue: "Aside from me, every land in column E has ‘Urza’ in its name. Directly above me is an enchantment." }
  ]
});
