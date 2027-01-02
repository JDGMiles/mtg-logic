// A quiz cartridge. Cells run left to right, then down: A1, B1, C1…
//   img     = file name in the images folder
//   answers = accepted names (capitals, spaces and punctuation are ignored)
//   clue    = the clue. [B4] becomes a link to that square, {U} a mana symbol.
//   given   = true if the card is turned over at the start
loadQuiz({
  title: "Vintage Cube",
  cols: 5,
  rows: 6,
  info: [
    "Apart from the free Island at [A1], every answer appeared in at least one Magic Online Vintage Cube list between October 2023 and February 2024 inclusive.",
    "No card appears more than once.",
    "Adjacent squares (neighbours) share an edge or a corner, including diagonals.",
    "All references to card names and rules text use English Oracle text and are case-insensitive.",
    "For mana production, consider what each land can produce with a single tap before any copying effects."
  ],
  cells: [
    // Row 1
    { img: "lea-288-island.webp", given: true, answers: ["Island"],
      clue: "Every other card in my column is monocoloured and has mana value 2. I can help cast [D3], ‘The Greatest Thief in the Multiverse’." },
    { img: "lea-263-mox-pearl.webp", answers: ["Mox Pearl"],
      clue: "The names of [C3], [C6], and [D4] begin with the same four letters. Kiki-Jiki, Mirror Breaker is not in this quiz." },
    { img: "lea-183-wheel-of-fortune.webp", answers: ["Wheel of Fortune"],
      clue: "[A5] and [D6] are the same colour." },
    { img: "roe-165-splinter-twin.webp", answers: ["Splinter Twin"],
      clue: "City of Traitors is not in this quiz." },
    { img: "tmp-330-wasteland.webp", answers: ["Wasteland"],
      clue: "The only planeswalkers are [C4] and [D3]. One of them is colourless." },
    // Row 2
    { img: "lea-188-channel.webp", answers: ["Channel"],
      clue: "One of my neighbours is a blue instant that was banned in Legacy when this quiz was published. Exactly one card in the grid shares its name with a Magic: The Gathering set." },
    { img: "lea-264-mox-ruby.webp", answers: ["Mox Ruby"],
      clue: "Ignoring [A1], no card type appears twice within a row. [E1] can target only nonbasic lands." },
    { img: "avr-106-griselbrand.webp", answers: ["Griselbrand"],
      clue: "The Aura at [A4] can bring me back from the graveyard. The land in my row and the one directly above it can each destroy an opponent’s land." },
    { img: "lea-47-ancestral-recall.webp", answers: ["Ancestral Recall"],
      clue: "A Mox adjacent to a Power Nine sorcery can cast me." },
    { img: "atq-82a-strip-mine.webp", answers: ["Strip Mine"],
      clue: "[C6] and [D4] are both members of the Power Nine." },
    // Row 3
    { img: "leg-65-mana-drain.webp", answers: ["Mana Drain"],
      clue: "If I counter [C1], my controller adds {C}{C}{C} at the beginning of their next main phase." },
    { img: "lea-232-black-lotus.webp", answers: ["Black Lotus"],
      clue: "Column E contains only lands. None has a coloured mana symbol in its Oracle text. The one in my row has Iraq’s capital in its name." },
    { img: "usg-103-time-spiral.webp", answers: ["Time Spiral"],
      clue: "[D6] can cause a player to gain life." },
    { img: "cns-42-dack-fayden.webp", answers: ["Dack Fayden"],
      clue: "Column B contains only POWER⁹ful zero-mana artifacts. The one in my row can produce three mana of any one colour." },
    { img: "arn-70-bazaar-of-baghdad.webp", answers: ["Bazaar of Baghdad"],
      clue: "Count me as zero. Each land below me taps for one more mana than the land directly above it." },
    // Row 4
    { img: "lea-92-animate-dead.webp", answers: ["Animate Dead"],
      clue: "[D1] and [D5] form a powerful infinite combo. [B2] alone can cast either Figure of Destiny or Wild Cantor." },
    { img: "lea-262-mox-jet.webp", answers: ["Mox Jet"],
      clue: "I cannot be used to help cast [A3]." },
    { img: "frf-1-ugin-the-spirit-dragon.webp", answers: ["Ugin, the Spirit Dragon", "Ugin"],
      clue: "Dark Depths is not in this quiz. Together, [B4], [B5], and [B6] can cast Leovold, Emissary of Trest." },
    { img: "lea-83-time-walk.webp", answers: ["Time Walk"],
      clue: "The card directly below me is a blue 1/4 creature with flash." },
    { img: "gtc-248-thespian-s-stage.webp", answers: ["Thespian's Stage"],
      clue: "On turn one, a Forest and [B5] can cast [A2], letting you produce enough mana to cast Emrakul, the Aeons Torn." },
    // Row 5
    { img: "lea-3-balance.webp", answers: ["Balance"],
      clue: "[D6] is an instant that targets a creature." },
    { img: "lea-261-mox-emerald.webp", answers: ["Mox Emerald"],
      clue: "Casting the card directly to my right requires my colour of mana." },
    { img: "ltc-68-sail-into-the-west.webp", answers: ["Sail into the West"],
      clue: "The word ‘exile’ appears in the Oracle text of both [C3] and [A6]." },
    { img: "nph-33-deceiver-exarch.webp", answers: ["Deceiver Exarch"],
      clue: "★ ★ No clue… BAZINGA! ★ ★" },
    { img: "tmp-315-ancient-tomb.webp", answers: ["Ancient Tomb"],
      clue: "Sail into the West is in this quiz. Row 2 contains exactly two members of the Power Nine." },
    // Row 6
    { img: "thb-161-underworld-breach.webp", answers: ["Underworld Breach"],
      clue: "The name of the card directly above me describes the expansion symbol for Judgment." },
    { img: "lea-265-mox-sapphire.webp", answers: ["Mox Sapphire"],
      clue: "The card directly to my left is a red enchantment." },
    { img: "lea-84-timetwister.webp", answers: ["Timetwister"],
      clue: "[E4] can copy a land not in this quiz to create a lethal threat." },
    { img: "lea-40-swords-to-plowshares.webp", answers: ["Swords to Plowshares", "Swords"],
      clue: "No two cards in column A share a colour." },
    { img: "atq-81-mishra-s-workshop.webp", answers: ["Mishra's Workshop"],
      clue: "Every card in column C has ‘draw seven’ or ‘draws seven’ in its Oracle text. [C2] is a creature." }
  ]
});
