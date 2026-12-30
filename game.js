// --------------------
// WORD DATA
// --------------------
const wordSets = {
  controlled_or: [
    { word: "fort", parts: ["f", "or", "t"], image: "zimages/controlledr_or/fort" },
    { word: "porch", parts: ["p", "or", "ch"], image: "zimages/controlledr_or/porch" },
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/controlledr_or/short" },
    { word: "sport", parts: ["sp", "or", "t"], image: "zimages/controlledr_or/sport" },
    { word: "stork", parts: ["st", "or", "k"], image: "zimages/controlledr_or/stork" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/controlledr_or/storm" },
    { word: "sword", parts: ["s", "w", "or", "d"], image: "zimages/controlledr_or/sword" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/controlledr_or/thorn" },

    // -------------------------
    // ⭐ NEW WORDS — OR
    // -------------------------
    { word: "corn", parts: ["c", "or", "n"], image: "zimages/controlledr_or/corn" },              // new word
    { word: "fork", parts: ["f", "or", "k"], image: "zimages/controlledr_or/fork" },              // new word
    { word: "horn", parts: ["h", "or", "n"], image: "zimages/controlledr_or/horn" },              // new word
    { word: "north", parts: ["n", "or", "th"], image: "zimages/controlledr_or/north" },          // new word
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/controlledr_or/torch" },          // new word
    { word: "torn", parts: ["t", "or", "n"], image: "zimages/controlledr_or/torn" },              // new word
    { word: "worn", parts: ["w", "or", "n"], image: "zimages/controlledr_or/worn" },              // new word
    { word: "pork", parts: ["p", "or", "k"], image: "zimages/controlledr_or/pork" },              // new word
    { word: "cord", parts: ["c", "or", "d"], image: "zimages/controlledr_or/cord" },              // new word
    { word: "sort", parts: ["s", "or", "t"], image: "zimages/controlledr_or/sort" },              // new word
    { word: "snort", parts: ["sn", "or", "t"], image: "zimages/controlledr_or/snort" },          // new word
    { word: "stormy", parts: ["st", "or", "m", "y"], image: "zimages/controlledr_or/stormy" },   // new word

    // -------------------------
    // ⭐ EXTRA NEW WORDS — OR
    // -------------------------
    { word: "born", parts: ["b", "or", "n"], image: "zimages/controlledr_or/born" }, // new word
    { word: "form", parts: ["f", "or", "m"], image: "zimages/controlledr_or/form" }, // new word
    { word: "story", parts: ["st", "or", "y"], image: "zimages/controlledr_or/story" }, // new word
    { word: "store", parts: ["st", "or", "e"], image: "zimages/controlledr_or/store" }, // new word
    { word: "more", parts: ["m", "or", "e"], image: "zimages/controlledr_or/more" }, // new word
    { word: "ignore", parts: ["i", "g", "n", "or", "e"], image: "zimages/controlledr_or/ignore" }, // new word
    { word: "explore", parts: ["e", "x", "pl", "or", "e"], image: "zimages/controlledr_or/explore" }, // new word
    { word: "score", parts: ["sc", "or", "e"], image: "zimages/controlledr_or/score" }, // new word
    { word: "adore", parts: ["a", "d", "or", "e"], image: "zimages/controlledr_or/adore" } // new word
  ],

  controlled_ir: [
    { word: "dirt", parts: ["d", "ir", "t"], image: "zimages/controlledr_ir/dirt" },
    { word: "first", parts: ["f", "ir", "s", "t"], image: "zimages/controlledr_ir/first" },
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/controlledr_ir/shirt" },
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/controlledr_ir/skirt" },
    { word: "stir", parts: ["s", "t", "ir"], image: "zimages/controlledr_ir/stir" },
    { word: "third", parts: ["th", "ir", "d"], image: "zimages/controlledr_ir/third" },
    { word: "twirl", parts: ["tw", "ir", "l"], image: "zimages/controlledr_ir/twirl" },
    { word: "squirt", parts: ["squ", "ir", "t"], image: "zimages/controlledr_ir/squirt" },

    // -------------------------
    // ⭐ NEW WORDS — IR
    // -------------------------
    { word: "bird", parts: ["b", "ir", "d"], image: "zimages/controlledr_ir/bird" },              // new word
    { word: "girl", parts: ["g", "ir", "l"], image: "zimages/controlledr_ir/girl" },              // new word
    { word: "firm", parts: ["f", "ir", "m"], image: "zimages/controlledr_ir/firm" },              // new word
    { word: "chirp", parts: ["ch", "ir", "p"], image: "zimages/controlledr_ir/chirp" },          // new word
    { word: "birth", parts: ["b", "ir", "th"], image: "zimages/controlledr_ir/birth" },          // new word
    { word: "circle", parts: ["c", "ir", "c", "l", "e"], image: "zimages/controlledr_ir/circle" },   // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" },      // new word
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/controlledr_ir/thirst" },       // new word
    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/controlledr_ir/swirl" },          // new word
    { word: "thirty", parts: ["th", "ir", "t", "y"], image: "zimages/controlledr_ir/thirty" }, // new word
    { word: "dirty", parts: ["d", "ir", "t", "y"], image: "zimages/controlledr_ir/dirty" } // new word
  ],


  // --------------------
  // CONTROLLED R — AR
  // --------------------
  controlled_ar: [
    { word: "car", parts: ["c", "ar"], image: "zimages/controlledr_ar/car" },
    { word: "jar", parts: ["j", "ar"], image: "zimages/controlledr_ar/jar" },
    { word: "star", parts: ["st", "ar"], image: "zimages/controlledr_ar/star" },
    { word: "bar", parts: ["b", "ar"], image: "zimages/controlledr_ar/bar" },
    { word: "far", parts: ["f", "ar"], image: "zimages/controlledr_ar/far" },
    { word: "arm", parts: ["ar", "m"], image: "zimages/controlledr_ar/arm" },
    { word: "art", parts: ["ar", "t"], image: "zimages/controlledr_ar/art" },
    { word: "cart", parts: ["c", "ar", "t"], image: "zimages/controlledr_ar/cart" },
    { word: "card", parts: ["c", "ar", "d"], image: "zimages/controlledr_ar/card" },
    { word: "yard", parts: ["y", "ar", "d"], image: "zimages/controlledr_ar/yard" },
    { word: "hard", parts: ["h", "ar", "d"], image: "zimages/controlledr_ar/hard" },
    { word: "park", parts: ["p", "ar", "k"], image: "zimages/controlledr_ar/park" },
    { word: "dark", parts: ["d", "ar", "k"], image: "zimages/controlledr_ar/dark" },
    { word: "bark", parts: ["b", "ar", "k"], image: "zimages/controlledr_ar/bark" },
    { word: "shark", parts: ["sh", "ar", "k"], image: "zimages/controlledr_ar/shark" },
    { word: "spark", parts: ["sp", "ar", "k"], image: "zimages/controlledr_ar/spark" },
    { word: "farm", parts: ["f", "ar", "m"], image: "zimages/controlledr_ar/farm" },
    { word: "harp", parts: ["h", "ar", "p"], image: "zimages/controlledr_ar/harp" },
    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/controlledr_ar/sharp" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/controlledr_ar/scarf" },
    { word: "barn", parts: ["b", "ar", "n"], image: "zimages/controlledr_ar/barn" },
    { word: "yarn", parts: ["y", "ar", "n"], image: "zimages/controlledr_ar/yarn" },
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/controlledr_ar/chart" },
    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/controlledr_ar/smart" },
    { word: "start", parts: ["st", "ar", "t"], image: "zimages/controlledr_ar/start" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/controlledr_ar/march" },
    { word: "arch", parts: ["ar", "ch"], image: "zimages/controlledr_ar/arch" },
    { word: "tart", parts: ["t", "ar", "t"], image: "zimages/controlledr_ar/tart" }
  ],

  // --------------------
  // CONTROLLED R — ER
  // --------------------
  controlled_er: [
    { word: "her", parts: ["h", "er"], image: "zimages/controlledr_er/her" },
    { word: "fern", parts: ["f", "er", "n"], image: "zimages/controlledr_er/fern" },
    { word: "herd", parts: ["h", "er", "d"], image: "zimages/controlledr_er/herd" },
    { word: "perch", parts: ["p", "er", "ch"], image: "zimages/controlledr_er/perch" },
    { word: "verb", parts: ["v", "er", "b"], image: "zimages/controlledr_er/verb" },
    { word: "stern", parts: ["st", "er", "n"], image: "zimages/controlledr_er/stern" },
    { word: "clerk", parts: ["cl", "er", "k"], image: "zimages/controlledr_er/clerk" },
    { word: "germ", parts: ["g", "er", "m"], image: "zimages/controlledr_er/germ" },
    { word: "term", parts: ["t", "er", "m"], image: "zimages/controlledr_er/term" },
    { word: "serve", parts: ["s", "er", "v", "e"], image: "zimages/controlledr_er/serve" },
    { word: "nerve", parts: ["n", "er", "v", "e"], image: "zimages/controlledr_er/nerve" },
    { word: "swerve", parts: ["sw", "er", "v", "e"], image: "zimages/controlledr_er/swerve" },
    { word: "tiger", parts: ["t", "i", "g", "er"], image: "zimages/controlledr_er/tiger" },
    { word: "letter", parts: ["l", "e", "tt", "er"], image: "zimages/controlledr_er/letter" },
    { word: "butter", parts: ["b", "u", "tt", "er"], image: "zimages/controlledr_er/butter" },
    { word: "ladder", parts: ["l", "a", "dd", "er"], image: "zimages/controlledr_er/ladder" },
    { word: "hammer", parts: ["h", "a", "mm", "er"], image: "zimages/controlledr_er/hammer" },
    { word: "river", parts: ["r", "i", "v", "er"], image: "zimages/controlledr_er/river" },
    { word: "sister", parts: ["s", "i", "s", "t", "er"], image: "zimages/controlledr_er/sister" },
    { word: "winter", parts: ["w", "i", "n", "t", "er"], image: "zimages/controlledr_er/winter" },
    { word: "spider", parts: ["sp", "i", "d", "er"], image: "zimages/controlledr_er/spider" },
    { word: "flower", parts: ["fl", "ow", "er"], image: "zimages/controlledr_er/flower" },
    { word: "dinner", parts: ["d", "i", "nn", "er"], image: "zimages/controlledr_er/dinner" },
    { word: "number", parts: ["n", "u", "m", "b", "er"], image: "zimages/controlledr_er/number" },
    { word: "silver", parts: ["s", "i", "l", "v", "er"], image: "zimages/controlledr_er/silver" },
    { word: "zipper", parts: ["z", "i", "pp", "er"], image: "zimages/controlledr_er/zipper" },
    { word: "monster", parts: ["m", "o", "n", "st", "er"], image: "zimages/controlledr_er/monster" },
    { word: "finger", parts: ["f", "i", "ng", "er"], image: "zimages/controlledr_er/finger" }
  ],

  // --------------------
  // CONTROLLED R — UR
  // --------------------
  controlled_ur: [
    { word: "fur", parts: ["f", "ur"], image: "zimages/controlledr_ur/fur" },
    { word: "burn", parts: ["b", "ur", "n"], image: "zimages/controlledr_ur/burn" },
    { word: "turn", parts: ["t", "ur", "n"], image: "zimages/controlledr_ur/turn" },
    { word: "hurt", parts: ["h", "ur", "t"], image: "zimages/controlledr_ur/hurt" },
    { word: "curl", parts: ["c", "ur", "l"], image: "zimages/controlledr_ur/curl" },
    { word: "surf", parts: ["s", "ur", "f"], image: "zimages/controlledr_ur/surf" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/controlledr_ur/church" },
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/controlledr_ur/churn" },
    { word: "burp", parts: ["b", "ur", "p"], image: "zimages/controlledr_ur/burp" },
    { word: "purr", parts: ["p", "ur", "r"], image: "zimages/controlledr_ur/purr" },
    { word: "purse", parts: ["p", "ur", "s", "e"], image: "zimages/controlledr_ur/purse" },
    { word: "nurse", parts: ["n", "ur", "s", "e"], image: "zimages/controlledr_ur/nurse" },
    { word: "curve", parts: ["c", "ur", "v", "e"], image: "zimages/controlledr_ur/curve" },
    { word: "blur", parts: ["bl", "ur"], image: "zimages/controlledr_ur/blur" },
    { word: "curb", parts: ["c", "ur", "b"], image: "zimages/controlledr_ur/curb" },
    { word: "turtle", parts: ["t", "ur", "t", "l", "e"], image: "zimages/controlledr_ur/turtle" },
    { word: "purple", parts: ["p", "ur", "p", "l", "e"], image: "zimages/controlledr_ur/purple" },
    { word: "burger", parts: ["b", "ur", "g", "er"], image: "zimages/controlledr_ur/burger" },
    { word: "turkey", parts: ["t", "ur", "k", "ey"], image: "zimages/controlledr_ur/turkey" },
    { word: "turf", parts: ["t", "ur", "f"], image: "zimages/controlledr_ur/turf" },
    { word: "burst", parts: ["b", "ur", "s", "t"], image: "zimages/controlledr_ur/burst" },
    { word: "slurp", parts: ["sl", "ur", "p"], image: "zimages/controlledr_ur/slurp" },
    { word: "hurdle", parts: ["h", "ur", "d", "l", "e"], image: "zimages/controlledr_ur/hurdle" },
    { word: "return", parts: ["r", "e", "t", "ur", "n"], image: "zimages/controlledr_ur/return" },
    { word: "curly", parts: ["c", "ur", "l", "y"], image: "zimages/controlledr_ur/curly" },
    { word: "turnip", parts: ["t", "ur", "n", "i", "p"], image: "zimages/controlledr_ur/turnip" }
  ],


  // --------------------
  // LONG VOWELS
  // --------------------
  longvowels_a: [
    { word: "brake", parts: ["br", "a", "k", "e"], image: "zimages/longvowels/a_brake" },
    { word: "cape", parts: ["c", "a", "p", "e"], image: "zimages/longvowels/a_cape" },
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/longvowels/a_chase" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/longvowels/a_crate" },
    { word: "grade", parts: ["gr", "a", "d", "e"], image: "zimages/longvowels/a_grade" },
    { word: "lame", parts: ["l", "a", "m", "e"], image: "zimages/longvowels/a_lame" },
    { word: "mane", parts: ["m", "a", "n", "e"], image: "zimages/longvowels/a_mane" },
    { word: "pane", parts: ["p", "a", "n", "e"], image: "zimages/longvowels/a_pane" },
    { word: "paste", parts: ["p", "a", "s", "t", "e"], image: "zimages/longvowels/a_paste" },
    { word: "save", parts: ["s", "a", "v", "e"], image: "zimages/longvowels/a_save" },
    { word: "tape", parts: ["t", "a", "p", "e"], image: "zimages/longvowels/a_tape" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — A
    // -------------------------
    { word: "grape", parts: ["gr", "a", "p", "e"], image: "zimages/longvowels/a_grape" }, // new word
    { word: "shape", parts: ["sh", "a", "p", "e"], image: "zimages/longvowels/a_shape" }, // new word
    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/longvowels/a_scale" }, // new word
    { word: "plane", parts: ["pl", "a", "n", "e"], image: "zimages/longvowels/a_plane" } // new word
  ],


  // --------------------
  // LONG VOWEL — E  (e_e, open e, ee, ea)  — max 5 sounds
  // --------------------
  longvowels_e: [
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/longvowels/e_these" },
    { word: "theme", parts: ["th", "e", "m", "e"], image: "zimages/longvowels/e_theme" },
    { word: "scene", parts: ["sc", "e", "n", "e"], image: "zimages/longvowels/e_scene" },
    { word: "me", parts: ["m", "e"], image: "zimages/longvowels/e_me" },
    { word: "he", parts: ["h", "e"], image: "zimages/longvowels/e_he" },
    { word: "we", parts: ["w", "e"], image: "zimages/longvowels/e_we" },
    { word: "she", parts: ["sh", "e"], image: "zimages/longvowels/e_she" },
    { word: "bee", parts: ["b", "ee"], image: "zimages/longvowels/e_bee" },
    { word: "tree", parts: ["tr", "ee"], image: "zimages/longvowels/e_tree" },
    { word: "feet", parts: ["f", "ee", "t"], image: "zimages/longvowels/e_feet" },
    { word: "seed", parts: ["s", "ee", "d"], image: "zimages/longvowels/e_seed" },
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/longvowels/e_sheep" },
    { word: "green", parts: ["gr", "ee", "n"], image: "zimages/longvowels/e_green" },
    { word: "queen", parts: ["qu", "ee", "n"], image: "zimages/longvowels/e_queen" },
    { word: "wheel", parts: ["wh", "ee", "l"], image: "zimages/longvowels/e_wheel" },
    { word: "teeth", parts: ["t", "ee", "th"], image: "zimages/longvowels/e_teeth" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/longvowels/e_cheese" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/longvowels/e_sleep" },
    { word: "leaf", parts: ["l", "ea", "f"], image: "zimages/longvowels/e_leaf" },
    { word: "seal", parts: ["s", "ea", "l"], image: "zimages/longvowels/e_seal" },
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/longvowels/e_beach" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/longvowels/e_peach" },
    { word: "eat", parts: ["ea", "t"], image: "zimages/longvowels/e_eat" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/longvowels/e_sweet" },
    { word: "meat", parts: ["m", "ea", "t"], image: "zimages/longvowels/e_meat" },
    { word: "sea", parts: ["s", "ea"], image: "zimages/longvowels/e_sea" },
    { word: "team", parts: ["t", "ea", "m"], image: "zimages/longvowels/e_team" },
    { word: "dream", parts: ["dr", "ea", "m"], image: "zimages/longvowels/e_dream" }
  ],

  longvowels_i: [
    { word: "bride", parts: ["br", "i", "d", "e"], image: "zimages/longvowels/i_bride" },
    { word: "pine", parts: ["p", "i", "n", "e"], image: "zimages/longvowels/i_pine" },
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/longvowels/i_shine" },
    { word: "spine", parts: ["sp", "i", "n", "e"], image: "zimages/longvowels/i_spine" },
    { word: "stripe", parts: ["str", "i", "p", "e"], image: "zimages/longvowels/i_stripe" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — I
    // -------------------------
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/longvowels/i_slide" }, // new word
    { word: "smile", parts: ["sm", "i", "l", "e"], image: "zimages/longvowels/i_smile" }, // new word
    { word: "while", parts: ["wh", "i", "l", "e"], image: "zimages/longvowels/i_while" }, // new word
    { word: "bribe", parts: ["br", "i", "b", "e"], image: "zimages/longvowels/i_bribe" } // new word
  ],


  longvowels_o: [
    { word: "choke", parts: ["ch", "o", "k", "e"], image: "zimages/longvowels/o_choke" },
    { word: "dome", parts: ["d", "o", "m", "e"], image: "zimages/longvowels/o_dome" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/longvowels/o_globe" },
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/longvowels/o_smoke" },
    { word: "stove", parts: ["st", "o", "v", "e"], image: "zimages/longvowels/o_stove" },

    // -------------------------
    // ⭐ EXTRA NEW WORDS — O
    // -------------------------
    { word: "rope", parts: ["r", "o", "p", "e"], image: "zimages/longvowels/o_rope" }, // new word
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/longvowels/o_stone" }, // new word
    { word: "phone", parts: ["ph", "o", "n", "e"], image: "zimages/longvowels/o_phone" }, // new word
    { word: "throne", parts: ["thr", "o", "n", "e"], image: "zimages/longvowels/o_throne" } // new word
  ],


  longvowels_u: [
    { word: "dune", parts: ["d", "u", "n", "e"], image: "zimages/longvowels/u_dune" },
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/longvowels/u_flute" },
    { word: "mule", parts: ["m", "u", "l", "e"], image: "zimages/longvowels/u_mule" },
    { word: "mute", parts: ["m", "u", "t", "e"], image: "zimages/longvowels/u_mute" },
    { word: "plume", parts: ["pl", "u", "m", "e"], image: "zimages/longvowels/u_plume" },
    { word: "prune", parts: ["pr", "u", "n", "e"], image: "zimages/longvowels/u_prune" },
    { word: "tune", parts: ["t", "u", "n", "e"], image: "zimages/longvowels/u_tune" },
    
    // -------------------------
    // ⭐ EXTRA NEW WORDS — U
    // -------------------------
    { word: "cube", parts: ["c", "u", "b", "e"], image: "zimages/longvowels/u_cube" }, // new word
    { word: "cute", parts: ["c", "u", "t", "e"], image: "zimages/longvowels/u_cute" }, // new word
    { word: "huge", parts: ["h", "u", "g", "e"], image: "zimages/longvowels/u_huge" }, // new word
    { word: "rude", parts: ["r", "u", "d", "e"], image: "zimages/longvowels/u_rude" } // new word
  ],



  // --------------------
  // CONSONANT BLEND L
  // --------------------
  consonantblend_l: [
    { word: "blimp", parts: ["bl", "i", "m", "p"], image: "zimages/consonantblend_l/blimp" },
    { word: "clam", parts: ["cl", "a", "m"], image: "zimages/consonantblend_l/clam" },
    { word: "clap", parts: ["cl", "a", "p"], image: "zimages/consonantblend_l/clap" },
    { word: "clock", parts: ["cl", "o", "ck"], image: "zimages/consonantblend_l/clock" },
    { word: "flag", parts: ["fl", "a", "g"], image: "zimages/consonantblend_l/flag" },
    { word: "flame", parts: ["fl", "a", "m", "e"], image: "zimages/consonantblend_l/flame" },
    { word: "flap", parts: ["fl", "a", "p"], image: "zimages/consonantblend_l/flap" },
    { word: "floss", parts: ["fl", "o", "ss"], image: "zimages/consonantblend_l/floss" },
    { word: "glad", parts: ["gl", "a", "d"], image: "zimages/consonantblend_l/glad" },
    { word: "glass", parts: ["gl", "a", "ss"], image: "zimages/consonantblend_l/glass" },
    { word: "globe", parts: ["gl", "o", "b", "e"], image: "zimages/consonantblend_l/globe" },
    { word: "plug", parts: ["pl", "u", "g"], image: "zimages/consonantblend_l/plug" },
    { word: "sled", parts: ["sl", "e", "d"], image: "zimages/consonantblend_l/sled" },
    { word: "sleep", parts: ["sl", "ee", "p"], image: "zimages/consonantblend_l/sleep" },
    { word: "sleeve", parts: ["sl", "ee", "v", "e"], image: "zimages/consonantblend_l/sleeve" },
    { word: "slide", parts: ["sl", "i", "d", "e"], image: "zimages/consonantblend_l/slide" },
    { word: "slime", parts: ["sl", "i", "m", "e"], image: "zimages/consonantblend_l/slime" },


    { word: "black", parts: ["bl", "a", "ck"], image: "zimages/consonantblend_l/black" }, // new
    { word: "blast", parts: ["bl", "a", "s", "t"], image: "zimages/consonantblend_l/blast" }, // new
    { word: "blend", parts: ["bl", "e", "n", "d"], image: "zimages/consonantblend_l/blend" }, // new
    { word: "blink", parts: ["bl", "i", "n", "k"], image: "zimages/consonantblend_l/blink" }, // new
    { word: "block", parts: ["bl", "o", "ck"], image: "zimages/consonantblend_l/block" }, // new
    { word: "blaze", parts: ["bl", "a", "z", "e"], image: "zimages/consonantblend_l/blaze" }, // new

    { word: "cliff", parts: ["cl", "i", "ff"], image: "zimages/consonantblend_l/cliff" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/consonantblend_l/cling" }, // new
    { word: "clip", parts: ["cl", "i", "p"], image: "zimages/consonantblend_l/clip" }, // new
    { word: "climb", parts: ["cl", "i", "m", "b"], image: "zimages/consonantblend_l/climb" }, // new
    { word: "clown", parts: ["cl", "ow", "n"], image: "zimages/consonantblend_l/clown" }, // new
    { word: "close", parts: ["cl", "o", "s", "e"], image: "zimages/consonantblend_l/close" }, // new

    { word: "flake", parts: ["fl", "a", "k", "e"], image: "zimages/consonantblend_l/flake" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/consonantblend_l/fling" }, // new
    { word: "float", parts: ["fl", "oa", "t"], image: "zimages/consonantblend_l/float" }, // new
    { word: "flock", parts: ["fl", "o", "ck"], image: "zimages/consonantblend_l/flock" }, // new
    { word: "flute", parts: ["fl", "u", "t", "e"], image: "zimages/consonantblend_l/flute" }, // new
    { word: "flint", parts: ["fl", "i", "n", "t"], image: "zimages/consonantblend_l/flint" }, // new

    { word: "glove", parts: ["gl", "o", "v", "e"], image: "zimages/consonantblend_l/glove" }, // new
    { word: "glide", parts: ["gl", "i", "d", "e"], image: "zimages/consonantblend_l/glide" }, // new
    { word: "glow", parts: ["gl", "ow"], image: "zimages/consonantblend_l/glow" }, // new
    { word: "gleam", parts: ["gl", "ea", "m"], image: "zimages/consonantblend_l/gleam" }, // new
    { word: "glare", parts: ["gl", "a", "r", "e"], image: "zimages/consonantblend_l/glare" }, // new
    { word: "gloss", parts: ["gl", "o", "ss"], image: "zimages/consonantblend_l/gloss" }, // new

    { word: "place", parts: ["pl", "a", "c", "e"], image: "zimages/consonantblend_l/place" }, // new
    { word: "plant", parts: ["pl", "a", "n", "t"], image: "zimages/consonantblend_l/plant" }, // new
    { word: "plate", parts: ["pl", "a", "t", "e"], image: "zimages/consonantblend_l/plate" }, // new
    { word: "plank", parts: ["pl", "a", "n", "k"], image: "zimages/consonantblend_l/plank" }, // new
    { word: "pluck", parts: ["pl", "u", "ck"], image: "zimages/consonantblend_l/pluck" }, // new
    { word: "plain", parts: ["pl", "ai", "n"], image: "zimages/consonantblend_l/plain" }, // new

    { word: "slam", parts: ["sl", "a", "m"], image: "zimages/consonantblend_l/slam" }, // new
    { word: "slap", parts: ["sl", "a", "p"], image: "zimages/consonantblend_l/slap" }, // new
    { word: "slant", parts: ["sl", "a", "n", "t"], image: "zimages/consonantblend_l/slant" }, // new
    { word: "slick", parts: ["sl", "i", "ck"], image: "zimages/consonantblend_l/slick" }, // new
    { word: "slip", parts: ["sl", "i", "p"], image: "zimages/consonantblend_l/slip" }, // new
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/consonantblend_l/sloth" } // new
  ],

  // --------------------
  // CONSONANT BLEND R
  // --------------------
  consonantblend_r: [
    { word: "braid", parts: ["br", "ai", "d"], image: "zimages/consonantblend_r/braid" },
    { word: "brick", parts: ["br", "i", "ck"], image: "zimages/consonantblend_r/brick" },
    { word: "broom", parts: ["br", "oo", "m"], image: "zimages/consonantblend_r/broom" },
    { word: "crate", parts: ["cr", "a", "t", "e"], image: "zimages/consonantblend_r/crate" },
    { word: "cross", parts: ["cr", "o", "ss"], image: "zimages/consonantblend_r/cross" },
    { word: "dress", parts: ["dr", "e", "ss"], image: "zimages/consonantblend_r/dress" },
    { word: "drill", parts: ["dr", "i", "ll"], image: "zimages/consonantblend_r/drill" },
    { word: "drink", parts: ["dr", "i", "n", "k"], image: "zimages/consonantblend_r/drink" },
    { word: "frame", parts: ["fr", "a", "m", "e"], image: "zimages/consonantblend_r/frame" },
    { word: "frost", parts: ["fr", "o", "s", "t"], image: "zimages/consonantblend_r/frost" },
    { word: "grill", parts: ["gr", "i", "ll"], image: "zimages/consonantblend_r/grill" },
    { word: "print", parts: ["pr", "i", "n", "t"], image: "zimages/consonantblend_r/print" },
    { word: "prize", parts: ["pr", "i", "z", "e"], image: "zimages/consonantblend_r/prize" },
    { word: "train", parts: ["tr", "ai", "n"], image: "zimages/consonantblend_r/train" },
    { word: "trash", parts: ["tr", "a", "sh"], image: "zimages/consonantblend_r/trash" },
    { word: "trunk", parts: ["tr", "u", "n", "k"], image: "zimages/consonantblend_r/trunk" },

    { word: "brag", parts: ["br", "a", "g"], image: "zimages/consonantblend_r/brag" }, // new
    { word: "brim", parts: ["br", "i", "m"], image: "zimages/consonantblend_r/brim" }, // new
    { word: "brush", parts: ["br", "u", "sh"], image: "zimages/consonantblend_r/brush" }, // new
    { word: "brass", parts: ["br", "a", "ss"], image: "zimages/consonantblend_r/brass" }, // new
    { word: "bread", parts: ["br", "ea", "d"], image: "zimages/consonantblend_r/bread" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "crab", parts: ["cr", "a", "b"], image: "zimages/consonantblend_r/crab" }, // new
    { word: "crack", parts: ["cr", "a", "ck"], image: "zimages/consonantblend_r/crack" }, // new
    { word: "crisp", parts: ["cr", "i", "s", "p"], image: "zimages/consonantblend_r/crisp" }, // new
    { word: "crow", parts: ["cr", "ow"], image: "zimages/consonantblend_r/crow" }, // new
    { word: "crust", parts: ["cr", "u", "s", "t"], image: "zimages/consonantblend_r/crust" }, // new

    { word: "drag", parts: ["dr", "a", "g"], image: "zimages/consonantblend_r/drag" }, // new
    { word: "drip", parts: ["dr", "i", "p"], image: "zimages/consonantblend_r/drip" }, // new
    { word: "droop", parts: ["dr", "oo", "p"], image: "zimages/consonantblend_r/droop" }, // new
    { word: "drain", parts: ["dr", "ai", "n"], image: "zimages/consonantblend_r/drain" }, // new
    { word: "draft", parts: ["dr", "a", "f", "t"], image: "zimages/consonantblend_r/draft" }, // new

    { word: "fry", parts: ["fr", "y"], image: "zimages/consonantblend_r/fry" }, // new
    { word: "fresh", parts: ["fr", "e", "sh"], image: "zimages/consonantblend_r/fresh" }, // new
    { word: "friend", parts: ["fr", "ie", "nd"], image: "zimages/consonantblend_r/friend" }, // new
    { word: "freight", parts: ["fr", "ei", "gh", "t"], image: "zimages/consonantblend_r/freight" }, // new
    { word: "fruit", parts: ["fr", "ui", "t"], image: "zimages/consonantblend_r/fruit" }, // new

    { word: "grab", parts: ["gr", "a", "b"], image: "zimages/consonantblend_r/grab" }, // new
    { word: "grain", parts: ["gr", "ai", "n"], image: "zimages/consonantblend_r/grain" }, // new
    { word: "grew", parts: ["gr", "ew"], image: "zimages/consonantblend_r/grew" }, // new
    { word: "grip", parts: ["gr", "i", "p"], image: "zimages/consonantblend_r/grip" }, // new
    { word: "groan", parts: ["gr", "oa", "n"], image: "zimages/consonantblend_r/groan" }, // new

    { word: "pram", parts: ["pr", "a", "m"], image: "zimages/consonantblend_r/pram" }, // new
    { word: "press", parts: ["pr", "e", "ss"], image: "zimages/consonantblend_r/press" }, // new
    { word: "pride", parts: ["pr", "i", "d", "e"], image: "zimages/consonantblend_r/pride" }, // new
    { word: "prank", parts: ["pr", "a", "n", "k"], image: "zimages/consonantblend_r/prank" }, // new
    { word: "prove", parts: ["pr", "o", "v", "e"], image: "zimages/consonantblend_r/prove" }, // new

    { word: "track", parts: ["tr", "a", "ck"], image: "zimages/consonantblend_r/track" }, // new
    { word: "trap", parts: ["tr", "a", "p"], image: "zimages/consonantblend_r/trap" }, // new
    { word: "tread", parts: ["tr", "ea", "d"], image: "zimages/consonantblend_r/tread" }, // new
    { word: "treat", parts: ["tr", "ea", "t"], image: "zimages/consonantblend_r/treat" }, // new
    { word: "trout", parts: ["tr", "ou", "t"], image: "zimages/consonantblend_r/trout" } // new
  ],

  // --------------------
  // CONSONANT BLEND S
  // --------------------
  consonantblend_s: [
    { word: "scab", parts: ["sc", "a", "b"], image: "zimages/consonantblend_s/scab" },
    { word: "scarf", parts: ["sc", "ar", "f"], image: "zimages/consonantblend_s/scarf" },
    { word: "scoop", parts: ["sc", "oo", "p"], image: "zimages/consonantblend_s/scoop" },
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" },
    { word: "skull", parts: ["sk", "u", "ll"], image: "zimages/consonantblend_s/skull" },
    { word: "skunk", parts: ["sk", "u", "n", "k"], image: "zimages/consonantblend_s/skunk" },
    { word: "smell", parts: ["sm", "e", "ll"], image: "zimages/consonantblend_s/smell" },
    { word: "smock", parts: ["sm", "o", "ck"], image: "zimages/consonantblend_s/smock" },
    { word: "sneeze", parts: ["sn", "ee", "z", "e"], image: "zimages/consonantblend_s/sneeze" },
    { word: "snip", parts: ["sn", "i", "p"], image: "zimages/consonantblend_s/snip" },
    { word: "snore", parts: ["sn", "or", "e"], image: "zimages/consonantblend_s/snore" },
    { word: "snout", parts: ["sn", "ou", "t"], image: "zimages/consonantblend_s/snout" },
    { word: "stack", parts: ["st", "a", "ck"], image: "zimages/consonantblend_s/stack" },
    { word: "stem", parts: ["st", "e", "m"], image: "zimages/consonantblend_s/stem" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/consonantblend_s/sting" },
    { word: "storm", parts: ["st", "or", "m"], image: "zimages/consonantblend_s/storm" },
    { word: "sweet", parts: ["sw", "ee", "t"], image: "zimages/consonantblend_s/sweet" },
    { word: "swim", parts: ["sw", "i", "m"], image: "zimages/consonantblend_s/swim" },

    { word: "scale", parts: ["sc", "a", "l", "e"], image: "zimages/consonantblend_s/scale" }, // new
    { word: "scold", parts: ["sc", "o", "l", "d"], image: "zimages/consonantblend_s/scold" }, // new
    { word: "scout", parts: ["sc", "ou", "t"], image: "zimages/consonantblend_s/scout" }, // new
    { word: "screen", parts: ["scr", "ee", "n"], image: "zimages/consonantblend_s/screen" }, // new
    { word: "scrap", parts: ["scr", "a", "p"], image: "zimages/consonantblend_s/scrap" }, // new

    { word: "skid", parts: ["sk", "i", "d"], image: "zimages/consonantblend_s/skid" }, // new
    { word: "skill", parts: ["sk", "i", "ll"], image: "zimages/consonantblend_s/skill" }, // new
    { word: "skip", parts: ["sk", "i", "p"], image: "zimages/consonantblend_s/skip" }, // new
    { word: "skirt", parts: ["sk", "ir", "t"], image: "zimages/consonantblend_s/skirt" }, // new
    { word: "skate", parts: ["sk", "a", "t", "e"], image: "zimages/consonantblend_s/skate" }, // new

    { word: "smart", parts: ["sm", "ar", "t"], image: "zimages/consonantblend_s/smart" }, // new
    { word: "smash", parts: ["sm", "a", "sh"], image: "zimages/consonantblend_s/smash" }, // new
    { word: "smirk", parts: ["sm", "ir", "k"], image: "zimages/consonantblend_s/smirk" }, // new
    { word: "smoke", parts: ["sm", "o", "k", "e"], image: "zimages/consonantblend_s/smoke" }, // new

    { word: "snack", parts: ["sn", "a", "ck"], image: "zimages/consonantblend_s/snack" }, // new
    { word: "snap", parts: ["sn", "a", "p"], image: "zimages/consonantblend_s/snap" }, // new
    { word: "snake", parts: ["sn", "a", "k", "e"], image: "zimages/consonantblend_s/snake" }, // new
    { word: "snoop", parts: ["sn", "oo", "p"], image: "zimages/consonantblend_s/snoop" }, // new
    { word: "snow", parts: ["sn", "ow"], image: "zimages/consonantblend_s/snow" }, // new

    { word: "space", parts: ["sp", "a", "c", "e"], image: "zimages/consonantblend_s/space" }, // new
    { word: "spade", parts: ["sp", "a", "d", "e"], image: "zimages/consonantblend_s/spade" }, // new
    { word: "spend", parts: ["sp", "e", "n", "d"], image: "zimages/consonantblend_s/spend" }, // new
    { word: "spice", parts: ["sp", "i", "c", "e"], image: "zimages/consonantblend_s/spice" }, // new
    { word: "spoon", parts: ["sp", "oo", "n"], image: "zimages/consonantblend_s/spoon" }, // new

    { word: "stage", parts: ["st", "a", "g", "e"], image: "zimages/consonantblend_s/stage" }, // new
    { word: "stair", parts: ["st", "ai", "r"], image: "zimages/consonantblend_s/stair" }, // new
    { word: "straw", parts: ["st", "r", "aw"], image: "zimages/consonantblend_s/straw" }, // new
    { word: "string", parts: ["st", "r", "i", "ng"], image: "zimages/consonantblend_s/string" }, // new
    { word: "stone", parts: ["st", "o", "n", "e"], image: "zimages/consonantblend_s/stone" }, // new

    { word: "swirl", parts: ["sw", "ir", "l"], image: "zimages/consonantblend_s/swirl" }, // new
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/consonantblend_s/swing" }, // new
    { word: "swarm", parts: ["sw", "ar", "m"], image: "zimages/consonantblend_s/swarm" }, // new
    { word: "swipe", parts: ["sw", "i", "p", "e"], image: "zimages/consonantblend_s/swipe" }, // new
    { word: "swoop", parts: ["sw", "oo", "p"], image: "zimages/consonantblend_s/swoop" } // new
  ],

  // --------------------
  // DIAGRAPHS
  // --------------------
  diagraphs_ch: [
    { word: "beach", parts: ["b", "ea", "ch"], image: "zimages/diagraphs/ch/beach" },
    { word: "bunch", parts: ["b", "u", "n", "ch"], image: "zimages/diagraphs/ch/bunch" },
    { word: "chat", parts: ["ch", "a", "t"], image: "zimages/diagraphs/ch/chat" },
    { word: "cheek", parts: ["ch", "ee", "k"], image: "zimages/diagraphs/ch/cheek" },
    { word: "cheese", parts: ["ch", "ee", "s", "e"], image: "zimages/diagraphs/ch/cheese" },
    { word: "chest", parts: ["ch", "e", "s", "t"], image: "zimages/diagraphs/ch/chest" },
    { word: "chimp", parts: ["ch", "i", "m", "p"], image: "zimages/diagraphs/ch/chimp" },
    { word: "chip", parts: ["ch", "i", "p"], image: "zimages/diagraphs/ch/chip" },
    { word: "chop", parts: ["ch", "o", "p"], image: "zimages/diagraphs/ch/chop" },
    { word: "church", parts: ["ch", "ur", "ch"], image: "zimages/diagraphs/ch/church" },
    { word: "couch", parts: ["c", "ou", "ch"], image: "zimages/diagraphs/ch/couch" },
    { word: "lunch", parts: ["l", "u", "n", "ch"], image: "zimages/diagraphs/ch/lunch" },
    { word: "march", parts: ["m", "ar", "ch"], image: "zimages/diagraphs/ch/march" },
    { word: "peach", parts: ["p", "ea", "ch"], image: "zimages/diagraphs/ch/peach" },
    { word: "pinch", parts: ["p", "i", "n", "ch"], image: "zimages/diagraphs/ch/pinch" },
    { word: "punch", parts: ["p", "u", "n", "ch"], image: "zimages/diagraphs/ch/punch" },
    { word: "search", parts: ["s", "ear", "ch"], image: "zimages/diagraphs/ch/search" },
    { word: "teach", parts: ["t", "ea", "ch"], image: "zimages/diagraphs/ch/teach" },
    { word: "torch", parts: ["t", "or", "ch"], image: "zimages/diagraphs/ch/torch" },

    { word: "chin", parts: ["ch", "i", "n"], image: "zimages/diagraphs/ch/chin" }, // new
    { word: "chef", parts: ["ch", "e", "f"], image: "zimages/diagraphs/ch/chef" }, // new
    { word: "chess", parts: ["ch", "e", "ss"], image: "zimages/diagraphs/ch/chess" }, // new
    { word: "check", parts: ["ch", "e", "ck"], image: "zimages/diagraphs/ch/check" }, // new
    { word: "chick", parts: ["ch", "i", "ck"], image: "zimages/diagraphs/ch/chick" }, // new
    { word: "champ", parts: ["ch", "a", "m", "p"], image: "zimages/diagraphs/ch/champ" }, // new
    { word: "chunk", parts: ["ch", "u", "n", "k"], image: "zimages/diagraphs/ch/chunk" }, // new
    
    { word: "chase", parts: ["ch", "a", "s", "e"], image: "zimages/diagraphs/ch/chase" }, // new
    { word: "chore", parts: ["ch", "or", "e"], image: "zimages/diagraphs/ch/chore" }, // new
    { word: "chime", parts: ["ch", "i", "m", "e"], image: "zimages/diagraphs/ch/chime" }, // new

    { word: "chain", parts: ["ch", "ai", "n"], image: "zimages/diagraphs/ch/chain" }, // new
    { word: "chair", parts: ["ch", "air"], image: "zimages/diagraphs/ch/chair" }, // new
    { word: "chart", parts: ["ch", "ar", "t"], image: "zimages/diagraphs/ch/chart" }, // new
    { word: "cheap", parts: ["ch", "ea", "p"], image: "zimages/diagraphs/ch/cheap" }, // new
    { word: "cheat", parts: ["ch", "ea", "t"], image: "zimages/diagraphs/ch/cheat" }, // new

    { word: "chew", parts: ["ch", "ew"], image: "zimages/diagraphs/ch/chew" }, // new
    { word: "chili", parts: ["ch", "i", "l", "i"], image: "zimages/diagraphs/ch/chili" }, // new
    { word: "churn", parts: ["ch", "ur", "n"], image: "zimages/diagraphs/ch/churn" }, // new

    { word: "bench", parts: ["b", "e", "n", "ch"], image: "zimages/diagraphs/ch/bench" }, // new
    { word: "branch", parts: ["br", "a", "n", "ch"], image: "zimages/diagraphs/ch/branch" }, // new
    { word: "catch", parts: ["c", "a", "t", "ch"], image: "zimages/diagraphs/ch/catch" }, // new
    { word: "cinch", parts: ["c", "i", "n", "ch"], image: "zimages/diagraphs/ch/cinch" }, // new
    { word: "ditch", parts: ["d", "i", "t", "ch"], image: "zimages/diagraphs/ch/ditch" }, // new
    { word: "finch", parts: ["f", "i", "n", "ch"], image: "zimages/diagraphs/ch/finch" }, // new
    { word: "hatch", parts: ["h", "a", "t", "ch"], image: "zimages/diagraphs/ch/hatch" }, // new
    { word: "latch", parts: ["l", "a", "t", "ch"], image: "zimages/diagraphs/ch/latch" }, // new
    { word: "match", parts: ["m", "a", "t", "ch"], image: "zimages/diagraphs/ch/match" }, // new
    { word: "stretch", parts: ["str", "e", "t", "ch"], image: "zimages/diagraphs/ch/stretch" } // new
  ],

  diagraphs_ng: [
    { word: "bang", parts: ["b", "a", "ng"], image: "zimages/diagraphs/ng/bang" },
    { word: "fang", parts: ["f", "a", "ng"], image: "zimages/diagraphs/ng/fang" },
    { word: "gong", parts: ["g", "o", "ng"], image: "zimages/diagraphs/ng/gong" },
    { word: "king", parts: ["k", "i", "ng"], image: "zimages/diagraphs/ng/king" },
    { word: "long", parts: ["l", "o", "ng"], image: "zimages/diagraphs/ng/long" },
    { word: "lung", parts: ["l", "u", "ng"], image: "zimages/diagraphs/ng/lung" },
    { word: "pong", parts: ["p", "o", "ng"], image: "zimages/diagraphs/ng/pong" },
    { word: "ring", parts: ["r", "i", "ng"], image: "zimages/diagraphs/ng/ring" },
    { word: "rung", parts: ["r", "u", "ng"], image: "zimages/diagraphs/ng/rung" },
    { word: "sing", parts: ["s", "i", "ng"], image: "zimages/diagraphs/ng/sing" },
    { word: "song", parts: ["s", "o", "ng"], image: "zimages/diagraphs/ng/song" },
    { word: "spring", parts: ["sp", "r", "i", "ng"], image: "zimages/diagraphs/ng/spring" },
    { word: "sting", parts: ["st", "i", "ng"], image: "zimages/diagraphs/ng/sting" },
    { word: "string", parts: ["str", "i", "ng"], image: "zimages/diagraphs/ng/string" },
    { word: "strong", parts: ["str", "o", "ng"], image: "zimages/diagraphs/ng/strong" },
    { word: "swing", parts: ["sw", "i", "ng"], image: "zimages/diagraphs/ng/swing" },
    { word: "tong", parts: ["t", "o", "ng"], image: "zimages/diagraphs/ng/tong" },
    { word: "wing", parts: ["w", "i", "ng"], image: "zimages/diagraphs/ng/wing" },

    { word: "hang", parts: ["h", "a", "ng"], image: "zimages/diagraphs/ng/hang" }, // new
    { word: "sang", parts: ["s", "a", "ng"], image: "zimages/diagraphs/ng/sang" }, // new
    { word: "sung", parts: ["s", "u", "ng"], image: "zimages/diagraphs/ng/sung" }, // new
    { word: "gang", parts: ["g", "a", "ng"], image: "zimages/diagraphs/ng/gang" }, // new

    { word: "clang", parts: ["cl", "a", "ng"], image: "zimages/diagraphs/ng/clang" }, // new
    { word: "slang", parts: ["sl", "a", "ng"], image: "zimages/diagraphs/ng/slang" }, // new
    { word: "cling", parts: ["cl", "i", "ng"], image: "zimages/diagraphs/ng/cling" }, // new
    { word: "sling", parts: ["sl", "i", "ng"], image: "zimages/diagraphs/ng/sling" }, // new
    { word: "fling", parts: ["fl", "i", "ng"], image: "zimages/diagraphs/ng/fling" }, // new
    { word: "flung", parts: ["fl", "u", "ng"], image: "zimages/diagraphs/ng/flung" }, // new

    { word: "bring", parts: ["br", "i", "ng"], image: "zimages/diagraphs/ng/bring" }, // new
    { word: "wring", parts: ["wr", "i", "ng"], image: "zimages/diagraphs/ng/wring" }, // new
    { word: "wrong", parts: ["wr", "o", "ng"], image: "zimages/diagraphs/ng/wrong" }, // new
    { word: "stung", parts: ["st", "u", "ng"], image: "zimages/diagraphs/ng/stung" }, // new
    { word: "sprung", parts: ["spr", "u", "ng"], image: "zimages/diagraphs/ng/sprung" }, // new

    { word: "thong", parts: ["th", "o", "ng"], image: "zimages/diagraphs/ng/thong" }, // new
    { word: "along", parts: ["a", "l", "o", "ng"], image: "zimages/diagraphs/ng/along" }, // new
    { word: "young", parts: ["y", "ou", "ng"], image: "zimages/diagraphs/ng/young" }, // new
    { word: "sitting", parts: ["s", "i", "tt", "i", "ng"], image: "zimages/diagraphs/ng/sitting" }, // new    
    { word: "ping", parts: ["p", "i", "ng"], image: "zimages/diagraphs/ng/ping" }, // new
    { word: "zing", parts: ["z", "i", "ng"], image: "zimages/diagraphs/ng/zing" } // new
  ],

  diagraphs_sh: [
    { word: "blush", parts: ["bl", "u", "sh"], image: "zimages/diagraphs/sh/blush" },
    { word: "cash", parts: ["c", "a", "sh"], image: "zimages/diagraphs/sh/cash" },
    { word: "ship", parts: ["sh", "i", "p"], image: "zimages/diagraphs/sh/ship" },
    { word: "shrimp", parts: ["sh", "r", "i", "m", "p"], image: "zimages/diagraphs/sh/shrimp" },
    { word: "shrug", parts: ["sh", "r", "u", "g"], image: "zimages/diagraphs/sh/shrug" },

    { word: "shock", parts: ["sh", "o", "ck"], image: "zimages/diagraphs/sh/shock" }, // new
    { word: "shook", parts: ["sh", "oo", "k"], image: "zimages/diagraphs/sh/shook" }, // new
    { word: "shoot", parts: ["sh", "oo", "t"], image: "zimages/diagraphs/sh/shoot" }, // new
    { word: "shack", parts: ["sh", "a", "ck"], image: "zimages/diagraphs/sh/shack" }, // new
    { word: "shell", parts: ["sh", "e", "ll"], image: "zimages/diagraphs/sh/shell" }, // new
    { word: "shelf", parts: ["sh", "e", "l", "f"], image: "zimages/diagraphs/sh/shelf" }, // new
    { word: "shrub", parts: ["sh", "r", "u", "b"], image: "zimages/diagraphs/sh/shrub" }, // new

    { word: "shade", parts: ["sh", "a", "d", "e"], image: "zimages/diagraphs/sh/shade" }, // new
    { word: "shake", parts: ["sh", "a", "k", "e"], image: "zimages/diagraphs/sh/shake" }, // new
    { word: "shine", parts: ["sh", "i", "n", "e"], image: "zimages/diagraphs/sh/shine" }, // new
    { word: "shrine", parts: ["sh", "r", "i", "n", "e"], image: "zimages/diagraphs/sh/shrine" }, // new

    { word: "sharp", parts: ["sh", "ar", "p"], image: "zimages/diagraphs/sh/sharp" }, // new
    { word: "sheep", parts: ["sh", "ee", "p"], image: "zimages/diagraphs/sh/sheep" }, // new
    { word: "sheet", parts: ["sh", "ee", "t"], image: "zimages/diagraphs/sh/sheet" }, // new
    { word: "shirt", parts: ["sh", "ir", "t"], image: "zimages/diagraphs/sh/shirt" }, // new
    { word: "shore", parts: ["sh", "or", "e"], image: "zimages/diagraphs/sh/shore" }, // new
    { word: "short", parts: ["sh", "or", "t"], image: "zimages/diagraphs/sh/short" }, // new
    { word: "shout", parts: ["sh", "ou", "t"], image: "zimages/diagraphs/sh/shout" }, // new

    { word: "shrink", parts: ["sh", "r", "i", "n", "k"], image: "zimages/diagraphs/sh/shrink" }, // new
    { word: "shrill", parts: ["sh", "r", "i", "ll"], image: "zimages/diagraphs/sh/shrill" }, // new
    { word: "shuffle", parts: ["sh", "u", "ff", "l", "e"], image: "zimages/diagraphs/sh/shuffle" }, // new

    { word: "shower", parts: ["sh", "ow", "er"], image: "zimages/diagraphs/sh/shower" }, // new
    { word: "shimmer", parts: ["sh", "i", "mm", "er"], image: "zimages/diagraphs/sh/shimmer" }, // new
    { word: "shiver", parts: ["sh", "i", "v", "er"], image: "zimages/diagraphs/sh/shiver" } // new
  ],

  diagraphs_th: [
    { word: "bath", parts: ["b", "a", "th"], image: "zimages/diagraphs/th/bath" },
    { word: "earth", parts: ["ear", "th"], image: "zimages/diagraphs/th/earth" },
    { word: "moth", parts: ["m", "o", "th"], image: "zimages/diagraphs/th/moth" },
    { word: "sloth", parts: ["sl", "o", "th"], image: "zimages/diagraphs/th/sloth" },
    { word: "thick", parts: ["th", "i", "ck"], image: "zimages/diagraphs/th/thick" },
    { word: "thief", parts: ["th", "ie", "f"], image: "zimages/diagraphs/th/thief" },
    { word: "think", parts: ["th", "i", "n", "k"], image: "zimages/diagraphs/th/think" },
    { word: "thorn", parts: ["th", "or", "n"], image: "zimages/diagraphs/th/thorn" },
    { word: "three", parts: ["th", "r", "ee"], image: "zimages/diagraphs/th/three" },
    { word: "thumb", parts: ["th", "u", "m", "b"], image: "zimages/diagraphs/th/thumb" },
    { word: "tooth", parts: ["t", "oo", "th"], image: "zimages/diagraphs/th/tooth" },

    { word: "thank", parts: ["th", "a", "n", "k"], image: "zimages/diagraphs/th/thank" }, // new
    { word: "thin", parts: ["th", "i", "n"], image: "zimages/diagraphs/th/thin" }, // new
    { word: "thing", parts: ["th", "i", "ng"], image: "zimages/diagraphs/th/thing" }, // new
    { word: "then", parts: ["th", "e", "n"], image: "zimages/diagraphs/th/then" }, // new
    { word: "them", parts: ["th", "e", "m"], image: "zimages/diagraphs/th/them" }, // new
    { word: "thirst", parts: ["th", "ir", "s", "t"], image: "zimages/diagraphs/th/thirst" }, // new

    { word: "throb", parts: ["th", "r", "o", "b"], image: "zimages/diagraphs/th/throb" }, // new
    { word: "thud", parts: ["th", "u", "d"], image: "zimages/diagraphs/th/thud" }, // new
    { word: "thug", parts: ["th", "u", "g"], image: "zimages/diagraphs/th/thug" }, // new
    { word: "thumbs", parts: ["th", "u", "m", "b", "s"], image: "zimages/diagraphs/th/thumbs" }, // new
    { word: "thump", parts: ["th", "u", "m", "p"], image: "zimages/diagraphs/th/thump" }, // new
    { word: "thunder", parts: ["th", "u", "n", "d", "er"], image: "zimages/diagraphs/th/thunder" }, // new

    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thatch", parts: ["th", "a", "t", "ch"], image: "zimages/diagraphs/th/thatch" }, // new
    { word: "thaw", parts: ["th", "aw"], image: "zimages/diagraphs/th/thaw" }, // new
    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new

    { word: "there", parts: ["th", "ere"], image: "zimages/diagraphs/th/there" }, // new
    { word: "these", parts: ["th", "e", "s", "e"], image: "zimages/diagraphs/th/these" }, // new
    { word: "they", parts: ["th", "ey"], image: "zimages/diagraphs/th/they" }, // new

    { word: "thrice", parts: ["th", "r", "i", "c", "e"], image: "zimages/diagraphs/th/thrice" }, // new
    { word: "throw", parts: ["th", "r", "ow"], image: "zimages/diagraphs/th/throw" }, // new
    { word: "thinker", parts: ["th", "i", "n", "k", "er"], image: "zimages/diagraphs/th/thinker" }, // new

    { word: "throne", parts: ["th", "r", "o", "n", "e"], image: "zimages/diagraphs/th/throne" }, // new
    { word: "throat", parts: ["th", "r", "oa", "t"], image: "zimages/diagraphs/th/throat" }, // new
    { word: "thrive", parts: ["th", "r", "i", "v", "e"], image: "zimages/diagraphs/th/thrive" } // new
  ]
};







/* =========================================================================== */
/* ⭐⭐⭐⭐⭐ PHONICS ENGINE — SAME AS SEA BLAST ⭐⭐⭐⭐⭐ */
/* =========================================================================== */

/* one set ("?set=diagraphs_ch") or a mix ("?set=diagraphs_ch,longvowels_a") */
const urlParams = new URLSearchParams(window.location.search)
const selectedSets = (urlParams.get("set") || "controlled_or")
  .split(",")
  .map(s => s.trim())
  .filter(s => wordSets[s])

/* join the chosen sets, skipping repeated words */
let words = []
const seenWords = new Set()
selectedSets.forEach(setName=>{
  wordSets[setName].forEach(w=>{
    if(!seenWords.has(w.word)){
      seenWords.add(w.word)
      words.push(w)
    }
  })
})
if(words.length === 0) words = wordSets.controlled_or

let currentIndex = 0
let selectedLetters = []
let currentWord = null
let isBoardLocked = false

const imageEl   = document.getElementById("image")
const lettersEl = document.getElementById("letters")
const blendBtn  = document.getElementById("blendBtn")

function loadImage(basePath){

  const placeholder = "zimages/zplaceholder.png"
  imageEl.src = placeholder

  let loaded = false
  ;[".png",".jpg",".jpeg"].forEach(ext=>{
    const img = new Image()
    img.onload = ()=>{
      if(!loaded){
        loaded = true
        imageEl.src = basePath + ext
      }
    }
    img.src = basePath + ext
  })
}

function loadWord(wordObj){

  if(isBoardLocked) return

  currentWord = wordObj
  lettersEl.innerHTML = ""
  selectedLetters = []

  loadImage(wordObj.image)

  wordObj.parts.forEach((part,index)=>{
    const btn = document.createElement("button")
    btn.className = "letter-btn"
    btn.innerText = part
    btn.onclick = ()=>selectLetter(btn,index)
    lettersEl.appendChild(btn)
  })

  blendBtn.disabled = true
  blendBtn.classList.remove("ready")
}

function selectLetter(btn,index){

  if(isBoardLocked) return
  if(btn.classList.contains("selected")) return

  btn.classList.add("selected")
  selectedLetters.push(index)

  if(selectedLetters.length === currentWord.parts.length){
    blendBtn.disabled = false
    blendBtn.classList.add("ready")
  }
}

blendBtn.onclick = ()=>{

  if(isBoardLocked || !gameStarted || gameOver) return

  blendBtn.classList.remove("ready")
  blendBtn.disabled = true

  document.querySelectorAll(".letter-btn").forEach(btn=>{
    btn.classList.remove("selected")
    btn.classList.add("blended")
  })

  /* 🔒 lock the word, 🎲 wake up the dice */
  isBoardLocked = true
  setTimeout(activateDice, 800)
}

/* HEADER BUTTONS */

document.getElementById("shuffleBtn").onclick = ()=>{
  if(isBoardLocked) return
  currentIndex = Math.floor(Math.random()*words.length)
  loadWord(words[currentIndex])
}

document.getElementById("prevWordBtn").onclick = ()=>{
  if(isBoardLocked) return
  currentIndex--
  if(currentIndex < 0) currentIndex = words.length - 1
  loadWord(words[currentIndex])
}

document.getElementById("nextWordBtn").onclick = ()=>{
  if(isBoardLocked) return
  currentIndex++
  if(currentIndex >= words.length) currentIndex = 0
  loadWord(words[currentIndex])
}

document.getElementById("mainMenuBtn").onclick = ()=>{
  window.location.href = "main.html"
}

/* =========================================================================== */
/* ⭐ PHONICS ENGINE END */
/* =========================================================================== */


















/* =========================================================================== */
/* 🍭 CANDY RACE ENGINE */
/* =========================================================================== */

/* ===================== */
/* 🎯 SETTINGS — tweak here */
/* ===================== */

const ROWS = 6
const COLS = 9

const FIRE_RATE    = 0.20   // 🔥 ~20% of road tiles → HOT HOP 1 tile forward
const ZAP_RATE     = 0.17   // ⚡ ~17% of road tiles → ZOOM 2 tiles forward
const RAINBOW_RATE = 0.14   // 🌈 ~14% of road tiles → RAINBOW RIDE 3 tiles forward
const FIRE_JUMP    = 1
const ROCKET_RARE   = true   // 🚀 least common: 2–3 on a long track, 1–2 on a short one
const ZAP_JUMP     = 2
const RAINBOW_JUMP = 3

/* 🎲 no rigging — every roll is a fair 1–6 */

const STEP_MS = 460         // time to hop one tile

const animalEmojis = ["🐨","🐰","🐱","🐶","🐻","🐼","🐷","🐮","🦊","🐯"]
let candyEmojis    = ["🍬","🍭","🍫","🍩","🧁","🍪"]
const candyColors  = ["#ff8fc7","#ffb86b","#ffe66d","#8be38b","#7cc8ff","#c9a2ff","#ff6fb3"]

/* ===================== */
/* 🧠 STATE */
/* ===================== */

let players = []
let usedEmojis = new Set()
let trackPath = []        // [{r,c,key}]
let tileEls = []
let specialAt = {}        // path index → "fire" | "zap" | "rainbow"
let carLayer = null
let currentPlayer = 0
let finishedPlayers = []
let diceState = "off"     // off | ready | rolling
let gameStarted = false
let gameOver = false
let shortTrack = false

/* ===================== */
/* 📦 DOM */
/* ===================== */

const racetrack = document.getElementById("racetrack")
const dice = document.getElementById("dice")
const diceStage = document.getElementById("diceStage")
const bigWrap = document.getElementById("bigWrap")
const bigDice = document.getElementById("bigDice")
const rollLabel = document.getElementById("rollLabel")
const diceSound = document.getElementById("diceSound")
const turnEmoji = document.getElementById("turnEmoji")
const turnText = document.getElementById("turnText")
const popup = document.getElementById("playerPopup")
const startRaceBtn = document.getElementById("startRaceBtn")
const animalChoicesDiv = document.getElementById("animalChoices")
const playerCountBtns = document.getElementById("playerCountBtns")

const wait = ms => new Promise(r => setTimeout(r, ms))
const pick = arr => arr[Math.floor(Math.random()*arr.length)]


/* ===================================================== */
/* 👥 PLAYER POPUP */
/* ===================================================== */

function initPlayerPopup(){
  popup.style.display = "flex"
  players = []
  usedEmojis.clear()
  playerCountBtns.innerHTML = ""
  animalChoicesDiv.innerHTML = ""
  startRaceBtn.disabled = true

  for(let i = 2; i <= 8; i++){
    const btn = document.createElement("button")
    btn.textContent = i
    btn.onclick = ()=>{
      playerCountBtns.querySelectorAll("button").forEach(b=>b.classList.remove("selected"))
      btn.classList.add("selected")
      renderAnimalChoices(i)
    }
    playerCountBtns.appendChild(btn)
  }
}

function renderAnimalChoices(count){
  animalChoicesDiv.innerHTML = ""
  players = new Array(count).fill(null)
  usedEmojis.clear()
  startRaceBtn.disabled = true

  for(let i = 0; i < count; i++){
    const row = document.createElement("div")
    row.className = "player-row"
    const label = document.createElement("span")
    label.textContent = `Player ${i + 1}: `
    row.appendChild(label)

    animalEmojis.forEach(emoji=>{
      const btn = document.createElement("button")
      btn.textContent = emoji
      btn.onclick = ()=>toggleEmojiSelection(i, btn, emoji)
      row.appendChild(btn)
    })
    animalChoicesDiv.appendChild(row)
  }
}

function toggleEmojiSelection(playerIndex, btn, emoji){

  if(players[playerIndex] && players[playerIndex].emoji === emoji){
    players[playerIndex] = null
    btn.classList.remove("selected")
    usedEmojis.delete(emoji)
    updateDisabledButtons()
    startRaceBtn.disabled = true
    return
  }

  if(players[playerIndex]) usedEmojis.delete(players[playerIndex].emoji)
  if(usedEmojis.has(emoji)) return

  players[playerIndex] = { emoji }
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("selected"))
  btn.classList.add("selected")
  usedEmojis.add(emoji)
  updateDisabledButtons()
  if(players.every(p => p && p.emoji)) startRaceBtn.disabled = false
}

function updateDisabledButtons(){
  document.querySelectorAll("#animalChoices button").forEach(btn=>{
    btn.disabled = usedEmojis.has(btn.textContent) && !btn.classList.contains("selected")
  })
}

startRaceBtn.onclick = ()=>{
  popup.style.display = "none"
  startGame()
}


/* ===================================================== */
/* 🛣️ TRACK GENERATION */
/* ===================================================== */

function generatePath(){

  const dirs = [{r:0,c:1},{r:1,c:0},{r:0,c:-1},{r:-1,c:0}]
  const inBounds = (r,c) => r >= 0 && r < ROWS && c >= 0 && c < COLS
  let best = null

  for(let attempt = 0; attempt < 300; attempt++){

    const grid = Array.from({length:ROWS}, ()=>Array(COLS).fill(0))
    const startR = Math.floor(Math.random()*(ROWS-2)) + 1
    const startC = Math.floor(Math.random()*(COLS-2)) + 1
    let dir = Math.floor(Math.random()*4)
    const path = [{r:startR, c:startC}]
    grid[startR][startC] = 1

    for(let i = 0; i < 200; i++){
      const last = path[path.length-1]
      const d = dirs[dir]
      const nr = last.r + d.r, nc = last.c + d.c

      if(!inBounds(nr,nc) || grid[nr][nc]){
        dir = (dir + 1) % 4
        continue
      }

      const touching = dirs.filter(x =>
        inBounds(nr+x.r, nc+x.c) && grid[nr+x.r][nc+x.c] &&
        !(nr+x.r === last.r && nc+x.c === last.c)
      )
      if(touching.length > 0){
        dir = (dir + 1) % 4
        if(i > 120) break
        continue
      }

      grid[nr][nc] = 1
      path.push({r:nr, c:nc})

      if(Math.random() < 0.3) dir = (dir + (Math.random() < 0.5 ? 1 : 3)) % 4
    }

    if(!best || path.length > best.length) best = path
    if(path.length >= 24 && path.length <= 32) return path
  }
  return best
}

function buildTrack(){

  racetrack.innerHTML = ""
  tileEls = []
  specialAt = {}

  /* 🍬 short track = first 15–18 tiles of a full road */
  let path = generatePath()
  if(shortTrack) path = path.slice(0, 15 + Math.floor(Math.random()*4))
  trackPath = path.map(p => ({...p, key: p.r*COLS + p.c}))
  const indexOfKey = {}
  trackPath.forEach((p,k) => indexOfKey[p.key] = k)
  const last = trackPath.length - 1
  const roadCount = last - 1

  /* 🌈 rarest first (never in the last 5 tiles), then ⚡, then 🔥 */
  const free = k => !specialAt[k] && !specialAt[k-1] && !specialAt[k+1]
  const shuffled = (from, to) => {
    const a = []
    for(let k = from; k <= to; k++) a.push(k)
    return a.sort(()=>Math.random() - 0.5)
  }
  /* 🚀 rarest of all: 2–3 on a long track, 1–2 on a short track */
  let n = 0, want = shortTrack ? 1 + Math.floor(Math.random()*2) : 2 + Math.floor(Math.random()*2)
  shuffled(3, last - 7).forEach(k=>{ if(n < want && free(k)){ specialAt[k] = "rocket"; n++ } })
  shuffled(3, last - 7).forEach(k=>{ if(n < want && !specialAt[k]){ specialAt[k] = "rocket"; n++ } })
  n = 0; want = Math.max(1, Math.round(roadCount * RAINBOW_RATE))
  shuffled(3, last - 5).forEach(k=>{ if(n < want && free(k)){ specialAt[k] = "rainbow"; n++ } })
  n = 0; want = Math.max(2, Math.round(roadCount * ZAP_RATE))
  shuffled(3, last - 3).forEach(k=>{ if(n < want && free(k)){ specialAt[k] = "zap"; n++ } })
  n = 0; want = Math.round(roadCount * FIRE_RATE)
  shuffled(2, last - 2).forEach(k=>{ if(n < want && !specialAt[k]){ specialAt[k] = "fire"; n++ } })

  for(let r = 0; r < ROWS; r++){
    for(let c = 0; c < COLS; c++){

      const key = r*COLS + c
      const div = document.createElement("div")
      div.className = "tile"

      if(key in indexOfKey){

        const k = indexOfKey[key]

        if(k === 0){
          div.classList.add("start")
          div.innerHTML = `<span class="flag">🏁</span>`
        }else if(k === last){
          div.classList.add("end")
          div.innerHTML = `<span class="swirl"></span><span class="trophy">🏆</span>
            <span class="twinkle t1">✨</span><span class="twinkle t2">✨</span><span class="twinkle t3">✨</span>`
        }else{
          div.classList.add("path", "c" + (k % 4))      // candy colours step along the road
          if(specialAt[k]){
            div.classList.add("special", specialAt[k])
            const icon = document.createElement("span")
            icon.className = "special-icon"
            icon.textContent = { fire:"🔥", zap:"⚡", rainbow:"🌈", rocket:"🚀" }[specialAt[k]]
            icon.style.animationDelay = (-Math.random()*2) + "s"
            div.appendChild(icon)
          }
        }

      }else{

        /* ☁️ white marshmallow tile with sprinkles */
        div.classList.add("grass")
        div.style.setProperty("--td", (-Math.random()*4) + "s")

        if(Math.random() < 0.26) addDeco(div)
      }

      racetrack.appendChild(div)
      tileEls.push(div)
    }
  }

  carLayer = document.createElement("div")
  carLayer.id = "carLayer"
  racetrack.appendChild(carLayer)
}


/* ===================================================== */
/* 🐰 PLAYERS ON THE TRACK */
/* ===================================================== */

function tileCenter(k){
  const t = tileEls[trackPath[k].key]
  return { x: t.offsetLeft + t.offsetWidth/2, y: t.offsetTop + t.offsetHeight/2 }
}

function placeCars(){

  carLayer.innerHTML = ""

  players.forEach(p=>{
    p.position = 0
    p.finished = false
    p.rank = null
    p.rolls = 0
    p.moving = false

    const car = document.createElement("div"); car.className = "car"
    const fx  = document.createElement("div"); fx.className = "car-fx"
    const emo = document.createElement("span"); emo.className = "car-emoji"
    emo.textContent = p.emoji
    fx.appendChild(emo); car.appendChild(fx)
    carLayer.appendChild(car)

    p.el = car; p.fx = fx
  })

  layoutCars()
}

function layoutCars(){

  const groups = {}
  players.forEach(p=>{
    if(p.moving) return
    ;(groups[p.position] = groups[p.position] || []).push(p)
  })

  Object.entries(groups).forEach(([pos, list])=>{
    const c = tileCenter(+pos)
    const n = list.length
    list.forEach((p,i)=>{
      let ox = 0, oy = 0
      if(n > 1){
        const a = (i / n) * Math.PI * 2 - Math.PI/2
        ox = Math.cos(a) * 26
        oy = Math.sin(a) * 22
      }
      p.el.style.left = (c.x + ox) + "px"
      p.el.style.top  = (c.y + oy) + "px"
      p.el.style.setProperty("--s", n === 1 ? 1 : n === 2 ? 0.58 : 0.46)
    })
  })
}

window.addEventListener("resize", ()=>{ if(gameStarted) layoutCars() })

function updateTurnUI(){
  const p = players[currentPlayer]
  if(!p) return
  turnEmoji.textContent = p.emoji
  turnText.textContent = "'s turn"
  players.forEach((q,i)=>{
    q.el.classList.toggle("my-turn", i === currentPlayer && !q.finished)
  })
}


/* ===================================================== */
/* 🎲 JELLY CANDY DICE */
/* ===================================================== */

const PIPS = { 1:[5], 2:[1,9], 3:[1,5,9], 4:[1,3,7,9], 5:[1,3,5,7,9], 6:[1,3,4,6,7,9] }

/* each number is a different candy flavour */
const jellyFlavours = {      // [candy colour, darker dots + border]
  1:["#ff8fc0","#b3125a"],   // strawberry
  2:["#ffb870","#b35400"],   // orange sherbet
  3:["#9be37a","#2e7d16"],   // lime
  4:["#8ccaff","#0b5ea8"],   // blueberry
  5:["#c4a6ff","#5b2bb5"],   // grape
  6:["#ff9ee0","#a5146d"]    // bubblegum
}

function setFace(el, n){
  el.dataset.face = n
  el.style.setProperty("--j1", jellyFlavours[n][0])
  el.style.setProperty("--j2", jellyFlavours[n][1])
  let html = ""
  for(let i = 1; i <= 9; i++){
    html += `<span class="pip${PIPS[n].includes(i) ? " on" : ""}"></span>`
  }
  el.innerHTML = html
}

setFace(dice, 1)
setFace(bigDice, 1)

function activateDice(){
  if(gameOver) return
  diceState = "ready"
  dice.className = "dice active"
  turnText.textContent = " tap the dice!"
}

function disableDice(){
  diceState = "off"
  dice.className = "dice off"
}

dice.onclick = ()=>{
  if(diceState !== "ready") return
  diceState = "rolling"
  refreshTools()
  dice.className = "dice"
  turnText.textContent = "'s turn"
  rollDice()
}


/* ===================================================== */
/* 🎲 DICE RESULT */
/* ===================================================== */

function chooseRoll(p){
  if(plannedRoll != null) return plannedRoll     // chosen by GO! / GET IT / MISS / PEEK
  return computeRoll(p)
}


/* ===================================================== */
/* 🎲 BIG DICE ROLL — jelly spin + wobble, slowing down */
/* ===================================================== */

function jellySpin(el, turns, ms){
  return el.animate([
    { transform:"rotate(0deg) scale(1.12,0.88)" },
    { transform:`rotate(${turns*180}deg) scale(0.9,1.12)`, offset:0.5 },
    { transform:`rotate(${turns*360}deg) scale(1.12,0.88)` }
  ], { duration:ms, easing:"ease-in-out" }).finished
}

function jellyWobble(el, amount, ms){
  return el.animate([
    { transform:"rotate(0deg) scale(1,1)" },
    { transform:`rotate(${amount}deg) scale(${1 + amount/80},${1 - amount/80})`, offset:0.3 },
    { transform:`rotate(${-amount*0.6}deg) scale(${1 - amount/120},${1 + amount/120})`, offset:0.65 },
    { transform:"rotate(0deg) scale(1,1)" }
  ], { duration:ms, easing:"ease-in-out" }).finished
}

function randomFaceNot(...not){
  let f
  do{ f = 1 + Math.floor(Math.random()*6) }while(not.includes(f))
  return f
}

async function rollDice(){

  const p = players[currentPlayer]
  const result = chooseRoll(p)

  try{ diceSound.currentTime = 0; diceSound.play().catch(()=>{}) }catch(e){}

  /* 🍬 small dice → 3x big jelly dice over the field */
  rollLabel.textContent = ""
  rollLabel.classList.remove("show")
  coverField(diceStage)
  diceStage.classList.add("show")
  bigDice.className = "dice big rolling"
  setFace(bigDice, randomFaceNot())

  const from = dice.getBoundingClientRect()
  const to = bigDice.getBoundingClientRect()
  const dx = (from.left + from.width/2) - (to.left + to.width/2)
  const dy = (from.top + from.height/2) - (to.top + to.height/2)
  const s = from.width / to.width

  await bigWrap.animate([
    { transform:`translate(${dx}px, ${dy}px) scale(${s}) rotate(-90deg)` },
    { transform:"translate(0,0) scale(1) rotate(0deg)" }
  ], { duration:500, easing:"cubic-bezier(.2,.9,.3,1.3)", fill:"forwards" }).finished

  /* 🌀 fast jelly spins — flavour changes each spin */
  let face = +bigDice.dataset.face
  for(let i = 0; i < 7; i++){
    face = randomFaceNot(face)
    setFace(bigDice, face)
    await jellySpin(bigDice, i % 2 ? -1 : 1, 280)
  }

  /* 🍮 slowing down: settles on a number... then changes 2–5 times, slower each time */
  const changes = 2 + Math.floor(Math.random()*4)       // 2–5 changes
  setFace(bigDice, face = randomFaceNot(result, face))
  await jellyWobble(bigDice, 20, 500)
  await wait(350)
  for(let j = 1; j <= changes; j++){
    const isLast = j === changes
    setFace(bigDice, face = isLast ? result : randomFaceNot(result, face))
    const amt = Math.max(6, 20 - j*3)
    await jellyWobble(bigDice, j % 2 ? -amt : amt, 480 + j*90)
    if(!isLast) await wait(300 + j*120)                  // pauses get longer — suspense!
  }

  /* 🎉 landed — candy burst */
  bigDice.className = "dice big landed"
  rollLabel.innerHTML = `${p.emoji} rolled <b>${result}</b>!`
  rollLabel.classList.add("show")
  burstEmoji(bigDice, candyEmojis, 26)
  burstDots(bigDice, 40, candyColors)
  setTimeout(()=>burstEmoji(bigDice, candyEmojis, 18), 900)
  await wait(3100)    // the final number stays up

  /* ↩️ shrink back */
  await bigWrap.animate([
    { transform:"translate(0,0) scale(1) rotate(0deg)" },
    { transform:`translate(${dx}px, ${dy}px) scale(${s}) rotate(90deg)` }
  ], { duration:400, easing:"ease-in", fill:"forwards" }).finished

  diceStage.classList.remove("show")
  bigWrap.getAnimations().forEach(a=>a.cancel())
  setFace(dice, result)

  await moveTurn(p, result)
}


/* ===================================================== */
/* 🎊 EFFECT HELPERS */
/* ===================================================== */

/* 🍬 candy confetti raining down (pastel pieces + candy emojis) */
function candyRain(ms, colors = candyColors){
  const loop = setInterval(()=>{
    for(let i = 0; i < 14; i++){
      const c = document.createElement("div")
      if(Math.random() < 0.25){
        c.className = "confetti-piece emoji"
        c.textContent = pick(candyEmojis)
        c.style.fontSize = (22 + Math.random()*18) + "px"
      }else{
        c.className = "confetti-piece"
        c.style.background = pick(colors)
        const w = 8 + Math.random()*10
        c.style.width = w + "px"
        c.style.height = w * (0.6 + Math.random()*0.8) + "px"
      }
      c.style.left = Math.random()*100 + "vw"
      c.style.setProperty("--drift", (Math.random() - 0.5) * 220 + "px")
      c.style.setProperty("--spin", (Math.random()*900 + 360) * (Math.random() < 0.5 ? -1 : 1) + "deg")
      const dur = 1.8 + Math.random()*1.4
      c.style.animationDuration = dur + "s"
      document.body.appendChild(c)
      setTimeout(()=>c.remove(), dur*1000 + 50)
    }
  }, 100)
  setTimeout(()=>clearInterval(loop), ms)
}

function burstDots(el, count, colors = candyColors){
  const r = el.getBoundingClientRect()
  const cx = r.left + r.width/2, cy = r.top + r.height/2
  for(let i = 0; i < count; i++){
    const d = document.createElement("div")
    d.className = "burst-dot"
    const size = 10 + Math.random()*16
    d.style.width = size + "px"
    d.style.height = size + "px"
    d.style.background = pick(colors)
    d.style.left = cx + "px"
    d.style.top = cy + "px"
    const a = (i / count) * Math.PI * 2 + Math.random()*0.3
    const dist = 160 + Math.random()*200
    d.style.setProperty("--x", Math.cos(a)*dist + "px")
    d.style.setProperty("--y", Math.sin(a)*dist + "px")
    const dur = 0.8 + Math.random()*0.6
    d.style.animationDuration = dur + "s"
    document.body.appendChild(d)
    setTimeout(()=>d.remove(), dur*1000 + 50)
  }
}

function burstEmoji(el, list, count){
  const r = el.getBoundingClientRect()
  const cx = r.left + r.width/2, cy = r.top + r.height/2
  for(let i = 0; i < count; i++){
    const d = document.createElement("div")
    d.className = "burst-dot emoji"
    d.textContent = pick(list)
    d.style.fontSize = (46 + Math.random()*36) + "px"
    d.style.left = cx + "px"
    d.style.top = cy + "px"
    const a = (i / count) * Math.PI * 2 + Math.random()*0.4
    const dist = 150 + Math.random()*170
    d.style.setProperty("--x", Math.cos(a)*dist + "px")
    d.style.setProperty("--y", Math.sin(a)*dist + "px")
    const dur = 0.9 + Math.random()*0.6
    d.style.animationDuration = dur + "s"
    document.body.appendChild(d)
    setTimeout(()=>d.remove(), dur*1000 + 50)
  }
}

/* small effect element placed at a point on the field */
function fxAt(x, y, className, ms, text){
  const e = document.createElement("div")
  e.className = className
  e.style.left = x + "px"
  e.style.top = y + "px"
  if(text) e.textContent = text
  carLayer.appendChild(e)
  setTimeout(()=>e.remove(), ms)
  return e
}

function addTileFx(k, className, ms){
  const c = tileCenter(k)
  return fxAt(c.x, c.y, className, ms)
}

/* 🌈 sprinkles dropped where the animal takes off */
function dropSprinkles(x, y, count){
  for(let i = 0; i < count; i++){
    const s = fxAt(x + (Math.random()*40 - 20), y + 26 + (Math.random()*10 - 5), "sprinkle", 900)
    s.style.background = pick(candyColors)
    s.style.setProperty("--rot", Math.random()*180 + "deg")
    s.style.setProperty("--mx", (Math.random()*50 - 25) + "px")
    s.style.setProperty("--my", (10 + Math.random()*20) + "px")
  }
}

/* 🐰 hop one tile (arc + squash) */
async function stepTo(p, k, ms = STEP_MS, trail = true){
  const from = tileCenter(p.position)
  const to = tileCenter(k)

  if(trail) dropSprinkles(from.x, from.y, 6)

  p.position = k
  p.el.style.transitionDuration = ms + "ms"
  p.el.style.left = to.x + "px"
  p.el.style.top = to.y + "px"
  p.el.style.setProperty("--s", 1)

  p.fx.animate([
    { transform:"translateY(0) scale(1.15,0.85)" },
    { transform:"translateY(-46px) scale(0.92,1.1)", offset:0.45 },
    { transform:"translateY(0) scale(1.18,0.82)", offset:0.88 },
    { transform:"translateY(0) scale(1,1)" }
  ], { duration:ms, easing:"ease-out" })

  await wait(ms + 40)
}


/* ===================================================== */
/* 🪧 SPECIAL TILE POPUP — candy wrapper box over the field */
/* ===================================================== */

const fieldOverlay = document.createElement("div")
fieldOverlay.id = "fieldOverlay"
document.body.appendChild(fieldOverlay)

function coverField(el){
  const r = racetrack.getBoundingClientRect()
  el.style.left = r.left + "px"
  el.style.top = r.top + "px"
  el.style.width = r.width + "px"
  el.style.height = r.height + "px"
}

const SPECIALS = {
  fire:    { icon:"🔥", title:"HOT HOP!",      steps:FIRE_JUMP,    fx:"fire",    burst:["🔥","✨","🔥"] },
  zap:     { icon:"⚡", title:"ZOOM!",         steps:ZAP_JUMP,     fx:"zap",     burst:["⚡","✨","⚡"] },
  rainbow: { icon:"🌈", title:"RAINBOW RIDE!", steps:RAINBOW_JUMP, fx:"rainbow", burst:["🌈","🍭","✨","🍬"] },
  rocket:  { icon:"🚀", title:"SWEET ROCKET!", steps:"?",          fx:"rocket",  burst:["🚀","🍭","⭐","🍬"], line:"Where will you land?" }
}

async function specialPopup(type){

  const s = SPECIALS[type]
  coverField(fieldOverlay)
  fieldOverlay.innerHTML = `
    <div class="sp-rays ${s.fx}"></div>
    <div class="sp-box sp-${s.fx}">
      <div class="sp-icon">${s.icon}</div>
      <div class="sp-title">${s.title}</div>
      <div class="sp-steps">${s.line ? s.line : `<span class="sp-num">+${s.steps}</span> step${s.steps === 1 ? "" : "s"}`}</div>
    </div>`
  fieldOverlay.classList.add("show")

  burstEmoji(fieldOverlay.querySelector(".sp-box"), s.burst, 22)

  await wait(2000)

  fieldOverlay.classList.add("hide")
  await wait(300)
  fieldOverlay.className = ""
  fieldOverlay.innerHTML = ""
}


/* ===================================================== */
/* 🔥 +1 HOT HOP — hot feet bounces, then one giant hop */
/* ===================================================== */

async function fireBonus(p){

  const last = trackPath.length - 1
  addTileFx(p.position, "heat-rings", 2400)
  p.el.classList.add("hot")

  /* 3 quick "ouch, hot!" hops on the spot */
  const hotHops = async ()=>{
    for(let i = 0; i < 3; i++){
      const c = tileCenter(p.position)
      fxAt(c.x + (Math.random()*30 - 15), c.y + 30, "pop-emoji", 700, "🔥")
      await p.fx.animate([
        { transform:"translateY(0) scale(1.2,0.8)" },
        { transform:"translateY(-44px) scale(0.92,1.1)" },
        { transform:"translateY(0) scale(1.2,0.8)" }
      ], { duration:360, easing:"ease-in-out" }).finished
    }
  }
  await specialPopup("fire")
  await hotHops()                      // 3 hops on the fire tile first…
  await wait(150)

  /* …then one giant tall hop forward with a flame trail */
  const target = Math.min(p.position + FIRE_JUMP, last)
  const from = tileCenter(p.position), to = tileCenter(target)
  p.position = target
  p.el.style.transition = "none"
  p.el.style.left = to.x + "px"
  p.el.style.top = to.y + "px"

  const ms = 900
  const peak = Math.min(from.y, to.y) - 150
  const trail = setInterval(()=>{
    const r = p.el.getBoundingClientRect(), L = carLayer.getBoundingClientRect()
    fxAt(r.left + r.width/2 - L.left, r.top + r.height/2 - L.top + 20, "pop-emoji small", 700, "🔥")
  }, 70)
  p.fx.animate([
    { transform:"rotate(0) scale(1)" },
    { transform:"rotate(-12deg) scale(1.5)", offset:0.5 },
    { transform:"rotate(0) scale(1)" }
  ], { duration:ms, easing:"ease-in-out" })
  await p.el.animate([
    { left:from.x + "px", top:from.y + "px", easing:"cubic-bezier(.3,0,.6,1)" },
    { left:(from.x + to.x)/2 + "px", top:peak + "px", offset:0.5, easing:"cubic-bezier(.4,0,.7,1)" },
    { left:to.x + "px", top:to.y + "px" }
  ], { duration:ms }).finished
  clearInterval(trail)

  p.el.style.transition = ""
  p.el.classList.remove("hot")
  addTileFx(p.position, "candy-puff", 900)
  burstEmoji(p.el, ["🔥","🍬","✨"], 14)
}


/* ===================================================== */
/* ⚡ +2 ZOOM — curls into a spinning candy ball and zooms */
/* ===================================================== */

async function zapBonus(p){

  const last = trackPath.length - 1
  addTileFx(p.position, "zap-burst", 2200)
  p.el.classList.add("zappy")

  /* shrink into a spinning ball */
  const ball = p.fx.animate([
    { transform:"rotate(0deg) scale(1)" },
    { transform:"rotate(1440deg) scale(0.6)" }
  ], { duration:900, easing:"ease-in", fill:"forwards" })
  await specialPopup("zap")
  await ball.finished

  const spinLoop = p.fx.animate([
    { transform:"rotate(0deg) scale(0.6)" },
    { transform:"rotate(360deg) scale(0.6)" }
  ], { duration:130, iterations:Infinity })

  /* zoom along the road leaving a candy-stripe streak + ⚡ */
  for(let i = 0; i < ZAP_JUMP && p.position < last; i++){
    const a = tileCenter(p.position), b = tileCenter(p.position + 1)
    const len = Math.hypot(b.x - a.x, b.y - a.y)
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI
    const streak = fxAt(a.x, a.y, "candy-streak", 1200)
    streak.style.width = len + "px"
    streak.style.transform = `rotate(${ang}deg)`
    for(let z = 0; z < 6; z++){
      setTimeout(()=>{
        const t = Math.random()
        const e = fxAt(a.x + (b.x - a.x)*t, a.y + (b.y - a.y)*t, "zap-shot", 900, "⚡")
        const ang2 = Math.random()*Math.PI*2, dist = 50 + Math.random()*90
        e.style.setProperty("--x", Math.cos(ang2)*dist + "px")
        e.style.setProperty("--y", Math.sin(ang2)*dist + "px")
        e.style.fontSize = "88px"      // grows to the animal's size
      }, z*30)
    }
    await stepTo(p, p.position + 1, 260, false)
  }

  spinLoop.cancel(); ball.cancel()

  /* BOING! pop back to full size */
  await p.fx.animate([
    { transform:"scale(0.6)" },
    { transform:"scale(1.5,0.7)", offset:0.35 },
    { transform:"scale(0.85,1.25)", offset:0.65 },
    { transform:"scale(1)" }
  ], { duration:600, easing:"ease-out" }).finished
  burstEmoji(p.el, ["⚡","✨","🍬"], 16)
  p.el.classList.remove("zappy")
}


/* ===================================================== */
/* 🌈 +3 RAINBOW RIDE — slides over a rainbow bridge */
/* ===================================================== */

const rainbowColors = ["#ff595e","#ff924c","#ffca3a","#8ac926","#1982c4","#6a4c93","#ffffff"]

/* point on a curved (quadratic) path */
function curvePoint(a, c, b, t){
  const u = 1 - t
  return { x: u*u*a.x + 2*u*t*c.x + t*t*b.x, y: u*u*a.y + 2*u*t*c.y + t*t*b.y }
}

/* 🌈 draws a real rainbow arc (6 bands) between two points.
   It bends upward — or sideways (towards the middle of the field) on up/down roads. */
function drawRainbow(from, to){
  const dx = to.x - from.x, dy = to.y - from.y
  const dist = Math.hypot(dx, dy) || 1
  const dir = { x: dx/dist, y: dy/dist }
  let n = { x: -dir.y, y: dir.x }                       // perpendicular
  if(Math.abs(dir.x) > 0.35){
    if(n.y > 0) n = { x: -n.x, y: -n.y }               // bend upward
  }else{
    const midX = (from.x + to.x)/2
    const towardCentre = midX > racetrack.offsetWidth/2 ? -1 : 1
    if(Math.sign(n.x) !== towardCentre) n = { x: -n.x, y: -n.y }
  }

  let h = Math.max(110, dist*0.5)
  const mid = { x:(from.x + to.x)/2, y:(from.y + to.y)/2 }
  if(mid.y + n.y*h < -70) h = Math.max(60, (mid.y + 70) / -n.y)   // don't fly too far above
  const ctrl = { x: mid.x + n.x*2*h, y: mid.y + n.y*2*h }

  const NS = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(NS, "svg")
  svg.setAttribute("class", "rainbow-svg")
  svg.setAttribute("width", racetrack.offsetWidth)
  svg.setAttribute("height", racetrack.offsetHeight)

  const bands = ["#ff595e","#ff924c","#ffca3a","#8ac926","#1982c4","#6a4c93"]
  const BAND = 9
  const shift = (pt, o) => ({ x: pt.x + n.x*o, y: pt.y + n.y*o })
  bands.forEach((col, i)=>{
    const o = (2.5 - i) * BAND                          // red on the outside
    const A = shift(from, o), C = shift(ctrl, o), B = shift(to, o)
    const path = document.createElementNS(NS, "path")
    path.setAttribute("d", `M ${A.x} ${A.y} Q ${C.x} ${C.y} ${B.x} ${B.y}`)
    path.setAttribute("stroke", col)
    path.setAttribute("stroke-width", BAND + 1)
    path.setAttribute("fill", "none")
    path.setAttribute("stroke-linecap", "round")
    svg.appendChild(path)
  })
  carLayer.appendChild(svg)

  const topOff = 2.5 * BAND + BAND/2                    // outer (red) edge = the road
  return { svg, n, a: shift(from, topOff), c: shift(ctrl, topOff), b: shift(to, topOff) }
}

async function rainbowBonus(p){

  const last = trackPath.length - 1
  addTileFx(p.position, "rainbow-ring", 2400)
  burstEmoji(p.el, ["🌈","✨"], 10)

  candyRain(2600, rainbowColors)             // 🌈 +3 is the best boost — celebrate!
  await specialPopup("rainbow")

  const target = Math.min(p.position + RAINBOW_JUMP, last)
  const from = tileCenter(p.position), to = tileCenter(target)

  /* 🌈 the rainbow grows in */
  const rb = drawRainbow(from, to)
  await wait(700)

  /* 🐰 ride along the curve, sitting on top of the rainbow */
  const RIDE = 44                              // lift so the animal sits on the band
  const frames = []
  for(let i = 0; i <= 48; i++){
    const t = i / 48
    const pt = curvePoint(rb.a, rb.c, rb.b, t)
    const p2 = curvePoint(rb.a, rb.c, rb.b, Math.min(1, t + 0.02))
    const p1 = curvePoint(rb.a, rb.c, rb.b, Math.max(0, t - 0.02))
    let tilt = Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180 / Math.PI
    if(tilt > 90) tilt -= 180
    if(tilt < -90) tilt += 180
    tilt = Math.max(-35, Math.min(35, tilt))          // gentle lean, never sideways
    const lift = RIDE * Math.sin(Math.PI * t)
    frames.push({
      left: (pt.x + rb.n.x*lift) + "px",
      top:  (pt.y + rb.n.y*lift) + "px",
      transform:`translate(-50%,-50%) rotate(${tilt}deg)`
    })
  }
  /* start and end exactly on the tiles */
  frames[0] = { left: from.x + "px", top: from.y + "px", transform:"translate(-50%,-50%) rotate(0deg)" }
  frames[frames.length - 1] = { left: to.x + "px", top: to.y + "px", transform:"translate(-50%,-50%) rotate(0deg)" }

  p.position = target
  p.el.style.transition = "none"
  p.el.style.left = to.x + "px"
  p.el.style.top = to.y + "px"

  const sparkle = setInterval(()=>{
    const r = p.el.getBoundingClientRect(), L = carLayer.getBoundingClientRect()
    fxAt(r.left + r.width/2 - L.left + (Math.random()*30 - 15), r.top + r.height/2 - L.top + (Math.random()*30 - 15), "pop-emoji small", 800, pick(["✨","⭐","🍬"]))
  }, 80)
  await p.el.animate(frames, { duration:2200, easing:"ease-in-out" }).finished
  clearInterval(sparkle)
  p.el.style.transition = ""

  /* 🎉 rainbow celebration on landing */
  addTileFx(p.position, "rainbow-ring", 2000)
  burstEmoji(p.el, ["🌈","⭐","✨","🍭"], 26)
  burstDots(p.el, 50, rainbowColors)
  candyRain(2000, rainbowColors)
  rb.svg.classList.add("fade")
  setTimeout(()=>rb.svg.remove(), 700)
  await wait(500)
}


/* ===================================================== */
/* 🎯 LANDING — pink glow + jelly squish + candy pop */
/* ===================================================== */

async function landHighlight(p){
  const tile = tileEls[trackPath[p.position].key]
  tile.classList.add("landed-glow")
  p.fx.animate([
    { transform:"scale(1,1)" },
    { transform:"scale(1.35,0.7)" },
    { transform:"scale(0.8,1.25)" },
    { transform:"scale(1.15,0.88)" },
    { transform:"scale(0.95,1.05)" },
    { transform:"scale(1,1)" }
  ], { duration:900, easing:"ease-in-out" })
  await wait(1400)
  tile.classList.remove("landed-glow")
}


/* ===================================================== */
/* 🐰 ONE TURN */
/* ===================================================== */

async function moveTurn(p, steps){

  const last = trackPath.length - 1
  p.moving = true
  layoutCars()

  for(let s = 0; s < steps && p.position < last; s++){
    await stepTo(p, p.position + 1)
  }

  /* 🔥 ⚡ 🌈 bonus (once per turn) */
  const special = specialAt[p.position]
  if(special && p.position < last){
    await wait(250)
    if(special === "fire") await fireBonus(p)
    else if(special === "zap") await zapBonus(p)
    else if(special === "rocket") await rocketBonus(p)
    else await rainbowBonus(p)
  }

  p.moving = false
  layoutCars()
  await landHighlight(p)

  if(p.position >= last) await finishPlayer(p)

  endTurn()
}


/* ===================================================== */
/* 🏆 FINISH */
/* ===================================================== */

async function finishPlayer(p){

  p.finished = true
  finishedPlayers.push(p)
  p.rank = finishedPlayers.length
  p.el.classList.add("finished")
  p.el.classList.remove("my-turn")

  const medal = ["🥇","🥈","🥉"][p.rank - 1] || "🏅"
  const toast = document.createElement("div")
  toast.className = "popup finish-toast"
  toast.innerHTML = `<div class="popup-content toast-box">
      <div class="toast-car">${p.emoji}</div>
      <div class="toast-text">${medal} Finished #${p.rank}!</div>
    </div>`
  document.body.appendChild(toast)
  const box = toast.querySelector(".toast-box")
  burstEmoji(box, candyEmojis, 30)
  setTimeout(()=>burstDots(box, 70), 500)
  if(p.rank === 1) candyRain(10000)        // 🏆 winner: 10 seconds of candy confetti
  await wait(2600)
  toast.remove()

  const racing = players.filter(q => !q.finished)
  if(racing.length <= 1){
    racing.forEach(q=>{
      q.finished = true
      finishedPlayers.push(q)
      q.rank = finishedPlayers.length
    })
    gameOver = true
  refreshTools()
    showRankingPopup()
  }
}

function showRankingPopup(){
  const pop = document.createElement("div")
  pop.className = "popup"
  pop.innerHTML = `
    <div class="popup-content results">
      <h2>🍭 Candy Race Results</h2>
      ${finishedPlayers.map(p => `<p class="rank-row">${["🥇","🥈","🥉"][p.rank-1] || p.rank + "."} <span>${p.emoji}</span></p>`).join("")}
      <div class="results-btns">
        <button id="playAgainBtn">🔄 Play Again</button>
        <button onclick="window.location.href='main.html'">Back to Main Menu</button>
      </div>
    </div>`
  document.body.appendChild(pop)
  burstEmoji(pop.querySelector(".popup-content"), candyEmojis, 30)
  candyRain(10000)
  pop.querySelector("#playAgainBtn").onclick = ()=>{
    pop.remove()
    newRace()
  }
}


/* ===================================================== */
/* 🛑 END GAME — closest to the 🏆 wins */
/* ===================================================== */

document.getElementById("endGameBtn").onclick = ()=>{

  if(!gameStarted || gameOver) return
  if(diceState === "rolling") return
  if(!confirm("End the race now? The animal closest to the 🏆 wins!")) return

  gameOver = true
  refreshTools()
  disableDice()

  players
    .filter(q => !q.finished)
    .sort((a, b) => b.position - a.position)
    .forEach(q=>{
      q.finished = true
      finishedPlayers.push(q)
      q.rank = finishedPlayers.length
      q.el.classList.remove("my-turn")
    })

  showRankingPopup()
}


/* ===================================================== */
/* 🔁 TURNS */
/* ===================================================== */

function endTurn(){

  if(gameOver) return

  do{
    currentPlayer = (currentPlayer + 1) % players.length
  }while(players[currentPlayer].finished)

  disableDice()
  updateTurnUI()
  resetRoundTools()

  isBoardLocked = false
  currentIndex = (currentIndex + 1) % words.length
  loadWord(words[currentIndex])
}

function newRace(){
  gameOver = false
  finishedPlayers = []
  currentPlayer = 0
  buildTrack()
  placeCars()
  disableDice()
  resetRoundTools()
  setFace(dice, 1)
  updateTurnUI()
  isBoardLocked = false
  loadWord(words[currentIndex])
}

function startGame(){
  gameStarted = true
  newRace()
}

document.getElementById("shuffleTrackBtn").onclick = ()=>{
  if(!gameStarted || diceState === "rolling") return
  shortTrack = false
  newRace()
}

document.getElementById("shortTrackBtn").onclick = ()=>{
  if(!gameStarted || diceState === "rolling") return
  shortTrack = true
  newRace()
}


/* ===================================================== */
/* ✨ IDLE SPARKLES — the active animal gives off little hearts & sparkles */
/* ===================================================== */

setInterval(()=>{
  if(!gameStarted || gameOver || !carLayer) return
  const p = players[currentPlayer]
  if(!p || !p.el || p.moving || p.finished) return
  if(Math.random() < 0.6){
    const L = carLayer.getBoundingClientRect(), r = p.el.getBoundingClientRect()
    const e = fxAt(r.left + r.width/2 - L.left + (Math.random()*60 - 30), r.top + 10 - L.top, "float-up", 1600, pick(["✨","💗","🍬","✨","💕"]))
    e.style.setProperty("--mx", (Math.random()*40 - 20) + "px")
    e.style.fontSize = (24 + Math.random()*16) + "px"
  }
}, 300)



/* ===================================================== */
/* 🎨 50 NEW CANDY / TREAT LAND THEMES + the original     */
/* ===================================================== */

const THEMES = [{"key": "candy", "icon": "🍭", "name": "Candy Game", "bt": "#fff7fc", "bb": "#f5f9ff", "g1": "#fef9ff", "g2": "#e0f7ff", "c": ["#4db8ff", "#ff6fb3", "#b266ff", "#ffec66"], "hb": "#ff6fb3", "fx": "twinkle", "an": "squish", "bg": ["🍭", "🍬"], "deco": ["🍬", "🍭", "🍫", "🍩", "🧁", "🍪", "🍬", "🍭"]}, {"key": "gumdrop", "icon": "👑", "name": "Gumdrop Kingdom", "bt": "#fff0f6", "bb": "#f3e8ff", "g1": "#ffe3f1", "g2": "#e6d4ff", "c": ["#ff5fa2", "#8e6bff", "#2fd3a6", "#ffd23f"], "hb": "#8e6bff", "fx": "twinkle", "an": "jelly", "bg": ["🍬", "👑"], "deco": ["👑", "🍬", "🏰", "🍭", "💎", "🎀", "🍬", "⭐"]}, {"key": "lollipop", "icon": "🍭", "name": "Lollipop Forest", "bt": "#e8ffe8", "bb": "#fff0fb", "g1": "#e5ffe0", "g2": "#ffe0f3", "c": ["#ff4d8d", "#ff9f1c", "#2ec4b6", "#9b5de5"], "hb": "#2ec4b6", "fx": "twinkle", "an": "sway", "bg": ["🍭", "🌳"], "deco": ["🍭", "🍭", "🌳", "🍬", "🌸", "🦋", "🍃", "🍭"]}, {"key": "cottoncandy", "icon": "☁️", "name": "Cotton Candy Clouds", "bt": "#e8f4ff", "bb": "#ffeaf6", "g1": "#ffffff", "g2": "#ffd9ef", "c": ["#7fd1ff", "#ff9ed2", "#c6a6ff", "#fff3a6"], "hb": "#7fb6ff", "fx": "drift", "an": "float", "bg": ["☁️", "💭"], "deco": ["☁️", "🎈", "🌈", "🍥", "🪁", "🕊️", "🦋", "⭐"]}, {"key": "chocriver", "icon": "🍫", "name": "Chocolate River", "bt": "#fff1e0", "bb": "#f5e1c8", "g1": "#d7a77a", "g2": "#a8704a", "c": ["#6d3b1f", "#ff7aa8", "#ffcf6b", "#5ec8c8"], "hb": "#8d5524", "fx": "shimmer", "an": "bob", "bg": ["🍫", "🍓"], "deco": ["🍫", "🍓", "🍌", "🍩", "🥜", "🍪", "🍫", "🍮"]}, {"key": "gingerbread", "icon": "🍪", "name": "Gingerbread Village", "bt": "#fff1dc", "bb": "#f9e0c0", "g1": "#f3c58f", "g2": "#d99a56", "c": ["#c0562b", "#ffffff", "#ff4d6d", "#4caf50"], "hb": "#c0562b", "fx": "twinkle", "an": "sway", "bg": ["🍪", "🏠"], "deco": ["🍪", "🏠", "🎄", "⛄", "🍬", "🔔", "🧁", "⭐"]}, {"key": "sherbet", "icon": "🍧", "name": "Rainbow Sherbet Hills", "bt": "#fff0e6", "bb": "#eaf8ff", "g1": "#ffe0cc", "g2": "#ffc9dc", "c": ["#ff9a5c", "#ff6fb3", "#7fd1ff", "#9be37a"], "hb": "#ff8a5c", "fx": "pulse", "an": "hop", "bg": ["🍧", "🍨"], "deco": ["🍧", "🍨", "🍦", "🍓", "🍊", "🍋", "🍇", "🍧"]}, {"key": "marshmallow", "icon": "⛰️", "name": "Marshmallow Mountain", "bt": "#f3f6ff", "bb": "#ffffff", "g1": "#ffffff", "g2": "#e8ecff", "c": ["#ffa3c9", "#a3d4ff", "#ffe08a", "#c8f0b8"], "hb": "#8aa4ff", "fx": "drift", "an": "bob", "bg": ["⛰️", "☁️"], "deco": ["⛰️", "🏔️", "☁️", "❄️", "🦙", "🌨️", "🍥", "⭐"]}, {"key": "sugarplum", "icon": "🏰", "name": "Sugar Plum Palace", "bt": "#f6ecff", "bb": "#ffeef7", "g1": "#efe0ff", "g2": "#ffd9f0", "c": ["#a45de0", "#ff6fb3", "#ffd166", "#58c9d9"], "hb": "#a45de0", "fx": "twinkle", "an": "float", "bg": ["🏰", "💜"], "deco": ["🏰", "👑", "🍇", "💜", "🎀", "🍬", "🌟", "🦢"]}, {"key": "jellybean", "icon": "🫘", "name": "Jellybean Jungle", "bt": "#eaffea", "bb": "#fff6e0", "g1": "#d8ffd0", "g2": "#fff0c2", "c": ["#ff4d4d", "#ffd93d", "#4cd964", "#5ac8fa"], "hb": "#4cd964", "fx": "twinkle", "an": "bounce", "bg": ["🫘", "🌴"], "deco": ["🌴", "🦜", "🫘", "🍬", "🦋", "🌺", "🐒", "🍭"]}, {"key": "licorice", "icon": "🍬", "name": "Licorice Lane", "bt": "#f2f0ff", "bb": "#fff0f5", "g1": "#e8e4f8", "g2": "#d4cdf2", "c": ["#3b3355", "#ff5c8a", "#ffffff", "#7c5cff"], "hb": "#5c4b8a", "fx": "pulse", "an": "swing", "bg": ["🍬", "🎩"], "deco": ["🍬", "🎩", "🎪", "🎠", "🦄", "🎡", "🍭", "🎈"]}, {"key": "caramel", "icon": "🍯", "name": "Caramel Canyon", "bt": "#fff2d6", "bb": "#ffe3b3", "g1": "#ffd68a", "g2": "#e8a53c", "c": ["#c77b1e", "#ffefb0", "#ff7b54", "#7a4a1e"], "hb": "#d4861e", "fx": "shimmer", "an": "sway", "bg": ["🍯", "🍮"], "deco": ["🍯", "🍮", "🌵", "🐪", "🏜️", "🍬", "🧈", "🌞"]}, {"key": "candycane", "icon": "🎄", "name": "Candy Cane Lane", "bt": "#e8f6ff", "bb": "#fff3f3", "g1": "#f8fcff", "g2": "#ffe3e3", "c": ["#e53935", "#ffffff", "#43a047", "#e53935"], "hb": "#e53935", "fx": "drift", "an": "swing", "bg": ["🎄", "🍬"], "deco": ["🎄", "🍬", "⛄", "🎁", "🔔", "🍭", "⭐", "🦌"]}, {"key": "bubblegum", "icon": "🫧", "name": "Bubblegum Bay", "bt": "#ffe5f4", "bb": "#e1f6ff", "g1": "#ffc2e6", "g2": "#ff9fd2", "c": ["#ff4fa3", "#7fd8ff", "#ffffff", "#c79bff"], "hb": "#ff4fa3", "fx": "rise", "an": "float", "bg": ["🫧", "🎈"], "deco": ["🫧", "🎈", "🐠", "🐙", "🐬", "🐚", "🍬", "⭐"]}, {"key": "honeyhive", "icon": "🍯", "name": "Honey Hive Hills", "bt": "#fffbe0", "bb": "#fff0c2", "g1": "#ffe680", "g2": "#ffc93c", "c": ["#ffb300", "#6d4c1f", "#fff3b0", "#ff8f00"], "hb": "#f9a825", "fx": "twinkle", "an": "bounce", "bg": ["🍯", "🐝"], "deco": ["🐝", "🍯", "🌻", "🌼", "🐞", "🦋", "🌷", "🍯"]}, {"key": "sprinklesky", "icon": "🌈", "name": "Sprinkle Sky", "bt": "#e6f4ff", "bb": "#fff0fb", "g1": "#ffffff", "g2": "#f0f7ff", "c": ["#ff595e", "#ffca3a", "#8ac926", "#1982c4"], "hb": "#6a4c93", "fx": "shimmer", "an": "float", "bg": ["🌈", "✨"], "deco": ["🌈", "☁️", "✨", "⭐", "🎈", "🦋", "🍬", "🌟"]}, {"key": "cupcake", "icon": "🧁", "name": "Cupcake Castle", "bt": "#fff0f5", "bb": "#fff8e1", "g1": "#ffe0ec", "g2": "#ffd0e0", "c": ["#ff6fb3", "#ffe66d", "#7cd6ff", "#b388ff"], "hb": "#ff6fb3", "fx": "pulse", "an": "jelly", "bg": ["🧁", "🍒"], "deco": ["🧁", "🍒", "🏰", "🎂", "🍓", "🎀", "🍰", "⭐"]}, {"key": "donutisland", "icon": "🍩", "name": "Donut Island", "bt": "#e0f7ff", "bb": "#fff3e0", "g1": "#ffe8c4", "g2": "#ffcf99", "c": ["#ff6fb3", "#6ed3ff", "#ffd34d", "#8e5bff"], "hb": "#ff7ab8", "fx": "shimmer", "an": "bob", "bg": ["🍩", "🌴"], "deco": ["🍩", "🌴", "🏝️", "🥥", "🍦", "🍩", "🐚", "🍍"]}, {"key": "strawberry", "icon": "🍓", "name": "Strawberry Fields", "bt": "#fff0f0", "bb": "#f0fff0", "g1": "#ffd6d6", "g2": "#ffb3b3", "c": ["#e53a4f", "#7bc043", "#ff8fa3", "#ffd6a5"], "hb": "#e53a4f", "fx": "twinkle", "an": "hop", "bg": ["🍓", "🌿"], "deco": ["🍓", "🍓", "🌿", "🐝", "🦋", "🌸", "🍰", "🍓"]}, {"key": "lemondrop", "icon": "🍋", "name": "Lemon Drop Lake", "bt": "#fffde0", "bb": "#e0f7ff", "g1": "#fff7a8", "g2": "#ffe55c", "c": ["#ffd400", "#7fd8ff", "#b6e86b", "#ffffff"], "hb": "#f2c200", "fx": "rise", "an": "bounce", "bg": ["🍋", "💧"], "deco": ["🍋", "🦆", "💧", "🌼", "🐸", "🍃", "🥤", "🍋"]}, {"key": "mintmoon", "icon": "🌙", "name": "Mint Choc Moon", "bt": "#e0fff4", "bb": "#d2f5e8", "g1": "#c8f5e4", "g2": "#9fe8cc", "c": ["#3fd0a8", "#6d4c3a", "#ffffff", "#a8f0d8"], "hb": "#2fb88f", "fx": "twinkle", "an": "float", "bg": ["🌙", "⭐"], "deco": ["🌙", "⭐", "🚀", "🛸", "🍫", "🌟", "🪐", "🍬"]}, {"key": "starburst", "icon": "⭐", "name": "Starburst Galaxy", "bt": "#ede7ff", "bb": "#ffe9f6", "g1": "#e8e0ff", "g2": "#d4c6ff", "c": ["#ff4fa3", "#ffb400", "#00c2ff", "#7c4dff"], "hb": "#7c4dff", "fx": "twinkle", "an": "spin", "bg": ["⭐", "🪐"], "deco": ["⭐", "🌟", "💫", "🪐", "🚀", "☄️", "🛸", "🌙"]}, {"key": "gummybear", "icon": "🐻", "name": "Gummy Bear Land", "bt": "#fff0e6", "bb": "#eaffea", "g1": "#ffe3cc", "g2": "#ffcfa3", "c": ["#ff5252", "#ffa726", "#9ccc65", "#ffee58"], "hb": "#ff7043", "fx": "twinkle", "an": "jelly", "bg": ["🐻", "🍬"], "deco": ["🐻", "🍬", "🍭", "🧸", "🍓", "🍯", "🌈", "🐻"]}, {"key": "burger", "icon": "🍔", "name": "Burger Land", "bt": "#fff1d6", "bb": "#ffe8d0", "g1": "#ffe2a8", "g2": "#ffc76b", "c": ["#e53935", "#fdd835", "#7cb342", "#8d5524"], "hb": "#e53935", "fx": "pulse", "an": "bounce", "bg": ["🍔", "🍟"], "deco": ["🍔", "🍟", "🥤", "🥬", "🍅", "🧀", "🌭", "🍔"]}, {"key": "fries", "icon": "🍟", "name": "Fry Fields", "bt": "#fff9d9", "bb": "#ffe9d9", "g1": "#ffeb99", "g2": "#ffd54f", "c": ["#ffca28", "#e53935", "#ffffff", "#fb8c00"], "hb": "#e53935", "fx": "shimmer", "an": "hop", "bg": ["🍟", "🥤"], "deco": ["🍟", "🍟", "🥤", "🍔", "🧂", "🍅", "🍦", "🍟"]}, {"key": "pizzaplanet", "icon": "🍕", "name": "Pizza Planet", "bt": "#fff0e0", "bb": "#ffe0d0", "g1": "#ffd9a8", "g2": "#ffb86b", "c": ["#d84315", "#ffd54f", "#66bb6a", "#ffffff"], "hb": "#d84315", "fx": "twinkle", "an": "spin", "bg": ["🍕", "🍅"], "deco": ["🍕", "🍅", "🧀", "🍄", "🫒", "🌿", "🚀", "🍕"]}, {"key": "tacotown", "icon": "🌮", "name": "Taco Town", "bt": "#fff4d6", "bb": "#e8f9e0", "g1": "#ffe9a0", "g2": "#ffd45c", "c": ["#ff7043", "#7cb342", "#ffd54f", "#e53935"], "hb": "#ef6c00", "fx": "twinkle", "an": "bounce", "bg": ["🌮", "🌶️"], "deco": ["🌮", "🌯", "🌶️", "🧀", "🥑", "🍅", "🌽", "🌮"]}, {"key": "hotdog", "icon": "🌭", "name": "Hot Dog Hill", "bt": "#fff0e6", "bb": "#fffbe0", "g1": "#ffd9b3", "g2": "#ffb877", "c": ["#e53935", "#ffd600", "#8d5524", "#ffffff"], "hb": "#e53935", "fx": "pulse", "an": "swing", "bg": ["🌭", "🥤"], "deco": ["🌭", "🥤", "🍟", "🍔", "🧅", "🍅", "🎈", "🌭"]}, {"key": "nuggets", "icon": "🍗", "name": "Nugget Nation", "bt": "#fff5dc", "bb": "#ffeacf", "g1": "#ffe2a1", "g2": "#ffc861", "c": ["#ff9800", "#e53935", "#ffd54f", "#8d6e63"], "hb": "#fb8c00", "fx": "shimmer", "an": "hop", "bg": ["🍗", "🍟"], "deco": ["🍗", "🍟", "🥤", "🥗", "🍯", "🍔", "🧂", "🍗"]}, {"key": "sushi", "icon": "🍣", "name": "Sushi Roll Road", "bt": "#eaf6ff", "bb": "#fff0f0", "g1": "#ffffff", "g2": "#ffe4e4", "c": ["#ff7a7a", "#4caf50", "#ffffff", "#ffb74d"], "hb": "#26a69a", "fx": "twinkle", "an": "bob", "bg": ["🍣", "🍙"], "deco": ["🍣", "🍙", "🍤", "🥢", "🐟", "🍱", "🍡", "🍣"]}, {"key": "ramen", "icon": "🍜", "name": "Ramen Rally", "bt": "#fff2dd", "bb": "#ffe6cc", "g1": "#ffe0b0", "g2": "#ffc678", "c": ["#ff7043", "#ffd54f", "#8bc34a", "#ffffff"], "hb": "#ef6c00", "fx": "pulse", "an": "jelly", "bg": ["🍜", "🥢"], "deco": ["🍜", "🥢", "🍥", "🥚", "🌶️", "🍲", "🧅", "🍜"]}, {"key": "parlour", "icon": "🍦", "name": "Ice Cream Parlour", "bt": "#fff0f5", "bb": "#e8f9ff", "g1": "#ffe1ee", "g2": "#d2f0ff", "c": ["#ff7aa8", "#7fd1ff", "#fff3a6", "#c6a6ff"], "hb": "#ff7aa8", "fx": "twinkle", "an": "jelly", "bg": ["🍦", "🍨"], "deco": ["🍦", "🍨", "🍧", "🍒", "🍓", "🥜", "🍪", "🍦"]}, {"key": "milkshake", "icon": "🥤", "name": "Milkshake Mile", "bt": "#ffeef4", "bb": "#fff9e6", "g1": "#ffd6e5", "g2": "#ffb8d2", "c": ["#ff6fa5", "#8be0ff", "#ffe066", "#b19cff"], "hb": "#ff6fa5", "fx": "rise", "an": "bob", "bg": ["🥤", "🍓"], "deco": ["🥤", "🍓", "🍒", "🍦", "🥛", "🍌", "🍫", "🥤"]}, {"key": "pancake", "icon": "🥞", "name": "Pancake Plaza", "bt": "#fff3dc", "bb": "#ffe8c9", "g1": "#ffe0a8", "g2": "#f5b86a", "c": ["#d68a2e", "#ffd54f", "#ff6f91", "#7a4a1e"], "hb": "#d68a2e", "fx": "twinkle", "an": "hop", "bg": ["🥞", "🍯"], "deco": ["🥞", "🍯", "🍓", "🧈", "🥛", "🍌", "🫐", "🥞"]}, {"key": "popcorn", "icon": "🍿", "name": "Popcorn Palace", "bt": "#fff7d6", "bb": "#ffe9e0", "g1": "#fff1a8", "g2": "#ffe066", "c": ["#e53935", "#ffffff", "#e53935", "#ffd600"], "hb": "#e53935", "fx": "pulse", "an": "bounce", "bg": ["🍿", "🎬"], "deco": ["🍿", "🎬", "🎟️", "🥤", "🎪", "🍫", "⭐", "🍿"]}, {"key": "pretzel", "icon": "🥨", "name": "Pretzel Paradise", "bt": "#fff1dc", "bb": "#e8f3ff", "g1": "#ffe0b8", "g2": "#e8b27a", "c": ["#a86a2b", "#ffffff", "#ffd54f", "#4fc3f7"], "hb": "#a86a2b", "fx": "shimmer", "an": "swing", "bg": ["🥨", "🧀"], "deco": ["🥨", "🧀", "🥖", "🍺", "🥐", "🥨", "🌭", "🥨"]}, {"key": "waffle", "icon": "🧇", "name": "Waffle World", "bt": "#fff3d9", "bb": "#ffeccf", "g1": "#ffdf9a", "g2": "#f0b45a", "c": ["#d9902f", "#ff6f91", "#fff3b0", "#7a4a1e"], "hb": "#d9902f", "fx": "twinkle", "an": "bob", "bg": ["🧇", "🍓"], "deco": ["🧇", "🍓", "🍯", "🧈", "🍦", "🍌", "🫐", "🧇"]}, {"key": "sandwich", "icon": "🥪", "name": "Sandwich Street", "bt": "#f1ffe6", "bb": "#fff6d9", "g1": "#e6f7c8", "g2": "#cfeb98", "c": ["#8bc34a", "#ff7043", "#ffd54f", "#8d6e63"], "hb": "#8bc34a", "fx": "twinkle", "an": "hop", "bg": ["🥪", "🥬"], "deco": ["🥪", "🥬", "🍅", "🧀", "🥓", "🥒", "🥖", "🥪"]}, {"key": "cookiecorner", "icon": "🍪", "name": "Cookie Corner", "bt": "#fff2e0", "bb": "#ffe9d0", "g1": "#f5d2a0", "g2": "#e0a868", "c": ["#8d5524", "#ffd54f", "#ff6f91", "#ffffff"], "hb": "#a0652a", "fx": "twinkle", "an": "jelly", "bg": ["🍪", "🥛"], "deco": ["🍪", "🥛", "🍫", "🧁", "🍩", "🍪", "🎂", "🍪"]}, {"key": "smoothie", "icon": "🥭", "name": "Smoothie Shack", "bt": "#fff9d9", "bb": "#e8ffe8", "g1": "#ffeaa0", "g2": "#ffcf5c", "c": ["#ff8f00", "#8bc34a", "#e91e63", "#7e57c2"], "hb": "#ff8f00", "fx": "rise", "an": "float", "bg": ["🥭", "🍓"], "deco": ["🥭", "🍓", "🥝", "🍍", "🍌", "🫐", "🥤", "🍑"]}, {"key": "birthday", "icon": "🎂", "name": "Birthday Cake Bash", "bt": "#fff0f5", "bb": "#fff9db", "g1": "#ffe0ee", "g2": "#ffd0e0", "c": ["#ff6fb3", "#ffd54f", "#4fc3f7", "#9ccc65"], "hb": "#ec407a", "fx": "twinkle", "an": "bounce", "bg": ["🎂", "🎈"], "deco": ["🎂", "🎈", "🎁", "🎉", "🕯️", "🧁", "🎊", "🍰"]}, {"key": "balloons", "icon": "🎈", "name": "Party Balloon Land", "bt": "#e8f4ff", "bb": "#fff0fb", "g1": "#fff8d9", "g2": "#ffe6f3", "c": ["#ff5252", "#448aff", "#ffd740", "#69f0ae"], "hb": "#448aff", "fx": "drift", "an": "float", "bg": ["🎈", "🎉"], "deco": ["🎈", "🎈", "🎉", "🎊", "🎁", "🪅", "🎀", "🎈"]}, {"key": "factory", "icon": "🏭", "name": "Candy Factory", "bt": "#e8f0ff", "bb": "#fff1f7", "g1": "#e4ecf7", "g2": "#cddaf0", "c": ["#ff4f8b", "#27c1d9", "#ffc41f", "#8a5cf5"], "hb": "#27a0d9", "fx": "pulse", "an": "bounce", "bg": ["🏭", "🍬"], "deco": ["🏭", "🍬", "🍭", "⚙️", "📦", "🚚", "🍫", "🍬"]}, {"key": "unicorn", "icon": "🦄", "name": "Unicorn Sprinkles", "bt": "#f6ecff", "bb": "#e8f9ff", "g1": "#f3e6ff", "g2": "#e0f0ff", "c": ["#ff6fd8", "#7ee0ff", "#ffe36e", "#b690ff"], "hb": "#b36bff", "fx": "shimmer", "an": "float", "bg": ["🦄", "🌈"], "deco": ["🦄", "🌈", "✨", "💖", "☁️", "🦋", "🍭", "⭐"]}, {"key": "watermelon", "icon": "🍉", "name": "Watermelon Beach", "bt": "#e9ffe9", "bb": "#fff0f0", "g1": "#ffd0d0", "g2": "#ff9fb0", "c": ["#ff4d6d", "#2e7d32", "#ffffff", "#212121"], "hb": "#e53a4f", "fx": "shimmer", "an": "bounce", "bg": ["🍉", "🏖️"], "deco": ["🍉", "🏖️", "🌴", "🍦", "⛱️", "🐚", "🍍", "🍉"]}, {"key": "bananasplit", "icon": "🍌", "name": "Banana Split Bay", "bt": "#fffbd9", "bb": "#ffeef0", "g1": "#fff3a0", "g2": "#ffe14d", "c": ["#ffd600", "#ff6fa5", "#6d4c3a", "#ffffff"], "hb": "#f2c200", "fx": "twinkle", "an": "jelly", "bg": ["🍌", "🍨"], "deco": ["🍌", "🍨", "🍫", "🍒", "🍓", "🥜", "🍦", "🍌"]}, {"key": "toffee", "icon": "🍎", "name": "Toffee Apple Orchard", "bt": "#ffeceb", "bb": "#f3ffe6", "g1": "#ffc9c0", "g2": "#ff9a8d", "c": ["#d32f2f", "#7cb342", "#ffd54f", "#8d5524"], "hb": "#d32f2f", "fx": "twinkle", "an": "hop", "bg": ["🍎", "🍯"], "deco": ["🍎", "🍏", "🍯", "🍬", "🐛", "🌳", "🍂", "🍎"]}, {"key": "grapesoda", "icon": "🍇", "name": "Grape Soda Springs", "bt": "#f3e8ff", "bb": "#e8f4ff", "g1": "#e6d4ff", "g2": "#cdb0ff", "c": ["#7e3ff2", "#ff6fb3", "#7fd8ff", "#ffe066"], "hb": "#7e3ff2", "fx": "rise", "an": "bob", "bg": ["🍇", "🫧"], "deco": ["🍇", "🫧", "🥤", "🍬", "🦋", "🍭", "🌟", "🍇"]}, {"key": "pineapple", "icon": "🍍", "name": "Pineapple Paradise", "bt": "#fff8d0", "bb": "#e0fff2", "g1": "#fff08a", "g2": "#ffd93d", "c": ["#ffc400", "#2fbf71", "#ff7043", "#ffffff"], "hb": "#f2a900", "fx": "shimmer", "an": "sway", "bg": ["🍍", "🌴"], "deco": ["🍍", "🌴", "🥥", "🍹", "🐚", "🌺", "🦜", "🍍"]}, {"key": "candyfactory", "icon": "🌈", "name": "Rainbow Candy Works", "bt": "#fff0fb", "bb": "#e8f6ff", "g1": "#fffdf0", "g2": "#fff0ff", "c": ["#ff5c8a", "#ffb703", "#06d6a0", "#118ab2"], "hb": "#e0399a", "fx": "twinkle", "an": "pulse", "bg": ["🌈", "🍬"], "deco": ["🌈", "🍬", "🍭", "🍫", "🍩", "🧁", "🍪", "🍡"]}, {"key": "popsicle", "icon": "🍡", "name": "Popsicle Pier", "bt": "#e6f9ff", "bb": "#fff0f4", "g1": "#d9f4ff", "g2": "#ffd9e6", "c": ["#29b6f6", "#ff6f91", "#ffd54f", "#66bb6a"], "hb": "#29b6f6", "fx": "rise", "an": "bob", "bg": ["🍡", "🌊"], "deco": ["🍡", "🍧", "🌊", "🐚", "🦀", "🏖️", "🍉", "🍡"]}]

/* 🍰 30 MORE THEMES */
THEMES.push(...[{"key": "mochi", "icon": "🍡", "name": "Mochi Meadow", "bt": "#fff0f6", "bb": "#f0fff4", "g1": "#ffe3ef", "g2": "#e6ffe9", "c": ["#ff8fb8", "#8be3a0", "#ffffff", "#ffd27f"], "hb": "#ff8fb8", "fx": "twinkle", "an": "jelly", "bg": ["🍡", "🌸"], "deco": ["🍡", "🌸", "🍵", "🐰", "🎋", "🍙", "🍥", "🍡"]}, {"key": "peanut", "icon": "🥜", "name": "Peanut Butter Park", "bt": "#fff4dc", "bb": "#ffeacc", "g1": "#f3d9a6", "g2": "#e0b878", "c": ["#b9772f", "#ff6f91", "#ffd54f", "#6fb7e8"], "hb": "#b9772f", "fx": "twinkle", "an": "hop", "bg": ["🥜", "🍯"], "deco": ["🥜", "🍞", "🍯", "🍓", "🐿️", "🌳", "🥛", "🥜"]}, {"key": "jamjar", "icon": "🫙", "name": "Jam Jar Jungle", "bt": "#ffecef", "bb": "#f2ffe8", "g1": "#ffc9d2", "g2": "#ff9fb0", "c": ["#d81b60", "#7e57c2", "#ff8f00", "#43a047"], "hb": "#d81b60", "fx": "twinkle", "an": "sway", "bg": ["🍓", "🫙"], "deco": ["🫙", "🍓", "🍇", "🍑", "🍒", "🌿", "🦋", "🫙"]}, {"key": "brownie", "icon": "🍫", "name": "Brownie Badlands", "bt": "#fff0e2", "bb": "#f3dcc6", "g1": "#d9a77a", "g2": "#a97142", "c": ["#5d3a1a", "#ff8fa3", "#ffe0a3", "#8fd3c8"], "hb": "#7b4a25", "fx": "shimmer", "an": "sway", "bg": ["🍫", "🌵"], "deco": ["🍫", "🍰", "🌵", "🥜", "🍪", "🏜️", "🥛", "🍫"]}, {"key": "pudding", "icon": "🍮", "name": "Pudding Planet", "bt": "#fff6d6", "bb": "#ffe6d0", "g1": "#ffe9a3", "g2": "#ffc965", "c": ["#f9a825", "#6d4c41", "#ff7aa8", "#ffffff"], "hb": "#f9a825", "fx": "pulse", "an": "jelly", "bg": ["🍮", "🪐"], "deco": ["🍮", "🪐", "⭐", "🚀", "🍒", "🌙", "🍯", "🍮"]}, {"key": "swissroll", "icon": "🍰", "name": "Swiss Roll Street", "bt": "#fff1f5", "bb": "#fff8e1", "g1": "#ffe0e9", "g2": "#ffd0dc", "c": ["#ff6f91", "#8d5524", "#fff3b0", "#ffffff"], "hb": "#ff6f91", "fx": "twinkle", "an": "bounce", "bg": ["🍰", "🍓"], "deco": ["🍰", "🍓", "🧁", "🎂", "🍒", "🍫", "🥛", "🍰"]}, {"key": "meringue", "icon": "🏔️", "name": "Meringue Mountains", "bt": "#f4f6ff", "bb": "#fff5fa", "g1": "#ffffff", "g2": "#f0eaff", "c": ["#ffb3d1", "#b3d9ff", "#ffe9a8", "#d7c4ff"], "hb": "#9b8cff", "fx": "drift", "an": "sway", "bg": ["🏔️", "☁️"], "deco": ["🏔️", "☁️", "🍥", "❄️", "🦙", "⛷️", "🍬", "⭐"]}, {"key": "macaron", "icon": "🧁", "name": "Macaron Market", "bt": "#fff0f7", "bb": "#effff8", "g1": "#ffe6f1", "g2": "#ddfff0", "c": ["#ff9ac1", "#9be8c8", "#c7a8ff", "#ffe08a"], "hb": "#ff7eb3", "fx": "twinkle", "an": "float", "bg": ["🧁", "🎀"], "deco": ["🧁", "🎀", "🌸", "🍬", "🥐", "☕", "🍓", "🧁"]}, {"key": "fudge", "icon": "🍫", "name": "Fudge Falls", "bt": "#fff1e6", "bb": "#e7f6ff", "g1": "#e9c9a8", "g2": "#c99567", "c": ["#6d3b1f", "#ff9a5c", "#ffd27f", "#5bc0de"], "hb": "#8b5a2b", "fx": "rise", "an": "bob", "bg": ["🍫", "💧"], "deco": ["🍫", "💧", "🌿", "🦆", "🍪", "🌈", "🍮", "🍫"]}, {"key": "taffy", "icon": "🍬", "name": "Taffy Pull Town", "bt": "#ffeaf3", "bb": "#e8f7ff", "g1": "#ffd0e6", "g2": "#ffb3d6", "c": ["#ff5fa2", "#4dc3ff", "#ffe34d", "#7be07b"], "hb": "#ff5fa2", "fx": "pulse", "an": "jelly", "bg": ["🍬", "🎪"], "deco": ["🍬", "🎪", "🎡", "🎈", "🍭", "🎠", "🍿", "🍬"]}, {"key": "butterscotch", "icon": "🍯", "name": "Butterscotch Bay", "bt": "#fff6d6", "bb": "#e1f6ff", "g1": "#ffe39a", "g2": "#ffc94d", "c": ["#e69500", "#4fc3f7", "#fff3b0", "#8d6e63"], "hb": "#e69500", "fx": "shimmer", "an": "bob", "bg": ["🍯", "🌊"], "deco": ["🍯", "🐚", "🦀", "⛵", "🌴", "🍦", "🐠", "🍯"]}, {"key": "rockcandy", "icon": "💎", "name": "Rock Candy Caves", "bt": "#eef0ff", "bb": "#f7ecff", "g1": "#e2e6ff", "g2": "#d0d4ff", "c": ["#7c8cff", "#ff7ac8", "#5ee0d0", "#ffe27a"], "hb": "#6f7cff", "fx": "twinkle", "an": "spin", "bg": ["💎", "⛏️"], "deco": ["💎", "⛏️", "🪨", "🔷", "💠", "⭐", "🍬", "💎"]}, {"key": "fizzy", "icon": "🏜️", "name": "Fizzy Sherbet Desert", "bt": "#fff4dc", "bb": "#ffe9ef", "g1": "#ffeabf", "g2": "#ffcf99", "c": ["#ff7b54", "#ff5fa2", "#ffd23f", "#3fc1c9"], "hb": "#ff7b54", "fx": "shimmer", "an": "sway", "bg": ["🌵", "🍋"], "deco": ["🌵", "🐪", "🍋", "🍊", "🌞", "🍧", "🦎", "🌵"]}, {"key": "sodapop", "icon": "🥤", "name": "Soda Pop Springs", "bt": "#e6fbff", "bb": "#fff0f6", "g1": "#cdf3ff", "g2": "#aee8fa", "c": ["#22b8cf", "#ff6b9d", "#ffd43b", "#94d82d"], "hb": "#22b8cf", "fx": "rise", "an": "bounce", "bg": ["🥤", "🫧"], "deco": ["🥤", "🫧", "🍒", "🍋", "🧊", "🍊", "🍬", "🥤"]}, {"key": "rootbeer", "icon": "🍺", "name": "Root Beer Float River", "bt": "#fff3e3", "bb": "#f3ebff", "g1": "#f1d5b5", "g2": "#d9b087", "c": ["#6b3e26", "#ffffff", "#ff7aa8", "#ffd27f"], "hb": "#8a5030", "fx": "rise", "an": "float", "bg": ["🥤", "🍦"], "deco": ["🥤", "🍦", "🫧", "🍒", "🦆", "🌿", "🍪", "🥤"]}, {"key": "lemonade", "icon": "🍋", "name": "Lemonade Stand Street", "bt": "#fffbd6", "bb": "#fff0e0", "g1": "#fff7a8", "g2": "#ffe96a", "c": ["#ffd400", "#ff8fa3", "#7fd8ff", "#a6e22e"], "hb": "#f2c200", "fx": "twinkle", "an": "hop", "bg": ["🍋", "🧊"], "deco": ["🍋", "🧊", "🥤", "🍓", "🌞", "🏠", "🐝", "🍋"]}, {"key": "hotchoc", "icon": "☕", "name": "Hot Chocolate Hills", "bt": "#fff1e8", "bb": "#e9f3ff", "g1": "#f1d3bd", "g2": "#dcae8c", "c": ["#7a4529", "#ff6f6f", "#ffffff", "#8fd1ff"], "hb": "#9b5b34", "fx": "drift", "an": "sway", "bg": ["☕", "❄️"], "deco": ["☕", "🍫", "🧁", "⛄", "🎄", "🍪", "🧣", "☕"]}, {"key": "smores", "icon": "🔥", "name": "S'mores Camp", "bt": "#fff1dc", "bb": "#e8f0ff", "g1": "#ffd9ae", "g2": "#f2b073", "c": ["#8d5524", "#ffffff", "#5d3a1a", "#ff8f00"], "hb": "#d2691e", "fx": "twinkle", "an": "pulse", "bg": ["🔥", "⛺"], "deco": ["🔥", "⛺", "🍫", "🌲", "🌙", "🎒", "🪵", "🍪"]}, {"key": "cereal", "icon": "🥣", "name": "Cereal Bowl Kingdom", "bt": "#fff7dc", "bb": "#e8f8ff", "g1": "#ffefb3", "g2": "#ffd966", "c": ["#ff7043", "#ffca28", "#66bb6a", "#42a5f5"], "hb": "#ff7043", "fx": "twinkle", "an": "bounce", "bg": ["🥣", "🥛"], "deco": ["🥣", "🥛", "🍓", "🍌", "🌾", "🐮", "☀️", "🥣"]}, {"key": "toaster", "icon": "🍞", "name": "Toaster Town", "bt": "#fff6e4", "bb": "#ffeed6", "g1": "#ffe2ae", "g2": "#f0bd72", "c": ["#d28a2e", "#ff6f61", "#ffe082", "#8d6e63"], "hb": "#d28a2e", "fx": "shimmer", "an": "hop", "bg": ["🍞", "🧈"], "deco": ["🍞", "🧈", "🍯", "🥚", "🥓", "🍓", "☕", "🍞"]}, {"key": "dumpling", "icon": "🥟", "name": "Dumpling Dale", "bt": "#fff3e6", "bb": "#eaf6ff", "g1": "#fff0d9", "g2": "#ffe0b5", "c": ["#ef6c00", "#43a047", "#ffffff", "#e53935"], "hb": "#ef6c00", "fx": "pulse", "an": "jelly", "bg": ["🥟", "🥢"], "deco": ["🥟", "🥢", "🍜", "🍵", "🏮", "🥡", "🍚", "🥟"]}, {"key": "curry", "icon": "🍛", "name": "Curry Corner", "bt": "#fff2d6", "bb": "#ffe9d6", "g1": "#ffe1a1", "g2": "#ffbf5c", "c": ["#e65100", "#ffd54f", "#66bb6a", "#ffffff"], "hb": "#e65100", "fx": "twinkle", "an": "bounce", "bg": ["🍛", "🌶️"], "deco": ["🍛", "🌶️", "🍚", "🥭", "🫓", "🍋", "🌿", "🍛"]}, {"key": "kebab", "icon": "🍢", "name": "Kebab Kingdom", "bt": "#fff0e3", "bb": "#f2ffe8", "g1": "#ffd9b8", "g2": "#ffb77a", "c": ["#e53935", "#ffb300", "#7cb342", "#8d5524"], "hb": "#e53935", "fx": "pulse", "an": "swing", "bg": ["🍢", "🏰"], "deco": ["🍢", "🏰", "🌶️", "🍅", "🧅", "🥙", "🍋", "🍢"]}, {"key": "bagel", "icon": "🥯", "name": "Bagel Boulevard", "bt": "#fff4e2", "bb": "#eaf4ff", "g1": "#f6dcb1", "g2": "#e5b872", "c": ["#c58a3a", "#ffffff", "#ff7a90", "#7ab8e8"], "hb": "#c58a3a", "fx": "twinkle", "an": "bob", "bg": ["🥯", "🧀"], "deco": ["🥯", "🧀", "🥓", "🥚", "🍅", "☕", "🥐", "🥯"]}, {"key": "nacho", "icon": "🧀", "name": "Nacho Nation", "bt": "#fff6d0", "bb": "#ffeee0", "g1": "#ffe680", "g2": "#ffc93c", "c": ["#ff9800", "#e53935", "#7cb342", "#ffd600"], "hb": "#ff9800", "fx": "pulse", "an": "bounce", "bg": ["🧀", "🌶️"], "deco": ["🧀", "🌶️", "🌽", "🥑", "🍅", "🌮", "🫘", "🧀"]}, {"key": "churro", "icon": "🍩", "name": "Churro Cove", "bt": "#fff1e3", "bb": "#e6f7ff", "g1": "#ffdcae", "g2": "#f2b472", "c": ["#d2691e", "#ff6f91", "#ffe082", "#5ec4e8"], "hb": "#d2691e", "fx": "shimmer", "an": "hop", "bg": ["🍩", "🌴"], "deco": ["🍩", "🍫", "🌴", "🐚", "🥥", "🍦", "🏖️", "🍩"]}, {"key": "onionring", "icon": "🧅", "name": "Onion Ring Road", "bt": "#fff6dd", "bb": "#ffeeda", "g1": "#ffe7a8", "g2": "#ffd06b", "c": ["#ef9a00", "#e53935", "#7cb342", "#ffffff"], "hb": "#ef9a00", "fx": "twinkle", "an": "spin", "bg": ["🧅", "🍔"], "deco": ["🧅", "🍔", "🍟", "🥤", "🍅", "🥬", "🧂", "🧅"]}, {"key": "boba", "icon": "🧋", "name": "Boba Bubble Town", "bt": "#f6ecff", "bb": "#ffeef4", "g1": "#eadcff", "g2": "#d5bcff", "c": ["#8e5bd6", "#ff7eb6", "#4d3a2e", "#ffe08a"], "hb": "#8e5bd6", "fx": "rise", "an": "float", "bg": ["🧋", "🫧"], "deco": ["🧋", "🫧", "🍓", "🥭", "🍵", "🧊", "🍡", "🧋"]}, {"key": "cheesecake", "icon": "🍰", "name": "Cheesecake Cliffs", "bt": "#fff9e0", "bb": "#ffeef2", "g1": "#fff0b3", "g2": "#ffdf80", "c": ["#f4b942", "#e53a4f", "#ffffff", "#7a4a1e"], "hb": "#e0a020", "fx": "twinkle", "an": "sway", "bg": ["🍰", "🍓"], "deco": ["🍰", "🍓", "🍒", "🫐", "🍯", "🌊", "🦅", "🍰"]}, {"key": "applepie", "icon": "🥧", "name": "Apple Pie Plains", "bt": "#ffeee8", "bb": "#f1ffe6", "g1": "#ffd4b0", "g2": "#f2a56d", "c": ["#c0392b", "#8bc34a", "#ffd54f", "#8d5524"], "hb": "#c0392b", "fx": "sway", "an": "sway", "bg": ["🥧", "🍎"], "deco": ["🥧", "🍎", "🍏", "🌳", "🍂", "🐿️", "🍦", "🥧"]}])

const DECO_ANIM = {
  squish:"candySquish", sway:"decoSway", bob:"decoBob", float:"decoFloat", hop:"decoHop",
  jelly:"decoJelly", pulse:"decoPulse", spin:"decoSpin", swing:"decoSwing", bounce:"decoBounce"
}

let activeTheme = THEMES[0]

function themeShade(hex, f){
  const n = parseInt(hex.slice(1), 16)
  let r = n>>16, g = (n>>8)&255, b = n&255
  const m = f<0 ? 0 : 255, t = Math.abs(f)
  r = Math.round(r + (m-r)*t); g = Math.round(g + (m-g)*t); b = Math.round(b + (m-b)*t)
  return "#" + ((1<<24) + (r<<16) + (g<<8) + b).toString(16).slice(1)
}

function emojiTile(e){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><text x='22' y='62' font-size='44' opacity='0.22'>${e[0]}</text><text x='94' y='132' font-size='44' opacity='0.22'>${e[1]}</text></svg>`
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`
}

function addDeco(div){
  const span = document.createElement("span")
  span.className = "deco"
  span.textContent = pick(candyEmojis)
  span.style.animationDuration = (1.6 + Math.random()*1.6) + "s"
  span.style.animationDelay = (-Math.random()*2) + "s"
  div.appendChild(span)
}

function redecorate(){
  document.querySelectorAll(".tile.grass").forEach(div=>{
    div.querySelectorAll(".deco").forEach(d=>d.remove())
    if(Math.random() < 0.26) addDeco(div)
  })
}

function applyTheme(key){
  const t = THEMES.find(x=>x.key === key) || THEMES[0]
  activeTheme = t
  candyEmojis = t.deco
  const st = document.documentElement.style
  st.setProperty("--bg1", t.bt)
  st.setProperty("--bg2", t.bb)
  st.setProperty("--bgpat", emojiTile(t.bg))
  st.setProperty("--bgmove", ["240px 160px","-240px 160px","0 -200px","200px 0"][t.key.length % 4])
  st.setProperty("--g1", t.g1)
  st.setProperty("--g2", t.g2)
  st.setProperty("--gbd", themeShade(t.g2, -0.05))
  t.c.forEach((c,i)=>st.setProperty("--c" + i, c))
  st.setProperty("--hb", t.hb)
  st.setProperty("--hbd", themeShade(t.hb, -0.3))
  st.setProperty("--acc1", themeShade(t.hb, 0.55))
  st.setProperty("--acc2", t.hb)
  st.setProperty("--txt", themeShade(t.hb, -0.45))
  st.setProperty("--decoanim", DECO_ANIM[t.an])
  racetrack.dataset.fx = t.fx
  redecorate()
}

const themeSelector = document.getElementById("themeSelector")
THEMES.forEach(t=>{
  const o = document.createElement("option")
  o.value = t.key
  o.textContent = t.icon + " " + t.name
  themeSelector.appendChild(o)
})
themeSelector.onchange = ()=>applyTheme(themeSelector.value)

/* ===================================================== */
/* 🔄 TAP THE POINTS BOX → it flips to show how to score  */
/* ===================================================== */

const legendBox = document.getElementById("legend")
legendBox.onclick = ()=>legendBox.classList.toggle("flipped")

/* ===================================================== */
/* 🎯 GO! / GET IT / MISS / PEEK (moderator tools)       */
/* ===================================================== */

let forceRoll = null        // "go" | "get" | "miss" | null
let plannedRoll = null
let peekShown = false

const goBtn   = document.getElementById("goBtn")
const getBtn  = document.getElementById("getItBtn")
const missBtn = document.getElementById("missBtn")
const peekBtn = document.getElementById("peekBtn")

const SPECIAL_ICON = { fire:"🔥", zap:"⚡", rainbow:"🌈", rocket:"🚀" }

function landingIndex(p, n){
  return Math.min(trackPath.length - 1, p.position + n)
}

/* GO!     = the exact roll that reaches the nearest special tile ahead (or the finish)
   GET IT  = 5 or 6 (preferring the one that lands on a special tile / the finish)
   MISS    = 2 or 3 (preferring the one that stays off special tiles)                  */
function computeRoll(p){
  const last = trackPath.length - 1
  const rnd = a => a[Math.floor(Math.random()*a.length)]
  if(forceRoll === "go"){
    let target = last
    for(let k = p.position + 1; k < last; k++){ if(specialAt[k]){ target = k; break } }
    return Math.max(1, Math.min(6, target - p.position))
  }
  if(forceRoll === "get"){
    const good = [5,6].filter(n=>{ const k = landingIndex(p,n); return k >= last || specialAt[k] })
    return rnd(good.length ? good : [5,6])
  }
  if(forceRoll === "miss"){
    const plain = [2,3].filter(n=>{ const k = landingIndex(p,n); return k < last && !specialAt[k] })
    return rnd(plain.length ? plain : [2,3])
  }
  return 1 + Math.floor(Math.random()*6)      // fair dice
}

function refreshTools(){
  const usable = gameStarted && !gameOver && diceState !== "rolling"
  ;[goBtn, getBtn, missBtn, peekBtn].forEach(b=>b.disabled = !usable)
  const btns = { go:goBtn, get:getBtn, miss:missBtn }
  Object.keys(btns).forEach(k=>{
    btns[k].classList.toggle("armed", forceRoll === k)
    btns[k].classList.toggle("muted", forceRoll !== null && forceRoll !== k)
  })
  if(peekShown && plannedRoll != null){
    const p = players[currentPlayer]
    const k = p ? landingIndex(p, plannedRoll) : 0
    const last = trackPath.length - 1
    const icon = k >= last ? "🏆" : (SPECIAL_ICON[specialAt[k]] || "")
    peekBtn.textContent = "🎲 " + plannedRoll + (icon ? " ➜ " + icon : "")
  }else{
    peekBtn.textContent = "PEEK"
  }
}

function resetRoundTools(){
  forceRoll = null
  plannedRoll = null
  peekShown = false
  refreshTools()
}

function setForce(mode){
  if(!gameStarted || gameOver || diceState === "rolling") return
  forceRoll = forceRoll === mode ? null : mode
  plannedRoll = (forceRoll || peekShown) ? computeRoll(players[currentPlayer]) : null
  refreshTools()
}

goBtn.onclick   = ()=>setForce("go")
getBtn.onclick  = ()=>setForce("get")
missBtn.onclick = ()=>setForce("miss")
peekBtn.onclick = ()=>{
  if(!gameStarted || gameOver || diceState === "rolling") return
  if(peekShown){ peekShown = false; refreshTools(); return }    // press again = hide
  if(plannedRoll == null) plannedRoll = computeRoll(players[currentPlayer])
  peekShown = true
  refreshTools()
}

/* ===================================================== */
/* 🚀 ROCKET — rare lucky dip: sweets light up, then BOOM */
/* ===================================================== */

const ROCKET_OFFSETS = [1, 2, 3, 4, 5]
const sweetLights = ["#ff6fb3","#4db8ff","#b266ff","#ffec66","#8be38b","#ff924c"]

async function rocketBonus(p){

  const last = trackPath.length - 1
  const here = p.position
  const keys = []
  for(let o = 1; o <= 5; o++) if(here + o <= last) keys.push(here + o)
  const target = pick(ROCKET_OFFSETS.map(o => here + o).filter(k => k <= last))

  await specialPopup("rocket")

  const colourOf = k => sweetLights[(k - here) % sweetLights.length]
  const light = async (k, ms, pop = true) => {
    const t = tileEls[trackPath[k].key]
    t.style.setProperty("--lc", colourOf(k))
    t.classList.add("candylight")
    if(pop){
      const c = tileCenter(k)
      fxAt(c.x + (Math.random()*24 - 12), c.y - 26, "pop-emoji small", 800, pick(candyEmojis))
    }
    await wait(ms)
    t.classList.remove("candylight")
  }

  /* 🍬 two sweet runs: up the road and back */
  for(let run = 0; run < 2; run++){
    for(const k of keys) await light(k, 110)
    for(const k of [...keys].reverse()) await light(k, 110)
  }

  /* 🎲 random flashes, slowing down, then the winner */
  let prev = -1
  for(let i = 0; i < 7; i++){
    let k
    do{ k = pick(keys) }while(keys.length > 1 && (k === prev || k === target))
    prev = k
    await light(k, 170 + i*60)
  }

  const tt = tileEls[trackPath[target].key]
  tt.style.setProperty("--lc", "#ffd23f")
  tt.classList.add("candylight", "cl-final")
  const off = target - here
  const c = tileCenter(target)
  const tag = fxAt(c.x, c.y - 70, "move-tag", 1800, "+" + off)
  burstEmoji(tt, ["🍭","🍬","⭐","🚀"], 16)
  await wait(1300)

  /* 🚀 fly there, hopping forward with a rocket underneath */
  const rocket = document.createElement("span")
  rocket.className = "under-rocket"
  rocket.textContent = "🚀"
  p.el.appendChild(rocket)
  while(p.position < target){
    await stepTo(p, p.position + 1, 300)
  }
  rocket.remove()
  tt.classList.remove("candylight", "cl-final")
  tag.remove()
  if(off >= 3) candyRain(1800)
}

/* ===================================================== */
/* 🚀 INIT */
/* ===================================================== */

loadWord(words[currentIndex])
initPlayerPopup()
applyTheme("candy")
refreshTools()

/* =========================================================================== */
/* 🍭 CANDY RACE ENGINE END */
/* =========================================================================== */
