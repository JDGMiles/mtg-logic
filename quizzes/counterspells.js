// A quiz cartridge. Cells run left to right, then down: A1, B1, C1…
//   img     = file name in the images folder
//   answers = accepted names (capitals, spaces and punctuation are ignored)
//   clue    = the clue. [B4] becomes a link to that square, {U} a mana symbol.
//   given   = true if the card is turned over at the start
loadQuiz({
  title: "Counterspells",
  cols: 5,
  rows: 5,
  info: [
    "[A1] is a free Island. Every other answer is an instant or creature that can counter a spell. No card appears twice.",
    "Use paper cards released before 2027. Un-cards don’t count.",
    "‘Me’ is the card in that square, and ‘you’ is you, the player.",
    "Clues use current Oracle text. Nothing is going on except what the clue describes.",
    "‘Can counter’ still applies if the spell’s controller could pay to save it."
  ],
  cells: [
    // Row 1
    { img: "lea-288-island.webp", given: true, answers: ["Island"],
      clue: "Two of me can cast the card on my right, which simply says ‘Counter target spell.’ To cast [E5] without spending any mana, pay 1 life and exile a blue card from your hand." },
    { img: "lea-54-counterspell.webp", answers: ["Counterspell"],
      clue: "If your opponent aims me at your Wrath of God, counter the Wrath yourself with [B4]. You’ll get it back and draw a card." },
    { img: "cmd-46-flusterstorm.webp", answers: ["Flusterstorm"],
      clue: "Alone on the battlefield, [D4] can counter me but not [B1]." },
    { img: "ths-65-swan-song.webp", answers: ["Swan Song"],
      clue: "[A5] can counter me. You can also cast it on a Forest, but nothing will happen." },
    { img: "zen-67-spell-pierce.webp", answers: ["Spell Pierce"],
      clue: "Like me, [A2] can save your Tarmogoyf from Swords to Plowshares for one mana." },
    // Row 2
    { img: "leg-175-avoid-fate.webp", answers: ["Avoid Fate"],
      clue: "Unlike me, [C5] can target any spell. That spell’s controller can pay to save it." },
    { img: "usg-93-rewind.webp", answers: ["Rewind"],
      clue: "If you try to counter me with [B1], your opponent can spend just {U} on [C1] in response, and you’ll need {4} to save [B1]." },
    { img: "all-22a-arcane-denial.webp", answers: ["Arcane Denial"],
      clue: "If your opponent counters me with [D1], at least you’ll get a Bird token. For {U}{U}, [E3] can counter your opponent’s Karn Liberated and pay for your own next turn." },
    { img: "dis-33-spell-snare.webp", answers: ["Spell Snare"],
      clue: "The four spells in column A are four different colours. [A2]’s name tells you to dodge your destiny." },
    { img: "leg-58-force-spike.webp", answers: ["Force Spike"],
      clue: "To save a spell from me, you pay {1}. To save it from [C3], you pay {3}. For the card above me, it’s exactly between the two." },
    // Row 3
    { img: "plc-25-mana-tithe.webp", answers: ["Mana Tithe"],
      clue: "Unlike me, [E1] can’t counter creature spells." },
    { img: "apc-112-mystic-snake.webp", answers: ["Mystic Snake"],
      clue: "[D5] can counter your opponent’s Rancor and return their Treetop Village to hand, even if it isn’t a creature." },
    { img: "sth-36-mana-leak.webp", answers: ["Mana Leak"],
      clue: "Every name in my row starts with the same letter. The creature on my left has flash, and can counter your opponent’s Overrun." },
    { img: "nph-38-mental-misstep.webp", answers: ["Mental Misstep"],
      clue: "Every name in my column is two words with matching initials. The card on my left costs {1}{U} and reads ‘Counter target spell unless its controller pays {3}.’" },
    { img: "leg-65-mana-drain.webp", answers: ["Mana Drain"],
      clue: "After the first two, each mana value in my column is the sum of the two above it. If you’re on 1 life, you can counter a Lightning Bolt with the card below me, take another, and still be on 1." },
    // Row 4
    { img: "fut-42-pact-of-negation.webp", answers: ["Pact of Negation"],
      clue: "[A3] and [E2] cost one mana each and have identical rules text." },
    { img: "rav-63-remand.webp", answers: ["Remand"],
      clue: "Like me, [C2] can be worth aiming at your own spells. If you counter your own Ornithopter with it, you can draw three cards next turn." },
    { img: "nem-30-daze.webp", answers: ["Daze"],
      clue: "For {U}, [D2] can counter either me or [D4]." },
    { img: "lrw-89-spellstutter-sprite.webp", answers: ["Spellstutter Sprite"],
      clue: "My fellow Faerie Wizard at [B5] can counter two Wraths of God. It’s back from the graveyard before the first one is even countered!" },
    { img: "inv-226-absorb.webp", answers: ["Absorb"],
      clue: "If you tap out to cast me, you can still cast [C4] by returning an Island to your hand." },
    // Row 5
    { img: "ice-213-pyroblast.webp", answers: ["Pyroblast"],
      clue: "I can counter the card above me, even though there’s no blue at all in its mana cost." },
    { img: "eve-22-glen-elendra-archmage.webp", answers: ["Glen Elendra Archmage"],
      clue: "If you discard the card on my right to Wild Mongrel, you can still cast it." },
    { img: "tor-33-circular-logic.webp", answers: ["Circular Logic"],
      clue: "For a clue to this square, see [C5]." },
    { img: "lrw-56-cryptic-command.webp", answers: ["Cryptic Command"],
      clue: "With only four Islands, you can spend four mana on me and four on [B2] in the same turn." },
    { img: "all-28-force-of-will.webp", answers: ["Force of Will", "FoW"],
      clue: "Like me, [D3] can be cast without spending any mana. Pay 2 life, and it can counter your opponent’s turn-one Aether Vial." }
  ]
});
