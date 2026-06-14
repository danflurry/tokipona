const CARDS = [
  {
    "word": "a",
    "pos": "particle",
    "pron": "ah",
    "meaning": "ah; emotion marker; emphasis",
    "examples": [
      {
        "tp": "a!",
        "en": "ah! / oh!"
      },
      {
        "tp": "pona a!",
        "en": "excellent! / very good!"
      }
    ]
  },
  {
    "word": "akesi",
    "pos": "noun",
    "pron": "ah-keh-see",
    "meaning": "reptile, amphibian, non-cute animal",
    "examples": [
      {
        "tp": "akesi li lon telo.",
        "en": "The amphibian is in the water."
      },
      {
        "tp": "akesi suli li awen lon suno.",
        "en": "The big reptile stays in the sun."
      },
      {
        "tp": "mi lukin e akesi pimeja.",
        "en": "I see a dark, creepy animal."
      }
    ]
  },
  {
    "word": "ala",
    "pos": "modifier",
    "pron": "ah-lah",
    "meaning": "no, not, zero, none",
    "examples": [
      {
        "tp": "mi moku ala.",
        "en": "I am not eating."
      },
      {
        "tp": "jan ala li lon tomo.",
        "en": "No one is in the house."
      },
      {
        "tp": "mi jo e mani ala.",
        "en": "I have zero money."
      },
      {
        "tp": "ijo ala li pakala.",
        "en": "Nothing is broken."
      }
    ]
  },
  {
    "word": "alasa",
    "pos": "verb",
    "pron": "ah-lah-sah",
    "meaning": "hunt, gather, search",
    "examples": [
      {
        "tp": "ona li alasa e soweli.",
        "en": "They hunt an animal."
      },
      {
        "tp": "mi alasa e kili lon kasi.",
        "en": "I gather fruit from the plant."
      },
      {
        "tp": "sina alasa e lipu sina.",
        "en": "You search for your paper."
      }
    ]
  },
  {
    "word": "ale",
    "pos": "modifier",
    "pron": "ah-leh",
    "meaning": "all, every, abundance, everything",
    "examples": [
      {
        "tp": "jan ale li kama.",
        "en": "All the people are coming."
      },
      {
        "tp": "tenpo ale la mi sona lili.",
        "en": "Every time, I understand a little."
      },
      {
        "tp": "ona li jo e moku ale.",
        "en": "They have all the food."
      },
      {
        "tp": "ale li pona.",
        "en": "Everything is good."
      }
    ]
  },
  {
    "word": "anpa",
    "pos": "preposition / modifier",
    "pron": "ahn-pah",
    "meaning": "below, under, low, defeated",
    "examples": [
      {
        "tp": "soweli li lon anpa supa.",
        "en": "The animal is under the table."
      },
      {
        "tp": "ma anpa li lete.",
        "en": "The low land is cold."
      },
      {
        "tp": "jan utala li anpa.",
        "en": "The fighter is defeated."
      }
    ]
  },
  {
    "word": "ante",
    "pos": "modifier / verb",
    "pron": "ahn-teh",
    "meaning": "different, changed, other; to change",
    "examples": [
      {
        "tp": "mi wile e ijo ante.",
        "en": "I want a different thing."
      },
      {
        "tp": "tenpo li ante e jan.",
        "en": "Time changes people."
      },
      {
        "tp": "tomo ante li suli.",
        "en": "The other house is big."
      },
      {
        "tp": "mi ante e nasin mi.",
        "en": "I change my way."
      }
    ]
  },
  {
    "word": "anu",
    "pos": "particle",
    "pron": "ah-noo",
    "meaning": "or",
    "examples": [
      {
        "tp": "sina wile e telo anu moku?",
        "en": "Do you want water or food?"
      },
      {
        "tp": "ni li pona anu ike?",
        "en": "Is this good or bad?"
      }
    ]
  },
  {
    "word": "awen",
    "pos": "verb / modifier",
    "pron": "ah-wehn",
    "meaning": "stay, wait, keep, continue; remaining",
    "examples": [
      {
        "tp": "mi awen lon tomo.",
        "en": "I stay in the house."
      },
      {
        "tp": "o awen lili.",
        "en": "Wait a little."
      },
      {
        "tp": "mama li awen e moku.",
        "en": "The parent keeps the food."
      },
      {
        "tp": "ona li awen pali.",
        "en": "They continue working."
      }
    ]
  },
  {
    "word": "e",
    "pos": "particle",
    "pron": "eh",
    "meaning": "marks the direct object",
    "examples": [
      {
        "tp": "mi moku e kili.",
        "en": "I eat fruit."
      },
      {
        "tp": "ona li lukin e mi.",
        "en": "They see me."
      }
    ]
  },
  {
    "word": "en",
    "pos": "particle",
    "pron": "ehn",
    "meaning": "and; joins subjects",
    "examples": [
      {
        "tp": "mi en sina li toki.",
        "en": "You and I speak."
      },
      {
        "tp": "kili en telo li lon poki.",
        "en": "Fruit and water are in the container."
      }
    ]
  },
  {
    "word": "esun",
    "pos": "noun",
    "pron": "eh-soon",
    "meaning": "market, shop, trade",
    "examples": [
      {
        "tp": "mi tawa esun.",
        "en": "I go to the market."
      },
      {
        "tp": "esun ni li jo e pan.",
        "en": "This shop has bread."
      },
      {
        "tp": "jan li esun e kala.",
        "en": "The person trades fish."
      }
    ]
  },
  {
    "word": "ijo",
    "pos": "noun",
    "pron": "ee-yoh",
    "meaning": "thing, object, matter",
    "examples": [
      {
        "tp": "ijo ni li suli.",
        "en": "This thing is big."
      },
      {
        "tp": "mi pakala e ijo lili.",
        "en": "I broke a small object."
      },
      {
        "tp": "ijo li lon lawa mi.",
        "en": "A matter is on my mind."
      }
    ]
  },
  {
    "word": "ike",
    "pos": "modifier",
    "pron": "ee-keh",
    "meaning": "bad, negative, complicated",
    "examples": [
      {
        "tp": "ni li ike.",
        "en": "This is bad."
      },
      {
        "tp": "pilin ike li kama.",
        "en": "A negative feeling comes."
      },
      {
        "tp": "nasin ni li ike tawa mi.",
        "en": "This way is complicated for me."
      }
    ]
  },
  {
    "word": "ilo",
    "pos": "noun",
    "pron": "ee-loh",
    "meaning": "tool, device, machine",
    "examples": [
      {
        "tp": "mi kepeken ilo.",
        "en": "I use a tool."
      },
      {
        "tp": "ilo toki mi li pakala.",
        "en": "My phone/communication device is broken."
      },
      {
        "tp": "ilo suli li pali.",
        "en": "The big machine works."
      }
    ]
  },
  {
    "word": "insa",
    "pos": "noun",
    "pron": "een-sah",
    "meaning": "inside, center, stomach",
    "examples": [
      {
        "tp": "kili li lon insa poki.",
        "en": "The fruit is inside the box."
      },
      {
        "tp": "mi lon insa kulupu.",
        "en": "I am in the center of the group."
      },
      {
        "tp": "insa mi li ike.",
        "en": "My stomach feels bad."
      }
    ]
  },
  {
    "word": "jaki",
    "pos": "modifier",
    "pron": "yah-kee",
    "meaning": "dirty, gross, toxic",
    "examples": [
      {
        "tp": "telo jaki li lon anpa.",
        "en": "Dirty water is below."
      },
      {
        "tp": "ko ni li jaki.",
        "en": "This paste is gross."
      },
      {
        "tp": "kon jaki li kama tan poki.",
        "en": "Toxic/bad air comes from the container."
      }
    ]
  },
  {
    "word": "jan",
    "pos": "noun",
    "pron": "yahn",
    "meaning": "person, human, somebody",
    "examples": [
      {
        "tp": "jan li toki.",
        "en": "The person speaks."
      },
      {
        "tp": "jan pona mi li kama.",
        "en": "My friend is coming."
      },
      {
        "tp": "jan ala li sona.",
        "en": "Somebody? No one knows."
      }
    ]
  },
  {
    "word": "jelo",
    "pos": "modifier",
    "pron": "yeh-loh",
    "meaning": "yellow",
    "examples": [
      {
        "tp": "kili jelo li suwi.",
        "en": "The yellow fruit is sweet."
      },
      {
        "tp": "mi jo e len jelo.",
        "en": "I have yellow clothes."
      }
    ]
  },
  {
    "word": "jo",
    "pos": "verb",
    "pron": "yoh",
    "meaning": "have, contain, hold",
    "examples": [
      {
        "tp": "mi jo e telo.",
        "en": "I have water."
      },
      {
        "tp": "poki li jo e kili.",
        "en": "The container contains fruit."
      },
      {
        "tp": "o jo e ni.",
        "en": "Hold this."
      }
    ]
  },
  {
    "word": "kala",
    "pos": "noun",
    "pron": "kah-lah",
    "meaning": "fish, sea creature",
    "examples": [
      {
        "tp": "kala li tawa lon telo.",
        "en": "The fish moves in the water."
      },
      {
        "tp": "mi moku e kala.",
        "en": "I eat fish."
      },
      {
        "tp": "kala suli li lon telo suli.",
        "en": "A sea creature is in the ocean."
      }
    ]
  },
  {
    "word": "kalama",
    "pos": "noun / verb",
    "pron": "kah-lah-mah",
    "meaning": "sound, noise, voice; to make sound",
    "examples": [
      {
        "tp": "kalama li suli.",
        "en": "The sound is loud."
      },
      {
        "tp": "mi kute e kalama ike.",
        "en": "I hear a bad noise."
      },
      {
        "tp": "ona li kalama kepeken uta.",
        "en": "They make sound with their mouth."
      },
      {
        "tp": "kalama ona li pona.",
        "en": "Their voice sounds good."
      }
    ]
  },
  {
    "word": "kama",
    "pos": "verb",
    "pron": "kah-mah",
    "meaning": "come, become, arrive, happen",
    "examples": [
      {
        "tp": "mi kama tawa tomo.",
        "en": "I come to the house."
      },
      {
        "tp": "jan lili li kama suli.",
        "en": "The child becomes grown."
      },
      {
        "tp": "ona li kama lon tenpo pimeja.",
        "en": "They arrive at night."
      },
      {
        "tp": "pakala li kama.",
        "en": "An accident happens."
      }
    ]
  },
  {
    "word": "kasi",
    "pos": "noun",
    "pron": "kah-see",
    "meaning": "plant, vegetation",
    "examples": [
      {
        "tp": "kasi li suli lon ma.",
        "en": "The plant is big in the ground."
      },
      {
        "tp": "mi pana e telo tawa kasi.",
        "en": "I give water to the plant."
      },
      {
        "tp": "ma ni li jo e kasi mute.",
        "en": "This land has much vegetation."
      }
    ]
  },
  {
    "word": "ken",
    "pos": "verb / modifier",
    "pron": "kehn",
    "meaning": "can, may, possible",
    "examples": [
      {
        "tp": "mi ken toki.",
        "en": "I can speak."
      },
      {
        "tp": "sina ken tawa.",
        "en": "You may go."
      },
      {
        "tp": "ni li ken.",
        "en": "This is possible."
      }
    ]
  },
  {
    "word": "kepeken",
    "pos": "preposition",
    "pron": "keh-peh-kehn",
    "meaning": "using, with",
    "examples": [
      {
        "tp": "mi pali kepeken ilo.",
        "en": "I work using a tool."
      },
      {
        "tp": "ona li toki kepeken toki pona.",
        "en": "They speak with Toki Pona."
      }
    ]
  },
  {
    "word": "kili",
    "pos": "noun",
    "pron": "kee-lee",
    "meaning": "fruit, vegetable",
    "examples": [
      {
        "tp": "mi moku e kili.",
        "en": "I eat fruit."
      },
      {
        "tp": "kili laso li lon poki.",
        "en": "The green vegetable is in the bowl."
      }
    ]
  },
  {
    "word": "kiwen",
    "pos": "noun",
    "pron": "kee-wehn",
    "meaning": "stone, hard object, metal",
    "examples": [
      {
        "tp": "kiwen li lon noka mi.",
        "en": "A stone is by my foot."
      },
      {
        "tp": "ilo kiwen li wawa.",
        "en": "The metal tool is strong."
      },
      {
        "tp": "ijo kiwen ni li suli.",
        "en": "This hard object is big."
      }
    ]
  },
  {
    "word": "ko",
    "pos": "noun",
    "pron": "koh",
    "meaning": "paste, powder, semi-solid",
    "examples": [
      {
        "tp": "ko suwi li lon pan.",
        "en": "Sweet paste is on the bread."
      },
      {
        "tp": "ko walo li lon luka mi.",
        "en": "White powder is on my hand."
      },
      {
        "tp": "moku ni li ko.",
        "en": "This food is semi-solid."
      }
    ]
  },
  {
    "word": "kon",
    "pos": "noun",
    "pron": "kohn",
    "meaning": "air, spirit, invisible agent",
    "examples": [
      {
        "tp": "kon lete li kama.",
        "en": "Cold air is coming."
      },
      {
        "tp": "kon mi li pona.",
        "en": "My spirit/breath is good."
      },
      {
        "tp": "ijo kon li tawa.",
        "en": "An invisible agent moves."
      }
    ]
  },
  {
    "word": "kule",
    "pos": "modifier / noun",
    "pron": "koo-leh",
    "meaning": "colorful; color",
    "examples": [
      {
        "tp": "len mi li kule.",
        "en": "My clothes are colorful."
      },
      {
        "tp": "kule loje li pona tawa mi.",
        "en": "I like the color red."
      }
    ]
  },
  {
    "word": "kulupu",
    "pos": "noun",
    "pron": "koo-loo-poo",
    "meaning": "group, community",
    "examples": [
      {
        "tp": "kulupu jan li toki.",
        "en": "The group of people talks."
      },
      {
        "tp": "mi lon kulupu pona.",
        "en": "I am in a good community."
      }
    ]
  },
  {
    "word": "kute",
    "pos": "verb",
    "pron": "koo-teh",
    "meaning": "hear, listen",
    "examples": [
      {
        "tp": "mi kute e sina.",
        "en": "I hear you."
      },
      {
        "tp": "o kute pona.",
        "en": "Listen carefully."
      }
    ]
  },
  {
    "word": "la",
    "pos": "particle",
    "pron": "lah",
    "meaning": "context marker",
    "examples": [
      {
        "tp": "tenpo ni la mi moku.",
        "en": "Now, I eat."
      },
      {
        "tp": "sina wile la mi kama.",
        "en": "If you want, I will come."
      }
    ]
  },
  {
    "word": "lape",
    "pos": "verb",
    "pron": "lah-peh",
    "meaning": "sleep, rest",
    "examples": [
      {
        "tp": "mi lape lon tomo.",
        "en": "I sleep in the house."
      },
      {
        "tp": "sina wile lape.",
        "en": "You want to rest."
      }
    ]
  },
  {
    "word": "laso",
    "pos": "modifier",
    "pron": "lah-soh",
    "meaning": "blue, green",
    "examples": [
      {
        "tp": "telo li laso.",
        "en": "The water is blue/green."
      },
      {
        "tp": "len laso li lon supa.",
        "en": "The blue/green clothing is on the table."
      }
    ]
  },
  {
    "word": "lawa",
    "pos": "noun / verb",
    "pron": "lah-wah",
    "meaning": "head, mind; lead, control",
    "examples": [
      {
        "tp": "lawa mi li pilin ike.",
        "en": "My head hurts / my mind feels bad."
      },
      {
        "tp": "mi sona lon lawa mi.",
        "en": "I know it in my mind."
      },
      {
        "tp": "jan lawa li toki.",
        "en": "The leader speaks."
      },
      {
        "tp": "ona li lawa e kulupu.",
        "en": "They control/lead the group."
      }
    ]
  },
  {
    "word": "len",
    "pos": "noun",
    "pron": "lehn",
    "meaning": "cloth, clothing, cover",
    "examples": [
      {
        "tp": "len mi li walo.",
        "en": "My clothing is white."
      },
      {
        "tp": "mi pana e len lon supa.",
        "en": "I put the cloth on the table."
      },
      {
        "tp": "len li selo e ijo.",
        "en": "The cover covers the thing."
      }
    ]
  },
  {
    "word": "lete",
    "pos": "modifier",
    "pron": "leh-teh",
    "meaning": "cold, cool, raw",
    "examples": [
      {
        "tp": "telo lete li pona.",
        "en": "Cold water is good."
      },
      {
        "tp": "kon li lete.",
        "en": "The air is cool."
      },
      {
        "tp": "kala lete li lon poki.",
        "en": "Raw fish is in the container."
      }
    ]
  },
  {
    "word": "li",
    "pos": "particle",
    "pron": "lee",
    "meaning": "predicate marker",
    "examples": [
      {
        "tp": "jan li moku.",
        "en": "The person eats."
      },
      {
        "tp": "tomo li suli.",
        "en": "The house is big."
      }
    ]
  },
  {
    "word": "lili",
    "pos": "modifier",
    "pron": "lee-lee",
    "meaning": "small, little, few",
    "examples": [
      {
        "tp": "jan lili li musi.",
        "en": "The child plays."
      },
      {
        "tp": "mi wile e telo lili.",
        "en": "I want a little water."
      },
      {
        "tp": "kulupu lili li kama.",
        "en": "A few people come."
      }
    ]
  },
  {
    "word": "linja",
    "pos": "noun",
    "pron": "leen-yah",
    "meaning": "line, string, hair",
    "examples": [
      {
        "tp": "linja li lon supa.",
        "en": "The string is on the table."
      },
      {
        "tp": "linja sitelen li suli.",
        "en": "The drawn line is long/big."
      },
      {
        "tp": "linja lawa mi li pimeja.",
        "en": "My hair is dark."
      }
    ]
  },
  {
    "word": "lipu",
    "pos": "noun",
    "pron": "lee-poo",
    "meaning": "paper, document, page",
    "examples": [
      {
        "tp": "lipu li lon poki mi.",
        "en": "The paper is in my bag/container."
      },
      {
        "tp": "mi lukin e lipu sona.",
        "en": "I read/look at a book."
      },
      {
        "tp": "lipu ni li wan.",
        "en": "This page is one/single."
      }
    ]
  },
  {
    "word": "loje",
    "pos": "modifier",
    "pron": "loh-yeh",
    "meaning": "red",
    "examples": [
      {
        "tp": "kili loje li suwi.",
        "en": "The red fruit is sweet."
      },
      {
        "tp": "telo loje li lon poki.",
        "en": "Red liquid is in the container."
      }
    ]
  },
  {
    "word": "lon",
    "pos": "preposition / modifier",
    "pron": "lohn",
    "meaning": "at, in, on; real, true",
    "examples": [
      {
        "tp": "mi lon tomo.",
        "en": "I am at/in the house."
      },
      {
        "tp": "soweli li lon supa.",
        "en": "The animal is on the table."
      },
      {
        "tp": "ni li lon.",
        "en": "This is real/true."
      }
    ]
  },
  {
    "word": "luka",
    "pos": "noun",
    "pron": "loo-kah",
    "meaning": "hand, arm; five",
    "examples": [
      {
        "tp": "luka mi li wawa.",
        "en": "My hand/arm is strong."
      },
      {
        "tp": "mi jo e luka tu.",
        "en": "I have two hands."
      },
      {
        "tp": "jan luka li kama.",
        "en": "Five people are coming."
      }
    ]
  },
  {
    "word": "lukin",
    "pos": "verb",
    "pron": "loo-keen",
    "meaning": "see, look, try",
    "examples": [
      {
        "tp": "mi lukin e sina.",
        "en": "I see you."
      },
      {
        "tp": "o lukin tawa sewi.",
        "en": "Look upward."
      },
      {
        "tp": "mi lukin pali e ni.",
        "en": "I try to do this."
      }
    ]
  },
  {
    "word": "lupa",
    "pos": "noun",
    "pron": "loo-pah",
    "meaning": "hole, opening, door",
    "examples": [
      {
        "tp": "lupa li lon sinpin tomo.",
        "en": "The door/opening is in the front wall of the house."
      },
      {
        "tp": "soweli li tawa lon lupa.",
        "en": "The animal goes through the hole."
      }
    ]
  },
  {
    "word": "ma",
    "pos": "noun",
    "pron": "mah",
    "meaning": "land, earth, country, place",
    "examples": [
      {
        "tp": "ma li suli.",
        "en": "The land is big."
      },
      {
        "tp": "ma mi li pona.",
        "en": "My country/place is good."
      },
      {
        "tp": "mi lon ma tomo.",
        "en": "I am in the city."
      }
    ]
  },
  {
    "word": "mama",
    "pos": "noun",
    "pron": "mah-mah",
    "meaning": "parent, ancestor, creator",
    "examples": [
      {
        "tp": "mama mi li toki.",
        "en": "My parent speaks."
      },
      {
        "tp": "mama mama mi li suli.",
        "en": "My ancestor/grandparent is old/important."
      },
      {
        "tp": "jan li mama e ilo sin.",
        "en": "The person creates a new tool."
      }
    ]
  },
  {
    "word": "mani",
    "pos": "noun",
    "pron": "mah-nee",
    "meaning": "money, wealth, large domesticated animal",
    "examples": [
      {
        "tp": "mi jo e mani lili.",
        "en": "I have a little money."
      },
      {
        "tp": "mani mute li lon esun.",
        "en": "There is much wealth at the market."
      },
      {
        "tp": "mani li moku e kasi.",
        "en": "The cattle eats plants."
      }
    ]
  },
  {
    "word": "meli",
    "pos": "noun / modifier",
    "pron": "meh-lee",
    "meaning": "woman, female, feminine",
    "examples": [
      {
        "tp": "jan meli li kama.",
        "en": "A woman is coming."
      },
      {
        "tp": "soweli meli li lape.",
        "en": "The female animal sleeps."
      }
    ]
  },
  {
    "word": "mi",
    "pos": "pronoun",
    "pron": "mee",
    "meaning": "I, me, we, us",
    "examples": [
      {
        "tp": "mi pona.",
        "en": "I am okay."
      },
      {
        "tp": "sina lukin e mi.",
        "en": "You see me."
      },
      {
        "tp": "mi en sina li kulupu.",
        "en": "We are a group."
      }
    ]
  },
  {
    "word": "mije",
    "pos": "noun / modifier",
    "pron": "mee-yeh",
    "meaning": "man, male, masculine",
    "examples": [
      {
        "tp": "jan mije li toki.",
        "en": "A man speaks."
      },
      {
        "tp": "soweli mije li tawa.",
        "en": "The male animal moves."
      }
    ]
  },
  {
    "word": "moku",
    "pos": "verb / noun",
    "pron": "moh-koo",
    "meaning": "eat, drink; food",
    "examples": [
      {
        "tp": "mi moku e pan.",
        "en": "I eat bread."
      },
      {
        "tp": "sina moku e telo.",
        "en": "You drink water."
      },
      {
        "tp": "moku li lon supa.",
        "en": "Food is on the table."
      }
    ]
  },
  {
    "word": "moli",
    "pos": "modifier / verb",
    "pron": "moh-lee",
    "meaning": "dead, dying; to kill",
    "examples": [
      {
        "tp": "kasi li moli.",
        "en": "The plant is dead."
      },
      {
        "tp": "soweli li kama moli.",
        "en": "The animal is dying."
      }
    ]
  },
  {
    "word": "monsi",
    "pos": "noun",
    "pron": "mohn-see",
    "meaning": "back, rear, behind",
    "examples": [
      {
        "tp": "poki li lon monsi mi.",
        "en": "The container is behind me."
      },
      {
        "tp": "monsi tomo li pimeja.",
        "en": "The back/rear of the house is dark."
      }
    ]
  },
  {
    "word": "mu",
    "pos": "particle",
    "pron": "moo",
    "meaning": "animal sound, cute noise",
    "examples": [
      {
        "tp": "soweli li mu.",
        "en": "The animal makes a sound."
      },
      {
        "tp": "mu! ona li suwi.",
        "en": "A cute noise! It is adorable."
      }
    ]
  },
  {
    "word": "mun",
    "pos": "noun",
    "pron": "moon",
    "meaning": "moon, star, night-sky object",
    "examples": [
      {
        "tp": "mun li lon sewi.",
        "en": "The moon is above."
      },
      {
        "tp": "mun mute li suno lili.",
        "en": "Many stars are small lights."
      },
      {
        "tp": "mi lukin e mun lon pimeja.",
        "en": "I see night-sky objects in the dark."
      }
    ]
  },
  {
    "word": "musi",
    "pos": "modifier / noun",
    "pron": "moo-see",
    "meaning": "fun, playful, art, game",
    "examples": [
      {
        "tp": "musi li pona.",
        "en": "Fun is good."
      },
      {
        "tp": "jan lili li musi.",
        "en": "The child plays."
      },
      {
        "tp": "sitelen ni li musi.",
        "en": "This picture/art is amusing."
      }
    ]
  },
  {
    "word": "mute",
    "pos": "modifier",
    "pron": "moo-teh",
    "meaning": "many, much, very",
    "examples": [
      {
        "tp": "jan mute li kama.",
        "en": "Many people come."
      },
      {
        "tp": "mi jo e telo mute.",
        "en": "I have much water."
      },
      {
        "tp": "ni li pona mute.",
        "en": "This is very good."
      }
    ]
  },
  {
    "word": "nanpa",
    "pos": "modifier / noun",
    "pron": "nahn-pah",
    "meaning": "number; ordinal marker",
    "examples": [
      {
        "tp": "nanpa tu li pona.",
        "en": "The number two is good."
      },
      {
        "tp": "ni li jan nanpa wan.",
        "en": "This is the first person."
      }
    ]
  },
  {
    "word": "nasa",
    "pos": "modifier",
    "pron": "nah-sah",
    "meaning": "strange, silly, drunk",
    "examples": [
      {
        "tp": "ijo ni li nasa.",
        "en": "This thing is strange."
      },
      {
        "tp": "jan li toki nasa.",
        "en": "The person talks in a silly way."
      },
      {
        "tp": "ona li nasa tan telo nasa.",
        "en": "They are drunk because of alcohol."
      }
    ]
  },
  {
    "word": "nasin",
    "pos": "noun",
    "pron": "nah-seen",
    "meaning": "way, path, method",
    "examples": [
      {
        "tp": "nasin li tawa ma.",
        "en": "The path goes to the land."
      },
      {
        "tp": "nasin mi li ante.",
        "en": "My way/method is different."
      }
    ]
  },
  {
    "word": "nena",
    "pos": "noun",
    "pron": "neh-nah",
    "meaning": "bump, hill, nose",
    "examples": [
      {
        "tp": "nena li lon ma.",
        "en": "A hill is on the land."
      },
      {
        "tp": "nena lili li lon selo.",
        "en": "A small bump is on the skin."
      },
      {
        "tp": "nena mi li kute e kon.",
        "en": "My nose smells/receives air."
      }
    ]
  },
  {
    "word": "ni",
    "pos": "modifier",
    "pron": "nee",
    "meaning": "this, that",
    "examples": [
      {
        "tp": "ijo ni li pona.",
        "en": "This thing is good."
      },
      {
        "tp": "ona li jo e ni.",
        "en": "They have that."
      }
    ]
  },
  {
    "word": "nimi",
    "pos": "noun",
    "pron": "nee-mee",
    "meaning": "name, word",
    "examples": [
      {
        "tp": "nimi sina li seme?",
        "en": "What is your name?"
      },
      {
        "tp": "nimi ni li lili.",
        "en": "This word is short."
      }
    ]
  },
  {
    "word": "noka",
    "pos": "noun",
    "pron": "noh-kah",
    "meaning": "foot, leg, bottom",
    "examples": [
      {
        "tp": "noka mi li pakala.",
        "en": "My foot/leg is hurt."
      },
      {
        "tp": "poki li lon noka supa.",
        "en": "The container is at the bottom/foot of the table."
      }
    ]
  },
  {
    "word": "o",
    "pos": "particle",
    "pron": "oh",
    "meaning": "hey! command/wish marker",
    "examples": [
      {
        "tp": "o kama!",
        "en": "Come!"
      },
      {
        "tp": "jan o!",
        "en": "Hey, person!"
      },
      {
        "tp": "o pona.",
        "en": "May it be good / please be good."
      }
    ]
  },
  {
    "word": "olin",
    "pos": "verb",
    "pron": "oh-leen",
    "meaning": "love, respect, compassion",
    "examples": [
      {
        "tp": "mi olin e sina.",
        "en": "I love you."
      },
      {
        "tp": "olin li pona tawa jan.",
        "en": "Compassion is good for people."
      },
      {
        "tp": "mi olin suli e mama mi.",
        "en": "I deeply respect/love my parent."
      }
    ]
  },
  {
    "word": "ona",
    "pos": "pronoun",
    "pron": "oh-nah",
    "meaning": "he, she, it, they",
    "examples": [
      {
        "tp": "ona li moku.",
        "en": "He/she/it/they eat."
      },
      {
        "tp": "mi lukin e ona.",
        "en": "I see him/her/it/them."
      }
    ]
  },
  {
    "word": "open",
    "pos": "verb",
    "pron": "oh-pehn",
    "meaning": "open, begin, turn on",
    "examples": [
      {
        "tp": "o open e lupa.",
        "en": "Open the door."
      },
      {
        "tp": "mi open e pali.",
        "en": "I begin the work."
      },
      {
        "tp": "ona li open e ilo.",
        "en": "They turn on the device."
      }
    ]
  },
  {
    "word": "pakala",
    "pos": "modifier / noun",
    "pron": "pah-kah-lah",
    "meaning": "broken, damaged, mistake",
    "examples": [
      {
        "tp": "ilo li pakala.",
        "en": "The tool is broken."
      },
      {
        "tp": "pakala li kama.",
        "en": "A mistake/accident happens."
      },
      {
        "tp": "mi pakala e poki.",
        "en": "I damage the container."
      }
    ]
  },
  {
    "word": "pali",
    "pos": "verb / noun",
    "pron": "pah-lee",
    "meaning": "do, make, work",
    "examples": [
      {
        "tp": "mi pali.",
        "en": "I work."
      },
      {
        "tp": "ona li pali e tomo.",
        "en": "They make a house."
      },
      {
        "tp": "sina pali e seme?",
        "en": "What are you doing?"
      }
    ]
  },
  {
    "word": "palisa",
    "pos": "noun",
    "pron": "pah-lee-sah",
    "meaning": "stick, rod, long object",
    "examples": [
      {
        "tp": "palisa li lon ma.",
        "en": "A stick is on the ground."
      },
      {
        "tp": "ilo palisa li lon luka mi.",
        "en": "A rod-like tool is in my hand."
      },
      {
        "tp": "ijo palisa ni li suli.",
        "en": "This long object is big."
      }
    ]
  },
  {
    "word": "pan",
    "pos": "noun",
    "pron": "pahn",
    "meaning": "grain, bread, rice, pasta",
    "examples": [
      {
        "tp": "mi moku e pan.",
        "en": "I eat bread."
      },
      {
        "tp": "pan li kama tan kasi.",
        "en": "Grain comes from plants."
      },
      {
        "tp": "pan walo li lon supa.",
        "en": "Rice/pasta/bread is on the table."
      }
    ]
  },
  {
    "word": "pana",
    "pos": "verb",
    "pron": "pah-nah",
    "meaning": "give, send, emit, release",
    "examples": [
      {
        "tp": "mi pana e telo tawa sina.",
        "en": "I give water to you."
      },
      {
        "tp": "ona li pana e lipu.",
        "en": "They send the document."
      },
      {
        "tp": "suno li pana e walo.",
        "en": "The sun emits light."
      },
      {
        "tp": "mi pana e ijo tan luka mi.",
        "en": "I release the thing from my hand."
      }
    ]
  },
  {
    "word": "pi",
    "pos": "particle",
    "pron": "pee",
    "meaning": "regroups modifiers",
    "examples": [
      {
        "tp": "jan pi pona mute li kama.",
        "en": "A very good person is coming."
      },
      {
        "tp": "tomo pi jan pona mi li suli.",
        "en": "The house of my friend is big."
      }
    ]
  },
  {
    "word": "pilin",
    "pos": "noun / verb",
    "pron": "pee-leen",
    "meaning": "feeling, heart; feel, think",
    "examples": [
      {
        "tp": "pilin mi li pona.",
        "en": "My feeling/heart is good."
      },
      {
        "tp": "mi pilin e seli.",
        "en": "I feel/touch the heat."
      }
    ]
  },
  {
    "word": "pimeja",
    "pos": "modifier",
    "pron": "pee-meh-yah",
    "meaning": "black, dark",
    "examples": [
      {
        "tp": "tomo li pimeja.",
        "en": "The room is dark."
      },
      {
        "tp": "len pimeja li lon supa.",
        "en": "Black clothing is on the table."
      }
    ]
  },
  {
    "word": "pini",
    "pos": "modifier / noun",
    "pron": "pee-nee",
    "meaning": "finished, past, end",
    "examples": [
      {
        "tp": "pali li pini.",
        "en": "The work is finished."
      },
      {
        "tp": "tenpo pini la mi lape.",
        "en": "In the past, I slept."
      },
      {
        "tp": "pini nasin li lon ni.",
        "en": "The end of the path is here."
      }
    ]
  },
  {
    "word": "pipi",
    "pos": "noun",
    "pron": "pee-pee",
    "meaning": "bug, insect",
    "examples": [
      {
        "tp": "pipi li lon kasi.",
        "en": "A bug is on the plant."
      },
      {
        "tp": "pipi lili li tawa.",
        "en": "A small insect moves."
      }
    ]
  },
  {
    "word": "poka",
    "pos": "preposition / noun",
    "pron": "poh-kah",
    "meaning": "beside, with; side",
    "examples": [
      {
        "tp": "mi lon poka sina.",
        "en": "I am beside you."
      },
      {
        "tp": "mi tawa poka jan pona.",
        "en": "I go with a friend."
      },
      {
        "tp": "poka tomo li laso.",
        "en": "The side of the house is blue/green."
      }
    ]
  },
  {
    "word": "poki",
    "pos": "noun",
    "pron": "poh-kee",
    "meaning": "container, box, bowl",
    "examples": [
      {
        "tp": "kili li lon poki.",
        "en": "Fruit is in the container."
      },
      {
        "tp": "poki lili li jo e ko.",
        "en": "The small box holds paste."
      },
      {
        "tp": "mi moku tan poki.",
        "en": "I eat from a bowl."
      }
    ]
  },
  {
    "word": "pona",
    "pos": "modifier",
    "pron": "poh-nah",
    "meaning": "good, simple, positive",
    "examples": [
      {
        "tp": "ni li pona.",
        "en": "This is good."
      },
      {
        "tp": "toki pona li simple.",
        "en": "Toki Pona is simple."
      },
      {
        "tp": "pilin pona li kama.",
        "en": "A positive/good feeling comes."
      }
    ]
  },
  {
    "word": "pu",
    "pos": "verb",
    "pron": "poo",
    "meaning": "interact with the official Toki Pona book",
    "examples": [
      {
        "tp": "mi pu lon tenpo ni.",
        "en": "I interact with/read the official Toki Pona book now."
      }
    ]
  },
  {
    "word": "sama",
    "pos": "preposition / modifier",
    "pron": "sah-mah",
    "meaning": "same, like, similar",
    "examples": [
      {
        "tp": "mi en sina li sama.",
        "en": "You and I are the same."
      },
      {
        "tp": "akesi li sama soweli lili.",
        "en": "The reptile is like a small animal."
      },
      {
        "tp": "ilo tu li sama mute.",
        "en": "The two tools are similar."
      }
    ]
  },
  {
    "word": "seli",
    "pos": "modifier / noun",
    "pron": "seh-lee",
    "meaning": "hot, warm; fire, heat",
    "examples": [
      {
        "tp": "telo li seli.",
        "en": "The water is hot."
      },
      {
        "tp": "kon seli li kama.",
        "en": "Warm air is coming."
      },
      {
        "tp": "seli li lon tomo.",
        "en": "Fire/heat is in the house."
      }
    ]
  },
  {
    "word": "selo",
    "pos": "noun",
    "pron": "seh-loh",
    "meaning": "skin, shell, outside",
    "examples": [
      {
        "tp": "selo mi li lete.",
        "en": "My skin is cold."
      },
      {
        "tp": "selo kiwen li wawa.",
        "en": "The shell/outer layer of the stone is strong."
      },
      {
        "tp": "selo tomo li loje.",
        "en": "The outside of the house is red."
      }
    ]
  },
  {
    "word": "seme",
    "pos": "particle",
    "pron": "seh-meh",
    "meaning": "what? which?",
    "examples": [
      {
        "tp": "sina moku e seme?",
        "en": "What are you eating?"
      },
      {
        "tp": "kili seme li pona?",
        "en": "Which fruit is good?"
      }
    ]
  },
  {
    "word": "sewi",
    "pos": "noun / modifier",
    "pron": "seh-wee",
    "meaning": "high, above, divine",
    "examples": [
      {
        "tp": "waso li lon sewi.",
        "en": "The bird is high/above."
      },
      {
        "tp": "sewi li pona tawa mi.",
        "en": "The divine is good to me."
      }
    ]
  },
  {
    "word": "sijelo",
    "pos": "noun",
    "pron": "see-yeh-loh",
    "meaning": "body, physical state",
    "examples": [
      {
        "tp": "sijelo mi li wawa.",
        "en": "My body is strong."
      },
      {
        "tp": "sijelo ona li lete.",
        "en": "Their physical state/body is cold."
      }
    ]
  },
  {
    "word": "sike",
    "pos": "noun / modifier",
    "pron": "see-keh",
    "meaning": "circle, ball, cycle; round",
    "examples": [
      {
        "tp": "sike li tawa.",
        "en": "The ball rolls/moves."
      },
      {
        "tp": "sitelen sike li pona.",
        "en": "The circle drawing is good."
      },
      {
        "tp": "tenpo li sike.",
        "en": "Time cycles."
      }
    ]
  },
  {
    "word": "sin",
    "pos": "modifier",
    "pron": "seen",
    "meaning": "new, again, extra",
    "examples": [
      {
        "tp": "ilo sin li pona.",
        "en": "The new tool is good."
      },
      {
        "tp": "mi kama sin.",
        "en": "I come again."
      },
      {
        "tp": "mi jo e pan sin.",
        "en": "I have extra bread."
      }
    ]
  },
  {
    "word": "sina",
    "pos": "pronoun",
    "pron": "see-nah",
    "meaning": "you",
    "examples": [
      {
        "tp": "sina pona.",
        "en": "You are good."
      },
      {
        "tp": "mi toki tawa sina.",
        "en": "I speak to you."
      }
    ]
  },
  {
    "word": "sinpin",
    "pos": "noun",
    "pron": "seen-peen",
    "meaning": "front, face, wall",
    "examples": [
      {
        "tp": "sinpin mi li loje.",
        "en": "My face/front is red."
      },
      {
        "tp": "mi lon sinpin tomo.",
        "en": "I am in front of the house."
      },
      {
        "tp": "sitelen li lon sinpin.",
        "en": "The writing is on the wall/front."
      }
    ]
  },
  {
    "word": "sitelen",
    "pos": "noun / verb",
    "pron": "see-teh-lehn",
    "meaning": "image, writing, symbol; draw, write",
    "examples": [
      {
        "tp": "sitelen ni li pona.",
        "en": "This picture is good."
      },
      {
        "tp": "mi sitelen e nimi.",
        "en": "I write the word."
      },
      {
        "tp": "sitelen lili li lon lipu.",
        "en": "A small symbol is on the page."
      }
    ]
  },
  {
    "word": "sona",
    "pos": "verb / noun",
    "pron": "soh-nah",
    "meaning": "know, understand; knowledge",
    "examples": [
      {
        "tp": "mi sona e ni.",
        "en": "I know this."
      },
      {
        "tp": "sina sona ala sona?",
        "en": "Do you understand?"
      },
      {
        "tp": "sona li wawa.",
        "en": "Knowledge is powerful."
      }
    ]
  },
  {
    "word": "soweli",
    "pos": "noun",
    "pron": "soh-weh-lee",
    "meaning": "animal, land mammal",
    "examples": [
      {
        "tp": "soweli li lape.",
        "en": "The animal sleeps."
      },
      {
        "tp": "soweli tomo li moku.",
        "en": "The pet/domestic mammal eats."
      }
    ]
  },
  {
    "word": "suli",
    "pos": "modifier",
    "pron": "soo-lee",
    "meaning": "big, important, adult",
    "examples": [
      {
        "tp": "tomo suli li lon ma.",
        "en": "A big house is on the land."
      },
      {
        "tp": "ni li suli tawa mi.",
        "en": "This is important to me."
      },
      {
        "tp": "jan suli li toki.",
        "en": "An adult/important person speaks."
      }
    ]
  },
  {
    "word": "suno",
    "pos": "noun",
    "pron": "soo-noh",
    "meaning": "sun, light",
    "examples": [
      {
        "tp": "suno li lon sewi.",
        "en": "The sun is above."
      },
      {
        "tp": "suno li pana e walo.",
        "en": "Light shines / the sun gives light."
      }
    ]
  },
  {
    "word": "supa",
    "pos": "noun",
    "pron": "soo-pah",
    "meaning": "flat surface, table, bed",
    "examples": [
      {
        "tp": "moku li lon supa.",
        "en": "Food is on the table."
      },
      {
        "tp": "mi lape lon supa.",
        "en": "I sleep on the bed."
      },
      {
        "tp": "supa ni li kiwen.",
        "en": "This flat surface is hard."
      }
    ]
  },
  {
    "word": "suwi",
    "pos": "modifier",
    "pron": "soo-wee",
    "meaning": "sweet, cute",
    "examples": [
      {
        "tp": "moku ni li suwi.",
        "en": "This food is sweet."
      },
      {
        "tp": "soweli lili li suwi.",
        "en": "The small animal is cute."
      }
    ]
  },
  {
    "word": "tan",
    "pos": "preposition",
    "pron": "tahn",
    "meaning": "from, because of, by",
    "examples": [
      {
        "tp": "mi kama tan tomo.",
        "en": "I come from the house."
      },
      {
        "tp": "ona li lape tan ni.",
        "en": "They sleep because of this."
      },
      {
        "tp": "pali li kama tan jan mute.",
        "en": "The work is by/from many people."
      }
    ]
  },
  {
    "word": "taso",
    "pos": "particle / modifier",
    "pron": "tah-soh",
    "meaning": "but, only",
    "examples": [
      {
        "tp": "mi wile taso e telo.",
        "en": "I only want water."
      },
      {
        "tp": "ni li ike, taso mi awen.",
        "en": "This is bad, but I stay."
      }
    ]
  },
  {
    "word": "tawa",
    "pos": "preposition / verb",
    "pron": "tah-wah",
    "meaning": "to, for, toward; move, go",
    "examples": [
      {
        "tp": "mi tawa tomo.",
        "en": "I go to the house."
      },
      {
        "tp": "ni li pona tawa mi.",
        "en": "This is good for me."
      },
      {
        "tp": "soweli li tawa ma.",
        "en": "The animal moves toward the land."
      }
    ]
  },
  {
    "word": "telo",
    "pos": "noun",
    "pron": "teh-loh",
    "meaning": "water, liquid",
    "examples": [
      {
        "tp": "mi moku e telo.",
        "en": "I drink water."
      },
      {
        "tp": "telo li lon poki.",
        "en": "Liquid is in the container."
      }
    ]
  },
  {
    "word": "tenpo",
    "pos": "noun",
    "pron": "tehn-poh",
    "meaning": "time, moment",
    "examples": [
      {
        "tp": "tenpo ni la mi pali.",
        "en": "At this time, I work."
      },
      {
        "tp": "tenpo lili la sina kama.",
        "en": "In a short moment, you come."
      }
    ]
  },
  {
    "word": "toki",
    "pos": "verb / noun",
    "pron": "toh-kee",
    "meaning": "speak, say; language, communication",
    "examples": [
      {
        "tp": "mi toki.",
        "en": "I speak."
      },
      {
        "tp": "ona li toki e ni.",
        "en": "They say this."
      },
      {
        "tp": "toki Inli li ante.",
        "en": "The English language is different."
      }
    ]
  },
  {
    "word": "tomo",
    "pos": "noun",
    "pron": "toh-moh",
    "meaning": "house, room, building",
    "examples": [
      {
        "tp": "tomo mi li suli.",
        "en": "My house is big."
      },
      {
        "tp": "mi lape lon tomo.",
        "en": "I sleep in the room/building."
      }
    ]
  },
  {
    "word": "tu",
    "pos": "modifier",
    "pron": "too",
    "meaning": "two; divide",
    "examples": [
      {
        "tp": "mi jo e kili tu.",
        "en": "I have two fruits."
      },
      {
        "tp": "mi tu e pan.",
        "en": "I divide the bread."
      }
    ]
  },
  {
    "word": "unpa",
    "pos": "verb / noun",
    "pron": "oon-pah",
    "meaning": "sex, sexual activity",
    "examples": [
      {
        "tp": "jan li toki ala e unpa lon kulupu ni.",
        "en": "People do not talk about sex in this group."
      }
    ]
  },
  {
    "word": "uta",
    "pos": "noun",
    "pron": "oo-tah",
    "meaning": "mouth, lips",
    "examples": [
      {
        "tp": "uta mi li pilin seli.",
        "en": "My mouth feels hot."
      },
      {
        "tp": "ona li toki kepeken uta.",
        "en": "They speak with their lips/mouth."
      }
    ]
  },
  {
    "word": "utala",
    "pos": "verb / noun",
    "pron": "oo-tah-lah",
    "meaning": "fight, compete; conflict",
    "examples": [
      {
        "tp": "jan li utala.",
        "en": "The person fights."
      },
      {
        "tp": "kulupu tu li utala musi.",
        "en": "Two groups compete in a game."
      }
    ]
  },
  {
    "word": "walo",
    "pos": "modifier",
    "pron": "wah-loh",
    "meaning": "white, light-colored",
    "examples": [
      {
        "tp": "len walo li pona.",
        "en": "White clothing is good."
      },
      {
        "tp": "suno li walo.",
        "en": "The light is light-colored/white."
      }
    ]
  },
  {
    "word": "wan",
    "pos": "modifier",
    "pron": "wahn",
    "meaning": "one, united",
    "examples": [
      {
        "tp": "mi jo e kili wan.",
        "en": "I have one fruit."
      },
      {
        "tp": "kulupu li wan.",
        "en": "The group is united."
      }
    ]
  },
  {
    "word": "waso",
    "pos": "noun",
    "pron": "wah-soh",
    "meaning": "bird, flying creature",
    "examples": [
      {
        "tp": "waso li tawa lon sewi.",
        "en": "The bird flies/moves above."
      },
      {
        "tp": "waso lili li kalama.",
        "en": "The small flying creature chirps."
      }
    ]
  },
  {
    "word": "wawa",
    "pos": "modifier / noun",
    "pron": "wah-wah",
    "meaning": "strong, powerful; energy",
    "examples": [
      {
        "tp": "jan li wawa.",
        "en": "The person is strong."
      },
      {
        "tp": "ilo wawa li pali.",
        "en": "The powerful machine works."
      },
      {
        "tp": "wawa li lon moku.",
        "en": "Energy is in food."
      }
    ]
  },
  {
    "word": "weka",
    "pos": "modifier / verb",
    "pron": "weh-kah",
    "meaning": "away, absent, removed; remove",
    "examples": [
      {
        "tp": "ona li tawa weka.",
        "en": "They go away."
      },
      {
        "tp": "jan mi li weka.",
        "en": "My person/friend is absent."
      },
      {
        "tp": "mi weka e jaki.",
        "en": "I remove the dirt."
      }
    ]
  },
  {
    "word": "wile",
    "pos": "verb",
    "pron": "wee-leh",
    "meaning": "want, need, must",
    "examples": [
      {
        "tp": "mi wile e moku.",
        "en": "I want food."
      },
      {
        "tp": "sina wile lape.",
        "en": "You need to sleep."
      },
      {
        "tp": "mi wile pali.",
        "en": "I must work."
      }
    ]
  }
];
