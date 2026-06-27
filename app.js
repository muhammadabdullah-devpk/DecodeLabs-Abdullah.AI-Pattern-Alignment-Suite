// Datasets for Movies, Books, and Games (50 items each)
const databases = {
  movies: [
    {
      id: "mv-1",
      title: "The Legend of Maula Jatt",
      genres: ["Action", "Drama", "History"],
      desc: "A reboot of the 1979 cult classic Punjabi film Maula Jat, focusing on the legendary rivalry between local hero Maula Jatt and clan leader Noori Natt.",
      tags: ["maula jatt", "noori natt", "punjabi", "action", "gandasa", "fawad khan", "hamza ali abbasi"],
      features: { action: 1.00, pacing: 0.85, vibe: 0.15, complexity: 0.70, era: 0.90 }
    },
    {
      id: "mv-2",
      title: "Jawani Phir Nahi Ani",
      genres: ["Comedy", "Romance"],
      desc: "A divorce lawyer who is afraid of his wife helps his three married friends escape their wives for a fun-filled holiday in Bangkok.",
      tags: ["comedy", "humor", "humayun saeed", "friendship", "romance", "wedding", "fun"],
      features: { action: 0.25, pacing: 0.80, vibe: 0.90, complexity: 0.40, era: 0.80 }
    },
    {
      id: "mv-3",
      title: "Khuda Kay Liye",
      genres: ["Drama", "Thriller"],
      desc: "Shoaib Mansoor's masterpiece following two singer brothers whose lives are turned upside down after 9/11 and religious shifts.",
      tags: ["religion", "classic", "shoaib mansoor", "fawad khan", "shaan", "social issue", "emotional"],
      features: { action: 0.30, pacing: 0.45, vibe: 0.25, complexity: 0.95, era: 0.45 }
    },
    {
      id: "mv-4",
      title: "Waarr",
      genres: ["Action", "Thriller"],
      desc: "A stylized action thriller following a retired security officer who returns to save the nation from a major terror threat.",
      tags: ["army", "patriotism", "counter-terrorism", "action", "shaan shahid", "bomb blast"],
      features: { action: 0.95, pacing: 0.90, vibe: 0.30, complexity: 0.60, era: 0.80 }
    },
    {
      id: "mv-5",
      title: "Bol",
      genres: ["Drama", "Social"],
      desc: "A powerful social drama depicting the struggles of a family facing deep financial hardships, taboos, and religious extremism in Lahore.",
      tags: ["social issues", "female empowerment", "shoaib mansoor", "mahira khan", "emotional", "dark"],
      features: { action: 0.15, pacing: 0.35, vibe: 0.20, complexity: 0.90, era: 0.75 }
    },
    {
      id: "mv-6",
      title: "Na Maloom Afraad",
      genres: ["Comedy", "Crime"],
      desc: "Three struggling guys living in Karachi seek to get rich quick by taking advantage of the city's chaotic strikes and insurance claims.",
      tags: ["karachi", "heist", "comedy", "money", "chaos", "funny", "fahad mustafa"],
      features: { action: 0.60, pacing: 0.80, vibe: 0.80, complexity: 0.55, era: 0.85 }
    },
    {
      id: "mv-7",
      title: "Actor in Law",
      genres: ["Comedy", "Drama"],
      desc: "An aspiring actor plays the role of a lawyer in court, taking on corrupt institutions while charming the public with his dramatic arguments.",
      tags: ["courtroom", "satire", "social issues", "comedy", "fahad mustafa", "moral lesson"],
      features: { action: 0.20, pacing: 0.70, vibe: 0.85, complexity: 0.60, era: 0.85 }
    },
    {
      id: "mv-8",
      title: "The Donkey King",
      genres: ["Animation", "Comedy", "Family"],
      desc: "Mangu, a carefree laundryman donkey, accidentally becomes the king of Azad Nagar in this vibrant, sharp political satire for all ages.",
      tags: ["animation", "kids", "political satire", "funny", "donkey king", "cartoon", "family"],
      features: { action: 0.40, pacing: 0.75, vibe: 0.90, complexity: 0.50, era: 0.90 }
    },
    {
      id: "mv-9",
      title: "Maula Jat (1979)",
      genres: ["Action", "Cult-Classic"],
      desc: "The original legendary Punjabi movie showing the epic clashes of Maula Jat and Noori Natt, establishing the Punjabi gandasa action film era.",
      tags: ["gandasa", "classic", "action", "punjabi", "sultan rahi", "mustafa qureshi", "old famous"],
      features: { action: 1.00, pacing: 0.75, vibe: 0.10, complexity: 0.50, era: 0.10 }
    },
    {
      id: "mv-10",
      title: "Armaan (1966)",
      genres: ["Romance", "Musical", "Classic"],
      desc: "An iconic romantic film starring Waheed Murad, featuring timeless songs and establishing the benchmark for Lollywood golden era musicals.",
      tags: ["waheed murad", "ko ko korina", "romance", "black and white", "classic", "old famous", "songs"],
      features: { action: 0.10, pacing: 0.50, vibe: 0.90, complexity: 0.45, era: 0.00 }
    },
    {
      id: "mv-11",
      title: "Aina (1977)",
      genres: ["Romance", "Drama", "Classic"],
      desc: "The longest-running blockbuster film in Pakistan's history, depicting class struggles and intense romantic drama between Nadeem and Shabnam.",
      tags: ["nadeem", "shabnam", "class struggle", "songs", "classic", "blockbuster", "old famous"],
      features: { action: 0.15, pacing: 0.40, vibe: 0.60, complexity: 0.65, era: 0.15 }
    },
    {
      id: "mv-12",
      title: "Choorian (1998)",
      genres: ["Romance", "Action", "Classic"],
      desc: "Syed Noor's record-breaking Punjabi blockbuster that revived Pakistani theatres, showcasing village romance, action, and family rivalry.",
      tags: ["syed noor", "punjabi", "blockbuster", "village", "romance", "saima", "moammar rana"],
      features: { action: 0.70, pacing: 0.80, vibe: 0.75, complexity: 0.40, era: 0.35 }
    },
    {
      id: "mv-13",
      title: "Punjab Nahi Jaungi",
      genres: ["Comedy", "Romance", "Drama"],
      desc: "A clash of cultures between a modern urban girl and a traditional feudal Punjabi hero, leading to hilarious and dramatic situations.",
      tags: ["comedy", "punjab", "culture clash", "humayun saeed", "mehwish hayat", "wedding", "blockbuster"],
      features: { action: 0.20, pacing: 0.75, vibe: 0.85, complexity: 0.50, era: 0.85 }
    },
    {
      id: "mv-14",
      title: "London Nahi Jaunga",
      genres: ["Comedy", "Romance", "Drama"],
      desc: "A romantic comedy sequel of sorts, where a passionate heir travels all the way to London to win back his stubborn relative.",
      tags: ["comedy", "london", "romance", "humayun saeed", "kubra khan", "family drama"],
      features: { action: 0.30, pacing: 0.75, vibe: 0.80, complexity: 0.45, era: 0.90 }
    },
    {
      id: "mv-15",
      title: "Teefa in Trouble",
      genres: ["Action", "Comedy", "Thriller"],
      desc: "Teefa travels to Poland to kidnap a gangster's daughter for a local developer, triggering an action-packed chase across Europe.",
      tags: ["action", "ali zafar", "chase", "poland", "comedy", "stunts", "blockbuster"],
      features: { action: 0.90, pacing: 0.90, vibe: 0.75, complexity: 0.50, era: 0.85 }
    },
    {
      id: "mv-16",
      title: "Zarqa (1969)",
      genres: ["History", "Drama", "Classic"],
      desc: "A critically acclaimed black-and-white classic centered on the Palestinian struggle, featuring famous dances and poetry by Habib Jalib.",
      tags: ["habib jalib", "history", "classic", "political", "black and white", "neelo", "old famous"],
      features: { action: 0.50, pacing: 0.40, vibe: 0.20, complexity: 0.85, era: 0.05 }
    },
    {
      id: "mv-17",
      title: "Umrao Jaan Ada (1972)",
      genres: ["Drama", "Musical", "Classic"],
      desc: "A brilliant musical adaptation of the famous novel, portraying the tragic life of a courtesan in Lucknow with evergreen ghazals.",
      tags: ["classic", "novel adaptation", "rani", "ghazals", "poetry", "old famous", "lucknow"],
      features: { action: 0.05, pacing: 0.30, vibe: 0.40, complexity: 0.80, era: 0.10 }
    },
    {
      id: "mv-18",
      title: "Yeh Dil Aap Ka Huwa",
      genres: ["Romance", "Musical", "Drama"],
      desc: "A grand musical romance shot in Spain, showing Lollywood's transition into modern filming scales in the early 2000s.",
      tags: ["romance", "spain", "songs", "javed sheikh", "lollywood", "moammar rana"],
      features: { action: 0.40, pacing: 0.65, vibe: 0.75, complexity: 0.50, era: 0.40 }
    },
    {
      id: "mv-19",
      title: "Zinda Bhaag",
      genres: ["Drama", "Indie"],
      desc: "An indie film starring Naseeruddin Shah, tracking the struggles of three Karachi youths trying to illegally escape abroad for jobs.",
      tags: ["karachi", "indie", "visa", "struggle", "dark comedy", "naseeruddin shah"],
      features: { action: 0.20, pacing: 0.60, vibe: 0.35, complexity: 0.80, era: 0.80 }
    },
    {
      id: "mv-20",
      title: "Cake",
      genres: ["Drama", "Family"],
      desc: "An critically acclaimed family drama focusing on two sisters dealing with aging parents, hidden secrets, and family bonds in Karachi.",
      tags: ["family", "secrets", "amna ilyas", "sanam saeed", "emotional", "artistic", "masterpiece"],
      features: { action: 0.05, pacing: 0.40, vibe: 0.50, complexity: 0.90, era: 0.85 }
    },
    {
      id: "mv-21",
      title: "Moor",
      genres: ["Drama", "Thriller"],
      desc: "Set in Balochistan, it follows a station master who fights corruption and local mafia trying to close the railway networks.",
      tags: ["balochistan", "railway", "corruption", "artistic", "crime", "landscape"],
      features: { action: 0.35, pacing: 0.35, vibe: 0.25, complexity: 0.95, era: 0.80 }
    },
    {
      id: "mv-22",
      title: "Laal Kabootar",
      genres: ["Crime", "Thriller", "Action"],
      desc: "A gritty, fast-paced Karachi noir thriller following an aspiring taxi driver and a woman seeking vengeance for her husband's murder.",
      tags: ["karachi", "crime noir", "vengeance", "gritty", "thriller", "ahmed ali akbar"],
      features: { action: 0.80, pacing: 0.85, vibe: 0.20, complexity: 0.80, era: 0.90 }
    },
    {
      id: "mv-23",
      title: "Kamli",
      genres: ["Drama", "Artistic"],
      desc: "Sarmad Khoosat's visual masterpiece focusing on the desires and secrets of three women living in a mystical village.",
      tags: ["sarmad khoosat", "village", "artistic", "mystical", "saba qamar", "emotional"],
      features: { action: 0.10, pacing: 0.30, vibe: 0.40, complexity: 0.95, era: 0.90 }
    },
    {
      id: "mv-24",
      title: "Manto",
      genres: ["Biography", "Drama"],
      desc: "Biographical film documenting the final years of the controversial short-story writer Saadat Hasan Manto in post-independence Lahore.",
      tags: ["manto", "sarmad khoosat", "biography", "literature", "lahore", "writer"],
      features: { action: 0.10, pacing: 0.40, vibe: 0.25, complexity: 0.90, era: 0.80 }
    },
    {
      id: "mv-25",
      title: "Zarrar",
      genres: ["Action", "Thriller"],
      desc: "An action-heavy patriotic spy thriller detailing a secret agent's battle against internal and external conspiracies targeting the country.",
      tags: ["action", "spy", "army", "shaan shahid", "terrorist", "conspiracy"],
      features: { action: 0.95, pacing: 0.85, vibe: 0.30, complexity: 0.70, era: 0.90 }
    },
    {
      id: "mv-26",
      title: "Sher Dil",
      genres: ["Action", "Drama"],
      desc: "Follows a young fighter pilot through training and emotional hurdles as he faces conflicts in the skies.",
      tags: ["fighter pilot", "air force", "action", "patriotism", "combat"],
      features: { action: 0.85, pacing: 0.80, vibe: 0.65, complexity: 0.50, era: 0.85 }
    },
    {
      id: "mv-27",
      title: "Parwaaz Hai Junoon",
      genres: ["Romance", "Action", "Drama"],
      desc: "A tribute to the Pakistan Air Force, weaving romance, friendship, and intense flight missions of young air force cadets.",
      tags: ["air force", "hamza ali abbasi", "hania aamir", "romance", "patriotism", "flight"],
      features: { action: 0.75, pacing: 0.75, vibe: 0.75, complexity: 0.55, era: 0.85 }
    },
    {
      id: "mv-28",
      title: "Bin Roye",
      genres: ["Romance", "Drama"],
      desc: "An emotional romantic drama charting a girl's regrets, loss, and ultimate search for love within her family relationships.",
      tags: ["romance", "mahira khan", "humayun saeed", "emotional", "family", "songs"],
      features: { action: 0.05, pacing: 0.45, vibe: 0.70, complexity: 0.65, era: 0.80 }
    },
    {
      id: "mv-29",
      title: "Ho Mann Jahaan",
      genres: ["Drama", "Musical"],
      desc: "Three college friends face hurdles from their conservative parents as they chase their dreams of forming a music band in Karachi.",
      tags: ["music", "youth", "karachi", "sheheryar munawar", "mahirakhan", "parents"],
      features: { action: 0.15, pacing: 0.60, vibe: 0.80, complexity: 0.60, era: 0.80 }
    },
    {
      id: "mv-30",
      title: "Superstar",
      genres: ["Romance", "Drama", "Musical"],
      desc: "Charts the journey of two actors from different social statuses who fall in love but face the harsh realities of the showbiz industry.",
      tags: ["showbiz", "superstar", "mahira khan", "bilal ashraf", "romance", "glamour"],
      features: { action: 0.15, pacing: 0.65, vibe: 0.70, complexity: 0.65, era: 0.85 }
    },
    {
      id: "mv-31",
      title: "Wrong No.",
      genres: ["Comedy", "Romance"],
      desc: "A crazy comedy of errors where an aspiring actor swaps lives with his lookalike, leading to romantic misunderstandings.",
      tags: ["comedy", "wrong number", "funny", "romance", "danish taimoor"],
      features: { action: 0.35, pacing: 0.85, vibe: 0.85, complexity: 0.30, era: 0.80 }
    },
    {
      id: "mv-32",
      title: "Karachi Se Lahore",
      genres: ["Comedy", "Adventure"],
      desc: "Pakistan's first major road trip movie, showing a group of friends racing across the highway to stop a wedding.",
      tags: ["road trip", "highway", "comedy", "shehzad roy", "wajahat rauf", "funny"],
      features: { action: 0.40, pacing: 0.80, vibe: 0.80, complexity: 0.35, era: 0.80 }
    },
    {
      id: "mv-33",
      title: "Chhalawa",
      genres: ["Comedy", "Romance", "Family"],
      desc: "A vibrant family drama centered around a wedding, showcasing runaway brides, loud celebrations, and comic chaos in a Punjabi haveli.",
      tags: ["wedding", "haveli", "mehwish hayat", "comedy", "dance", "culture"],
      features: { action: 0.20, pacing: 0.75, vibe: 0.85, complexity: 0.40, era: 0.85 }
    },
    {
      id: "mv-34",
      title: "Parey Hut Love",
      genres: ["Romance", "Drama", "Musical"],
      desc: "A visually stunning story about an commitment-phobic actor who falls in love with an engaged woman during a series of weddings.",
      tags: ["weddings", "romance", "glamour", "sheheryar munawar", "maya ali", "visuals"],
      features: { action: 0.10, pacing: 0.60, vibe: 0.80, complexity: 0.60, era: 0.85 }
    },
    {
      id: "mv-35",
      title: "Parchi",
      genres: ["Comedy", "Crime", "Action"],
      desc: "A group of friends gets in trouble with a local crime lord and turns to a fierce female gangster to bail them out.",
      tags: ["comedy", "crime", "hareem farooq", "gangster", "funny", "action"],
      features: { action: 0.70, pacing: 0.85, vibe: 0.70, complexity: 0.45, era: 0.85 }
    },
    {
      id: "mv-36",
      title: "Janaan",
      genres: ["Comedy", "Romance", "Family"],
      desc: "Set in the beautiful Swat valley, it follows a UK-returned girl attending a cousin's wedding, exploring Pashtun culture and family values.",
      tags: ["swat", "pashtun", "culture", "wedding", "harem farooq", "bilal ashraf", "scenery"],
      features: { action: 0.15, pacing: 0.65, vibe: 0.85, complexity: 0.50, era: 0.80 }
    },
    {
      id: "mv-37",
      title: "Heer Maan Ja",
      genres: ["Comedy", "Romance", "Action"],
      desc: "Two college sweethearts bump into each other years later, triggering a chaotic run from dangerous family members.",
      tags: ["comedy", "runaway", "ali rehman", "hareem farooq", "action", "funny"],
      features: { action: 0.50, pacing: 0.80, vibe: 0.80, complexity: 0.40, era: 0.85 }
    },
    {
      id: "mv-38",
      title: "Saawan",
      genres: ["Drama", "Inspirational"],
      desc: "The true story of a nine-year-old polio-stricken boy who is left behind in a desert village and fights his way back home.",
      tags: ["polio", "inspirational", "survival", "desert", "emotional", "award winning"],
      features: { action: 0.30, pacing: 0.40, vibe: 0.40, complexity: 0.85, era: 0.80 }
    },
    {
      id: "mv-39",
      title: "Mah-e-Mir",
      genres: ["Drama", "Artistic"],
      desc: "A modern poet struggles to match his artistic ideals against commercial realities, drawing parallels with the life of legendary poet Mir Taqi Mir.",
      tags: ["poetry", "mir taqi mir", "fahad mustafa", "literature", "artistic", "urdu"],
      features: { action: 0.05, pacing: 0.35, vibe: 0.30, complexity: 0.95, era: 0.80 }
    },
    {
      id: "mv-40",
      title: "Dukhtar",
      genres: ["Thriller", "Drama"],
      desc: "A mother flees with her young daughter in a truck to save her from a forced child-marriage with a tribal chieftain.",
      tags: ["truck art", "escape", "child marriage", "mountains", "thriller", "samiya mumtaz"],
      features: { action: 0.60, pacing: 0.70, vibe: 0.35, complexity: 0.85, era: 0.80 }
    },
    {
      id: "mv-41",
      title: "Dum Mastam",
      genres: ["Romance", "Comedy", "Musical"],
      desc: "A story about two neighborhood sweethearts from inner Lahore who chase music stardom and deal with the ego conflicts that follow.",
      tags: ["lahore", "music", "stardom", "comedy", "imran ashraf", "amar khan"],
      features: { action: 0.20, pacing: 0.70, vibe: 0.80, complexity: 0.55, era: 0.90 }
    },
    {
      id: "mv-42",
      title: "Tich Button",
      genres: ["Romance", "Comedy", "Family"],
      desc: "A loud village-based comedy with multi-angle love stories, weddings, family rivalries, and traditional songs.",
      tags: ["comedy", "village", "farhan saeed", "firoze khan", "wedding", "songs"],
      features: { action: 0.30, pacing: 0.80, vibe: 0.85, complexity: 0.40, era: 0.90 }
    },
    {
      id: "mv-43",
      title: "Quaid-e-Azam Zindabad",
      genres: ["Action", "Comedy", "Satire"],
      desc: "A corrupt police officer gets a moral shock when the picture of Quaid-e-Azam disappears from all currency notes, teaching him honesty.",
      tags: ["police", "corruption", "quaid-e-azam", "fahad mustafa", "mahira khan", "satire", "action"],
      features: { action: 0.75, pacing: 0.80, vibe: 0.75, complexity: 0.60, era: 0.90 }
    },
    {
      id: "mv-44",
      title: "Joyland",
      genres: ["Drama", "Indie"],
      desc: "A critically acclaimed, Cannes-winning drama exploring family dynamics, secret desires, and societal taboos in inner Lahore.",
      tags: ["lahore", "taboo", "cannes winner", "indie", "drama", "artistic"],
      features: { action: 0.05, pacing: 0.40, vibe: 0.35, complexity: 0.95, era: 0.90 }
    },
    {
      id: "mv-45",
      title: "Chupan Chupai",
      genres: ["Comedy", "Thriller", "Crime"],
      desc: "Five dumb guys kidnap a minister's son for quick cash, setting off a wild chain of comical police chases and gang rivalries.",
      tags: ["kidnapping", "comedy", "funny", "ahsankhan", "neelam muneer", "chase"],
      features: { action: 0.50, pacing: 0.85, vibe: 0.80, complexity: 0.40, era: 0.85 }
    },
    {
      id: "mv-46",
      title: "Salakhain (2004)",
      genres: ["Action", "Crime", "Classic"],
      desc: "An action blockbuster following an innocent student who is pushed into the world of crime due to police corruption and seeks vengeance.",
      tags: ["shaan", "crime", "vengeance", "lollywood", "action", "old famous"],
      features: { action: 0.90, pacing: 0.80, vibe: 0.20, complexity: 0.50, era: 0.45 }
    },
    {
      id: "mv-47",
      title: "Ghabrana Nahi Hai",
      genres: ["Comedy", "Crime", "Thriller"],
      desc: "A daughter takes on a land grabber mafia in Karachi using elaborate stings, con-artistry, and satirical politics.",
      tags: ["saba qamar", "land mafia", "karachi", "satire", "con artist", "comedy"],
      features: { action: 0.55, pacing: 0.75, vibe: 0.75, complexity: 0.70, era: 0.90 }
    },
    {
      id: "mv-48",
      title: "Bandish (1980)",
      genres: ["Romance", "Drama", "Classic"],
      desc: "An international co-production starring Nadeem and Shabnam, featuring iconic classic romantic tracks set against scenic locales.",
      tags: ["nadeem", "shabnam", "classic", "songs", "romance", "old famous"],
      features: { action: 0.10, pacing: 0.40, vibe: 0.70, complexity: 0.60, era: 0.20 }
    },
    {
      id: "mv-49",
      title: "Nikah (1998)",
      genres: ["Romance", "Drama", "Classic"],
      desc: "A traditional Lollywood romantic family drama centered on marital issues, family sacrifices, and iconic classical songs.",
      tags: ["syed noor", "lollywood", "classic", "reema khan", "shaan", "marriage", "old famous"],
      features: { action: 0.15, pacing: 0.45, vibe: 0.65, complexity: 0.55, era: 0.35 }
    },
    {
      id: "mv-50",
      title: "Guns and Roses - Ik Junoon (1999)",
      genres: ["Action", "Crime", "Classic"],
      desc: "A high-octane action film starring Shaan Shahid and Resham, revolving around friendships, gangster wars, and redemption.",
      tags: ["lollywood", "shaan", "action", "gangster", "classic", "old famous"],
      features: { action: 0.90, pacing: 0.85, vibe: 0.30, complexity: 0.50, era: 0.35 }
    }
  ],
  books: [
    {
      id: "bk-1",
      title: "Peer-e-Kamil",
      genres: ["Romance", "Spiritual", "Drama"],
      desc: "The iconic journey of Salar and Imama as their paths cross through dark struggles, searching for spiritual guidance and redemption.",
      tags: ["spiritual", "islam", "love", "salar", "imama", "emotional", "blockbuster book"],
      features: { action: 0.20, pacing: 0.45, vibe: 0.70, complexity: 0.85, era: 0.60 }
    },
    {
      id: "bk-2",
      title: "Jannat Ke Pattay",
      genres: ["Thriller", "Romance", "Adventure"],
      desc: "A young Pakistani girl goes to Turkey for study, only to find herself entangled in a high-stakes espionage web involving secrets and faith.",
      tags: ["spy", "secret agent", "hijab", "turkey", "love", "thriller", "adventure"],
      features: { action: 0.65, pacing: 0.75, vibe: 0.60, complexity: 0.80, era: 0.90 }
    },
    {
      id: "bk-3",
      title: "Aag Ka Darya",
      genres: ["Classic", "Historical"],
      desc: "Widely regarded as the subcontinent's most seminal novel, charting 2,000 years of history, partition, and identity across generations.",
      tags: ["history", "philosophy", "literature", "partition", "epic", "classic", "intellectual"],
      features: { action: 0.30, pacing: 0.25, vibe: 0.40, complexity: 1.00, era: 0.05 }
    },
    {
      id: "bk-4",
      title: "Raja Gidh",
      genres: ["Classic", "Philosophical"],
      desc: "A deep philosophical exploration of human desires, comparing greed and forbidden acts (haraam) to the nature of the vulture (gidh).",
      tags: ["psychology", "greed", "philosophy", "lahore", "classic", "bano qudsia"],
      features: { action: 0.10, pacing: 0.30, vibe: 0.15, complexity: 0.95, era: 0.20 }
    },
    {
      id: "bk-5",
      title: "Udaas Naslein",
      genres: ["Classic", "Historical"],
      desc: "An epic novel charting the lives of three generations during the twilight of the British Raj and the painful partition of India and Pakistan.",
      tags: ["partition", "history", "war", "painful", "classic", "literature"],
      features: { action: 0.50, pacing: 0.35, vibe: 0.20, complexity: 0.90, era: 0.10 }
    },
    {
      id: "bk-6",
      title: "Alipur Ka Eli",
      genres: ["Classic", "Biography"],
      desc: "A massive, semi-autobiographical account of Eli, describing his psychological conflicts, family life, and societal taboos.",
      tags: ["psychology", "mumtaz mufti", "autobiography", "lengthy", "classic"],
      features: { action: 0.15, pacing: 0.30, vibe: 0.35, complexity: 0.85, era: 0.15 }
    },
    {
      id: "bk-7",
      title: "Shahab Nama",
      genres: ["Biography", "Spiritual"],
      desc: "The iconic autobiography of a prominent civil servant, detailing Pakistan's political history and his personal spiritual encounters.",
      tags: ["memoir", "history", "bureaucracy", "sufism", "spiritual", "qudrat ullah shahab"],
      features: { action: 0.30, pacing: 0.50, vibe: 0.70, complexity: 0.75, era: 0.40 }
    },
    {
      id: "bk-8",
      title: "Mushaf",
      genres: ["Spiritual", "Suspense"],
      desc: "A young girl discovers a copy of the Quran (Mushaf) that begins to guide her life in mysterious, real-time ways, saving her from betrayals.",
      tags: ["spiritual", "quran", "suspense", "mystery", "guidance", "nemrah ahmed"],
      features: { action: 0.40, pacing: 0.65, vibe: 0.80, complexity: 0.70, era: 0.90 }
    },
    {
      id: "bk-9",
      title: "Bang-e-Dara",
      genres: ["Poetry", "Philosophical", "Classic"],
      desc: "Allama Iqbal's first major Urdu poetry collection, containing patriotic, spiritual, and philosophical verses that awakened the subcontinental youth.",
      tags: ["allama iqbal", "poetry", "philosophy", "classic", "urdu", "patriotism", "old famous"],
      features: { action: 0.30, pacing: 0.40, vibe: 0.80, complexity: 0.90, era: 0.00 }
    },
    {
      id: "bk-10",
      title: "Bal-e-Jibril",
      genres: ["Poetry", "Philosophical", "Classic"],
      desc: "Iqbal's highly complex philosophical poetry collection, diving into concepts of Selfhood (Khudi), spirituality, and intellectual elevation.",
      tags: ["allama iqbal", "khudi", "poetry", "philosophy", "spiritual", "classic", "old famous"],
      features: { action: 0.20, pacing: 0.30, vibe: 0.85, complexity: 1.00, era: 0.05 }
    },
    {
      id: "bk-11",
      title: "Diwan-e-Ghalib",
      genres: ["Poetry", "Classic"],
      desc: "The complete collection of Mirza Ghalib's legendary Urdu ghazals, representing the absolute pinnacle of Urdu love poetry and wit.",
      tags: ["ghalib", "poetry", "ghazals", "love", "classic", "urdu", "old famous"],
      features: { action: 0.05, pacing: 0.25, vibe: 0.50, complexity: 0.95, era: 0.00 }
    },
    {
      id: "bk-12",
      title: "Nuskha-ha-e-Wafa",
      genres: ["Poetry", "Classic"],
      desc: "The complete collected poetry of Faiz Ahmed Faiz, showing revolutionary spirit, romantic metaphors, and social justice activism.",
      tags: ["faiz ahmed faiz", "poetry", "revolution", "romance", "political", "classic", "old famous"],
      features: { action: 0.40, pacing: 0.40, vibe: 0.60, complexity: 0.85, era: 0.20 }
    },
    {
      id: "bk-13",
      title: "Umrao Jan Ada (Novel)",
      genres: ["Classic", "Drama"],
      desc: "The classic 1899 novel by Mirza Hadi Ruswa depicting the life of a poet courtesan in old Lucknow, detailing the social environment of the era.",
      tags: ["novel", "classic", "lucknow", "courtesan", "history", "old famous"],
      features: { action: 0.10, pacing: 0.30, vibe: 0.35, complexity: 0.85, era: 0.00 }
    },
    {
      id: "bk-14",
      title: "Mirat-ul-Uroos",
      genres: ["Classic", "Drama"],
      desc: "Written in 1869 by Deputy Nazir Ahmad, it is considered the first novel in Urdu literature, teaching domestic ethics and morals.",
      tags: ["first novel", "nazir ahmad", "morals", "classic", "old famous", "domestic"],
      features: { action: 0.05, pacing: 0.35, vibe: 0.60, complexity: 0.60, era: 0.00 }
    },
    {
      id: "bk-15",
      title: "Bin Roye Ansoo",
      genres: ["Romance", "Drama"],
      desc: "Umera Ahmed's famous emotional novel tracking unrequited love, jealousy, tragic loss, and family values (adapted into a hit movie).",
      tags: ["romance", "umera ahmed", "love triangle", "emotional", "best seller"],
      features: { action: 0.05, pacing: 0.50, vibe: 0.65, complexity: 0.60, era: 0.70 }
    },
    {
      id: "bk-16",
      title: "Amar Bail",
      genres: ["Romance", "Drama", "Crime"],
      desc: "A massive bestseller novel details the intense love between a bureaucrat and his relative, addressing government corruption and family secrets.",
      tags: ["umera ahmed", "bureaucracy", "corruption", "romance", "emotional", "best seller"],
      features: { action: 0.30, pacing: 0.60, vibe: 0.40, complexity: 0.80, era: 0.70 }
    },
    {
      id: "bk-17",
      title: "Namal",
      genres: ["Thriller", "Crime", "Drama"],
      desc: "Nemrah Ahmed's masterpiece family crime saga weaving law, murder, corporate greed, and Quranic stories of Surah An-Naml.",
      tags: ["nemrah ahmed", "murder mystery", "courtroom", "thriller", "family epic", "best seller"],
      features: { action: 0.60, pacing: 0.75, vibe: 0.30, complexity: 0.95, era: 0.90 }
    },
    {
      id: "bk-18",
      title: "Bano",
      genres: ["Classic", "Historical", "Drama"],
      desc: "Razia Butt's heart-wrenching novel depicting the struggles and horrific experiences of a young Muslim girl during the 1947 partition.",
      tags: ["razia butt", "partition", "tragedy", "patriotism", "dastaan", "classic", "old famous"],
      features: { action: 0.45, pacing: 0.40, vibe: 0.20, complexity: 0.80, era: 0.25 }
    },
    {
      id: "bk-19",
      title: "Khuda Aur Muhabbat",
      genres: ["Romance", "Spiritual", "Drama"],
      desc: "A powerful tale of a rich boy who falls in love with a religious girl and travels to the path of Sufism to find solace.",
      tags: ["hashim nadeem", "sufism", "love", "spiritual", "drama", "best seller"],
      features: { action: 0.15, pacing: 0.50, vibe: 0.70, complexity: 0.75, era: 0.80 }
    },
    {
      id: "bk-20",
      title: "Abdullah",
      genres: ["Spiritual", "Adventure"],
      desc: "Hashim Nadeem's adventure novel tracking a young man's transformation from a regular modern youth into a Sufi mystic.",
      tags: ["hashim nadeem", "mystical", "sufism", "journey", "spiritual", "best seller"],
      features: { action: 0.45, pacing: 0.60, vibe: 0.75, complexity: 0.85, era: 0.85 }
    },
    {
      id: "bk-21",
      title: "Aik Mohabbat Sau Afsane",
      genres: ["Drama", "Philosophical", "Classic"],
      desc: "Ashfaq Ahmed's collection of short stories outlining simple human emotions, societal values, and moral dilemmas in Pakistan.",
      tags: ["ashfaq ahmed", "stories", "philosophy", "morals", "classic", "old famous"],
      features: { action: 0.05, pacing: 0.40, vibe: 0.65, complexity: 0.75, era: 0.20 }
    },
    {
      id: "bk-22",
      title: "Zaviya",
      genres: ["Philosophical", "Spiritual"],
      desc: "Transcripts of Ashfaq Ahmed's highly famous television discussions, sharing simple Sufi wisdom to tackle modern stresses.",
      tags: ["ashfaq ahmed", "sufism", "wisdom", "tv show", "lectures", "philosophical"],
      features: { action: 0.00, pacing: 0.30, vibe: 0.90, complexity: 0.70, era: 0.50 }
    },
    {
      id: "bk-23",
      title: "Khash-o-Khashak Zamane",
      genres: ["Classic", "Historical"],
      desc: "Mustansar Hussain Tarar's epic family saga tracing multiple generations of Punjabi villagers through partition and modernization.",
      tags: ["tarar", "punjab", "village", "generations", "partition", "epic"],
      features: { action: 0.35, pacing: 0.30, vibe: 0.35, complexity: 0.95, era: 0.70 }
    },
    {
      id: "bk-24",
      title: "Pyar Ka Pehla Shehar",
      genres: ["Romance", "Adventure"],
      desc: "A highly famous romantic novel set in Paris, following a young Pakistani traveler and a differently-abled French girl.",
      tags: ["paris", "romance", "travel", "tarar", "love", "classic", "best seller"],
      features: { action: 0.15, pacing: 0.60, vibe: 0.80, complexity: 0.50, era: 0.35 }
    },
    {
      id: "bk-25",
      title: "Bahao",
      genres: ["Classic", "Historical"],
      desc: "Mustansar Hussain Tarar's highly linguistic novel depicting the lives, agricultural practices, and eventual drying of the Ghaggar-Hakra river in the ancient Indus Valley.",
      tags: ["indus valley", "ancient", "history", "linguistics", "river", "artistic"],
      features: { action: 0.20, pacing: 0.20, vibe: 0.30, complexity: 1.00, era: 0.35 }
    },
    {
      id: "bk-26",
      title: "Yadoon Ki Barat",
      genres: ["Biography", "Classic"],
      desc: "The famous, candid autobiography of the revolutionary Urdu poet Josh Malihabadi, detailing his personal affairs and royal meetings.",
      tags: ["josh malihabadi", "autobiography", "poetry", "memoir", "candid", "old famous"],
      features: { action: 0.15, pacing: 0.40, vibe: 0.50, complexity: 0.85, era: 0.15 }
    },
    {
      id: "bk-27",
      title: "Pitras Kay Mazameen",
      genres: ["Comedy", "Classic"],
      desc: "A collection of highly famous humorous essays by Patras Bukhari, satirizing student life, hostel stays, and early 20th-century culture.",
      tags: ["comedy", "satire", "essays", "humor", "patras bukhari", "old famous"],
      features: { action: 0.10, pacing: 0.70, vibe: 0.95, complexity: 0.50, era: 0.00 }
    },
    {
      id: "bk-28",
      title: "Bajang Amad",
      genres: ["Comedy", "Biography", "Classic"],
      desc: "Colonel Muhammad Khan's classic military memoir detailing his humorous adventures in India and abroad during World War II.",
      tags: ["army", "wwii", "comedy", "memoir", "satire", "military", "old famous"],
      features: { action: 0.40, pacing: 0.65, vibe: 0.90, complexity: 0.60, era: 0.10 }
    },
    {
      id: "bk-29",
      title: "Urdu Ki Aakhri Kitaab",
      genres: ["Comedy", "Satire", "Classic"],
      desc: "Ibne Insha's witty, satirical take on old textbooks, covering history, geography, and science with light-hearted sarcasm.",
      tags: ["ibne insha", "satire", "comedy", "parody", "classic", "old famous"],
      features: { action: 0.05, pacing: 0.70, vibe: 0.90, complexity: 0.75, era: 0.20 }
    },
    {
      id: "bk-30",
      title: "Aab-e-Gum",
      genres: ["Comedy", "Classic"],
      desc: "Mushtaq Ahmed Yusufi's crown jewel of humor and nostalgia, reflecting on the disappearing lifestyle of subcontinental migrants.",
      tags: ["mushtaq ahmed yusufi", "humor", "satire", "nostalgia", "classic", "migrants", "old famous"],
      features: { action: 0.05, pacing: 0.35, vibe: 0.85, complexity: 0.90, era: 0.35 }
    },
    {
      id: "bk-31",
      title: "Aangan",
      genres: ["Classic", "Historical"],
      desc: "Khadija Mastoor's partition novel set inside a single household yard, capturing the domestic impact of the independence struggle.",
      tags: ["partition", "household", "politics", "female perspective", "classic", "old famous"],
      features: { action: 0.10, pacing: 0.30, vibe: 0.35, complexity: 0.85, era: 0.10 }
    },
    {
      id: "bk-32",
      title: "Toba Tek Singh",
      genres: ["Classic", "Historical", "Satire"],
      desc: "Saadat Hasan Manto's masterpiece short story satirizing the partition of India by focusing on asylum patients who refuse to swap nations.",
      tags: ["manto", "short story", "satire", "partition", "tragedy", "classic", "old famous"],
      features: { action: 0.15, pacing: 0.40, vibe: 0.15, complexity: 0.95, era: 0.10 }
    },
    {
      id: "bk-33",
      title: "Halim",
      genres: ["Thriller", "Spiritual", "Fantasy"],
      desc: "Nemrah Ahmed's time-travel political thriller focusing on corporate greed, historical mysteries, and spiritual themes.",
      tags: ["nemrah ahmed", "time travel", "thriller", "politics", "fantasy", "mystery"],
      features: { action: 0.55, pacing: 0.75, vibe: 0.55, complexity: 0.90, era: 0.90 }
    },
    {
      id: "bk-34",
      title: "Mera Jeevan Hai Aag Ka Darya",
      genres: ["Biography", "Poetry"],
      desc: "A biographical collection outlining the struggles, poetry, and revolutionary actions of local modern poets in Karachi.",
      tags: ["karachi", "poetry", "struggle", "biography", "revolutionary"],
      features: { action: 0.20, pacing: 0.45, vibe: 0.45, complexity: 0.80, era: 0.80 }
    },
    {
      id: "bk-35",
      title: "Shehr-e-Zaat",
      genres: ["Spiritual", "Drama"],
      desc: "Umera Ahmed's famous novella following a wealthy girl who builds an obsession for a sculpture, leading to self-realization.",
      tags: ["umera ahmed", "spiritual", "self-discovery", "obsession", "drama"],
      features: { action: 0.05, pacing: 0.40, vibe: 0.60, complexity: 0.70, era: 0.70 }
    },
    {
      id: "bk-36",
      title: "Maan Ji",
      genres: ["Classic", "Drama"],
      desc: "Qudrat Ullah Shahab's collection of touchingly simple short stories focusing on motherly love, old Lahore memories, and values.",
      tags: ["mother", "stories", "lahore", "qudrat ullah shahab", "emotional", "classic"],
      features: { action: 0.05, pacing: 0.35, vibe: 0.75, complexity: 0.65, era: 0.30 }
    },
    {
      id: "bk-37",
      title: "Khuda Ki Basti",
      genres: ["Classic", "Historical", "Drama"],
      desc: "Shaukat Siddiqui's realist novel depicting the struggles of a poor family in Karachi, highlighting societal issues and crime.",
      tags: ["karachi", "realist", "poverty", "crime", "classic", "social issues", "old famous"],
      features: { action: 0.25, pacing: 0.40, vibe: 0.15, complexity: 0.85, era: 0.15 }
    },
    {
      id: "bk-38",
      title: "Zarb-e-Kaleem",
      genres: ["Poetry", "Philosophical", "Classic"],
      desc: "Allama Iqbal's declaration of intellectual war against modern materialism and external colonial values, advising youth to be bold.",
      tags: ["allama iqbal", "poetry", "philosophy", "intellectual", "patriotism", "old famous"],
      features: { action: 0.30, pacing: 0.40, vibe: 0.75, complexity: 0.90, era: 0.00 }
    },
    {
      id: "bk-39",
      title: "Ab-e-Hayat",
      genres: ["Romance", "Spiritual", "Drama"],
      desc: "The sequel to Peer-e-Kamil, following the lives of Salar and Imama as they struggle through financial systems and marital life.",
      tags: ["umera ahmed", "sequel", "salar", "imama", "spiritual", "best seller"],
      features: { action: 0.20, pacing: 0.50, vibe: 0.65, complexity: 0.85, era: 0.75 }
    },
    {
      id: "bk-40",
      title: "Tazkira",
      genres: ["Classic", "Biography", "History"],
      desc: "An old literary history and poet biography book compiling classical records of early poets and subcontinental literature.",
      tags: ["biography", "history", "poets", "classic", "old famous"],
      features: { action: 0.05, pacing: 0.20, vibe: 0.50, complexity: 0.95, era: 0.00 }
    },
    {
      id: "bk-41",
      title: "Darbar-e-Dil",
      genres: ["Romance", "Spiritual"],
      desc: "Follows a modern girl who undergoes a religious transformation after a prank call changes the direction of her life.",
      tags: ["umera ahmed", "spiritual", "prank", "romance", "best seller"],
      features: { action: 0.10, pacing: 0.55, vibe: 0.70, complexity: 0.65, era: 0.75 }
    },
    {
      id: "bk-42",
      title: "Karakoram Ka Taj Mahal",
      genres: ["Romance", "Adventure"],
      desc: "Nemrah Ahmed's early bestseller following a trek to the grand mountains of Northern Pakistan, interweaving love and goals.",
      tags: ["mountains", "trekking", "romance", "adventure", "nemrah ahmed"],
      features: { action: 0.50, pacing: 0.65, vibe: 0.80, complexity: 0.60, era: 0.85 }
    },
    {
      id: "bk-43",
      title: "Talism-e-Hoshruba",
      genres: ["Classic", "Fantasy"],
      desc: "The ancient, epic subcontinental magical fantasy saga of tricksters, sorcerers, and wars, filled with eastern mythological imagination.",
      tags: ["fantasy", "magic", "sorcery", "epic", "tricksters", "old famous", "dastan"],
      features: { action: 0.75, pacing: 0.50, vibe: 0.55, complexity: 0.90, era: 0.00 }
    },
    {
      id: "bk-44",
      title: "Kulyat-e-Iqbal",
      genres: ["Poetry", "Philosophical", "Classic"],
      desc: "The complete collection of Allama Iqbal's Urdu philosophical poetry, representing the base of the national ideology.",
      tags: ["allama iqbal", "complete poetry", "philosophy", "spiritual", "classic", "old famous"],
      features: { action: 0.25, pacing: 0.35, vibe: 0.80, complexity: 0.95, era: 0.00 }
    },
    {
      id: "bk-45",
      title: "Zarguzasht",
      genres: ["Comedy", "Classic"],
      desc: "Mushtaq Ahmed Yusufi's autobiographical banking humor novel detailing his comical encounters in banking career.",
      tags: ["banking", "humor", "yusufi", "satire", "classic", "old famous"],
      features: { action: 0.10, pacing: 0.60, vibe: 0.90, complexity: 0.75, era: 0.25 }
    },
    {
      id: "bk-46",
      title: "Khakam Badahan",
      genres: ["Comedy", "Classic"],
      desc: "Yusufi's first major collection of humor essays, setting a new standard for wordplay and intellectual satire in Urdu.",
      tags: ["yusufi", "humor", "satire", "essays", "classic", "old famous"],
      features: { action: 0.05, pacing: 0.55, vibe: 0.90, complexity: 0.70, era: 0.20 }
    },
    {
      id: "bk-47",
      title: "Kashf-ul-Mahjoob",
      genres: ["Classic", "Spiritual"],
      desc: "The ancient Persian Sufi manual by Hazrat Data Ganj Bakhsh (Ali Hujwiri) translated to Urdu, detailing Sufi paths.",
      tags: ["sufism", "data ganj bakhsh", "spiritual", "manual", "classic", "old famous"],
      features: { action: 0.00, pacing: 0.15, vibe: 0.95, complexity: 0.95, era: 0.00 }
    },
    {
      id: "bk-48",
      title: "Bachpan Ka December",
      genres: ["Romance", "Drama"],
      desc: "Hashim Nadeem's romantic novel detailing a childhood love that matures through separation and personal growth.",
      tags: ["childhood", "romance", "december", "hashim nadeem", "emotional"],
      features: { action: 0.05, pacing: 0.50, vibe: 0.75, complexity: 0.60, era: 0.75 }
    },
    {
      id: "bk-49",
      title: "Safar Nama Shimali Ilaqajaat",
      genres: ["Adventure", "Classic"],
      desc: "Mustansar Hussain Tarar's highly famous travelogue detailing his early journeys to the scenic mountains of Northern Pakistan.",
      tags: ["travel", "mountains", "northern pakistan", "tarar", "nature", "old famous"],
      features: { action: 0.40, pacing: 0.60, vibe: 0.90, complexity: 0.50, era: 0.30 }
    },
    {
      id: "bk-50",
      title: "Mirat-ul-Asrar",
      genres: ["Classic", "Historical", "Spiritual"],
      desc: "An ancient biographical account of saints and spiritual leaders detailing Sufi lineages in the subcontinent.",
      tags: ["saints", "sufism", "history", "spiritual", "classic", "old famous"],
      features: { action: 0.00, pacing: 0.20, vibe: 0.90, complexity: 0.90, era: 0.00 }
    }
  ],
  games: [
    {
      id: "gm-1",
      title: "Ludo Star",
      genres: ["Board", "Casual"],
      desc: "The mega-hit mobile board game that swept Pakistan, bringing friends and families together to compete online in dice battles.",
      tags: ["ludo", "dice", "multiplayer", "board game", "friends", "pakistani craze", "mobile"],
      features: { action: 0.10, pacing: 0.45, vibe: 0.95, complexity: 0.25, era: 0.90 }
    },
    {
      id: "gm-2",
      title: "Real Cricket",
      genres: ["Sports", "Arcade"],
      desc: "The ultimate cricket simulation game where players lead Team Pakistan (Green Shirts) to victory in the World Cup under roaring crowds.",
      tags: ["cricket", "babar azam", "sports", "green shirts", "world cup", "tournament"],
      features: { action: 0.75, pacing: 0.70, vibe: 0.85, complexity: 0.45, era: 0.95 }
    },
    {
      id: "gm-3",
      title: "Tekken (Pakistan Arcade Scene)",
      genres: ["Fighting", "Action"],
      desc: "Celebrating Pakistan's dominance in the global Tekken arena. Train like Arslan Ash or Atif Butt and master complex fighting combos.",
      tags: ["fighting", "e-sports", "arslan ash", "arcade", "lahore", "combos", "champion"],
      features: { action: 1.00, pacing: 0.95, vibe: 0.40, complexity: 0.90, era: 0.95 }
    },
    {
      id: "gm-4",
      title: "PUBG Mobile (Pakistan Server)",
      genres: ["Action", "Shooter"],
      desc: "Drop into Erangel, squad up with local players, and battle for the Chicken Dinner on Pakistan's highly competitive servers.",
      tags: ["battle royale", "pubg", "shooting", "quad", "voice chat", "local gaming"],
      features: { action: 0.95, pacing: 0.85, vibe: 0.30, complexity: 0.60, era: 0.95 }
    },
    {
      id: "gm-5",
      title: "The Last Hope: Trump vs Kim",
      genres: ["Action", "Indie"],
      desc: "A quirky satirical game created by Pakistani independent developers that went viral for its humorous political parody.",
      tags: ["indie", "satirical", "viral", "pakistani developers", "parody", "funny"],
      features: { action: 0.60, pacing: 0.75, vibe: 0.85, complexity: 0.30, era: 0.90 }
    },
    {
      id: "gm-6",
      title: "Lost Humanity",
      genres: ["Action", "Indie"],
      desc: "A sci-fi indie game project developed in Pakistan showcasing local talent in 3D game engines and futuristic storytelling.",
      tags: ["indie", "sci-fi", "local developers", "robotic", "futuristic"],
      features: { action: 0.80, pacing: 0.70, vibe: 0.35, complexity: 0.75, era: 0.95 }
    },
    {
      id: "gm-7",
      title: "Real Umpire Cricket",
      genres: ["Casual", "Sports"],
      desc: "An interactive decision game where you play as a cricket umpire, making tough LBW and catch calls under intense pressure.",
      tags: ["cricket", "umpire", "decision-making", "sports", "simple"],
      features: { action: 0.20, pacing: 0.50, vibe: 0.70, complexity: 0.50, era: 0.85 }
    },
    {
      id: "gm-8",
      title: "Karachi Traffic Run",
      genres: ["Arcade", "Endless Runner"],
      desc: "Navigate through the chaotic streets of Karachi on a rickshaw, dodging buses, bikes, and dynamic traffic hazards.",
      tags: ["karachi", "rickshaw", "traffic", "endless runner", "funny", "local culture"],
      features: { action: 0.80, pacing: 0.90, vibe: 0.90, complexity: 0.30, era: 0.85 }
    },
    {
      id: "gm-9",
      title: "Gilli Danda",
      genres: ["Traditional", "Outdoor"],
      desc: "The ancient traditional street sport played with a small wooden peg (danda) and a longer stick (gilli) in rural fields.",
      tags: ["traditional", "outdoor", "street game", "gilli danda", "wood", "village", "old famous"],
      features: { action: 0.60, pacing: 0.50, vibe: 0.80, complexity: 0.30, era: 0.00 }
    },
    {
      id: "gm-10",
      title: "Kanchay (Marbles)",
      genres: ["Traditional", "Outdoor"],
      desc: "The nostalgic street game of flicking glass marbles to strike targets on dirt playgrounds, highly popular among old generations.",
      tags: ["kanchay", "marbles", "glass", "street game", "nostalgic", "outdoor", "old famous"],
      features: { action: 0.40, pacing: 0.40, vibe: 0.85, complexity: 0.35, era: 0.00 }
    },
    {
      id: "gm-11",
      title: "Carrom Board",
      genres: ["Traditional", "Indoor"],
      desc: "The absolute standard indoor tabletop game in Pakistani tea stalls (Dhabas) and living rooms, flicking strikers to pocket carrom men.",
      tags: ["carrom", "tabletop", "indoor", "dhaba", "friends", "traditional", "old famous"],
      features: { action: 0.30, pacing: 0.60, vibe: 0.90, complexity: 0.40, era: 0.15 }
    },
    {
      id: "gm-12",
      title: "Physical Ludo",
      genres: ["Traditional", "Indoor"],
      desc: "The traditional cardboard Ludo game, a standard family pastime during power outages and Sunday afternoons.",
      tags: ["ludo", "board game", "family", "indoor", "dice", "traditional", "old famous"],
      features: { action: 0.05, pacing: 0.35, vibe: 0.95, complexity: 0.20, era: 0.10 }
    },
    {
      id: "gm-13",
      title: "Oonch Neech",
      genres: ["Traditional", "Outdoor"],
      desc: "A tag game where height provides safety; players run around seeking high surfaces to avoid the chaser.",
      tags: ["tag", "running", "street game", "traditional", "kids", "old famous"],
      features: { action: 0.70, pacing: 0.80, vibe: 0.90, complexity: 0.15, era: 0.00 }
    },
    {
      id: "gm-14",
      title: "Yassu Panju",
      genres: ["Traditional", "Indoor"],
      desc: "A rapid hand-slap game played by children, guessing fingers to determine who gets to slap the other players.",
      tags: ["hand game", "rapid", "slap", "kids", "traditional", "old famous"],
      features: { action: 0.50, pacing: 0.90, vibe: 0.80, complexity: 0.10, era: 0.00 }
    },
    {
      id: "gm-15",
      title: "Pitho Garam",
      genres: ["Traditional", "Outdoor"],
      desc: "A fast street game of piling seven flat stones, knocking them down with a ball, and trying to rebuild the pile before getting tagged by the ball.",
      tags: ["pitho garam", "seven stones", "street game", "ball", "tag", "traditional", "old famous"],
      features: { action: 0.85, pacing: 0.85, vibe: 0.90, complexity: 0.25, era: 0.00 }
    },
    {
      id: "gm-16",
      title: "Baraf Paani",
      genres: ["Traditional", "Outdoor"],
      desc: "A local version of freeze tag, where tagging someone freezes them ('Baraf') until a teammate tags them to unfreeze ('Paani').",
      tags: ["freeze tag", "running", "kids", "street game", "traditional", "old famous"],
      features: { action: 0.75, pacing: 0.80, vibe: 0.90, complexity: 0.15, era: 0.00 }
    },
    {
      id: "gm-17",
      title: "Kho Kho",
      genres: ["Traditional", "Sports"],
      desc: "A classic subcontinental tag team sport requiring extreme agility, tactical blocking, and chasing strategies.",
      tags: ["sports", "tag", "team", "running", "traditional", "old famous"],
      features: { action: 0.80, pacing: 0.85, vibe: 0.80, complexity: 0.40, era: 0.05 }
    },
    {
      id: "gm-18",
      title: "Kabaddi",
      genres: ["Traditional", "Sports"],
      desc: "A high-intensity contact sport of wrestling and tagging defenders while holding one's breath, highly celebrated in Punjab.",
      tags: ["kabaddi", "sports", "wrestling", "punjab", "strength", "traditional", "old famous"],
      features: { action: 0.95, pacing: 0.75, vibe: 0.75, complexity: 0.50, era: 0.10 }
    },
    {
      id: "gm-19",
      title: "Gilli Danda Mobile",
      genres: ["Sports", "Casual"],
      desc: "A modern mobile game converting the traditional street stick-peg sport into touch-screen gameplay.",
      tags: ["gilli danda", "mobile", "casual", "touch screen", "digital traditional"],
      features: { action: 0.50, pacing: 0.60, vibe: 0.85, complexity: 0.30, era: 0.90 }
    },
    {
      id: "gm-20",
      title: "EA Sports Cricket 07",
      genres: ["Sports", "Classic"],
      desc: "The legendary PC game that remains widely played in Pakistan due to extensive local community patches (custom green jerseys/stadiums).",
      tags: ["cricket", "cricket 07", "pc game", "patch", "nostalgia", "classic", "old famous"],
      features: { action: 0.70, pacing: 0.65, vibe: 0.90, complexity: 0.45, era: 0.50 }
    },
    {
      id: "gm-21",
      title: "Real Cricket 24",
      genres: ["Sports", "Arcade"],
      desc: "The most modern mobile cricket simulation, featuring highly realistic bowling actions, commentary, and tournaments.",
      tags: ["cricket", "mobile", "graphics", "babar azam", "green team", "sports"],
      features: { action: 0.80, pacing: 0.75, vibe: 0.80, complexity: 0.60, era: 0.95 }
    },
    {
      id: "gm-22",
      title: "WCC3 (World Cricket Championship)",
      genres: ["Sports", "Arcade"],
      desc: "Award-winning mobile cricket franchise game with realistic physics, professional commentary, and deep career modes.",
      tags: ["cricket", "wcc", "mobile", "career mode", "sports"],
      features: { action: 0.75, pacing: 0.70, vibe: 0.80, complexity: 0.55, era: 0.95 }
    },
    {
      id: "gm-23",
      title: "Free Fire (Pak Server)",
      genres: ["Action", "Shooter"],
      desc: "A highly popular lightweight battle royale game on mobile, hosting massive local competitive events in Pakistan.",
      tags: ["battle royale", "shooting", "mobile", "local server", "multiplayer"],
      features: { action: 0.95, pacing: 0.90, vibe: 0.40, complexity: 0.55, era: 0.95 }
    },
    {
      id: "gm-24",
      title: "Counter-Strike 1.6",
      genres: ["Action", "Shooter", "Classic"],
      desc: "The definitive LAN gaming cafe shooter that defined the 2000s multiplayer culture in cities like Lahore and Karachi.",
      tags: ["counter strike", "lan cafe", "nostalgia", "shooting", "de_dust2", "old famous"],
      features: { action: 0.90, pacing: 0.85, vibe: 0.35, complexity: 0.70, era: 0.40 }
    },
    {
      id: "gm-25",
      title: "GTA San Andreas (Pak Edition)",
      genres: ["Adventure", "Action", "Classic"],
      desc: "The classic open-world game, extensively modded in Pakistan with local rickshaws, green buses, and national songs.",
      tags: ["gta", "modded", "rickshaw", "karachi bus", "open world", "old famous"],
      features: { action: 0.85, pacing: 0.80, vibe: 0.70, complexity: 0.60, era: 0.50 }
    },
    {
      id: "gm-26",
      title: "NFS: Most Wanted (2005)",
      genres: ["Racing", "Classic"],
      desc: "The legendary street-racing game that filled local LAN gaming centers with competitive drag and speedway matches.",
      tags: ["racing", "lan cafe", "nostalgia", "bmw m3", "pursuit", "old famous"],
      features: { action: 0.80, pacing: 0.90, vibe: 0.70, complexity: 0.40, era: 0.45 }
    },
    {
      id: "gm-27",
      title: "FIFA / EA Sports FC",
      genres: ["Sports", "Arcade"],
      desc: "The leading console football game played extensively in local gaming clubs and youth rooms across Pakistan.",
      tags: ["football", "fifa", "console", "club", "multiplayer", "sports"],
      features: { action: 0.70, pacing: 0.80, vibe: 0.80, complexity: 0.50, era: 0.95 }
    },
    {
      id: "gm-28",
      title: "King of Fighters 2002",
      genres: ["Fighting", "Classic"],
      desc: "A legendary fighting game that occupied local arcade cabinets in neighborhood coin-shops during the 2000s.",
      tags: ["fighting", "arcade", "tokens", "retro", "combos", "old famous"],
      features: { action: 0.95, pacing: 0.90, vibe: 0.45, complexity: 0.85, era: 0.30 }
    },
    {
      id: "gm-29",
      title: "Metal Slug 3",
      genres: ["Action", "Arcade", "Classic"],
      desc: "The classic run-and-gun arcade side-scroller game popular in coin-shops for cooperative multiplayer runs.",
      tags: ["arcade", "tokens", "run and gun", "retro", "coop", "old famous"],
      features: { action: 0.90, pacing: 0.85, vibe: 0.75, complexity: 0.30, era: 0.30 }
    },
    {
      id: "gm-30",
      title: "Street Fighter V",
      genres: ["Fighting", "Action"],
      desc: "The competitive fighting franchise game that holds a major spot in Pakistani e-sports alongside Tekken.",
      tags: ["fighting", "e-sports", "street fighter", "lahore", "arcade", "combos"],
      features: { action: 0.95, pacing: 0.90, vibe: 0.50, complexity: 0.80, era: 0.90 }
    },
    {
      id: "gm-31",
      title: "Call of Duty: Mobile",
      genres: ["Action", "Shooter"],
      desc: "A highly competitive mobile shooter bringing COD's famous maps and fast-paced gunplay to local players.",
      tags: ["shooting", "cod", "mobile", "multiplayer", "ranked match"],
      features: { action: 0.95, pacing: 0.90, vibe: 0.30, complexity: 0.65, era: 0.95 }
    },
    {
      id: "gm-32",
      title: "Clash of Clans",
      genres: ["Strategy", "Casual"],
      desc: "A strategy mobile game where players build villages, train armies, and join local clans to participate in Clan Wars.",
      tags: ["clash of clans", "strategy", "clans", "mobile", "clan wars"],
      features: { action: 0.40, pacing: 0.40, vibe: 0.80, complexity: 0.70, era: 0.85 }
    },
    {
      id: "gm-33",
      title: "Subway Surfers",
      genres: ["Arcade", "Casual"],
      desc: "An endless runner mobile game that remains a classic on almost every child's smartphone in Pakistan.",
      tags: ["endless runner", "casual", "trains", "mobile", "easy"],
      features: { action: 0.60, pacing: 0.85, vibe: 0.95, complexity: 0.20, era: 0.80 }
    },
    {
      id: "gm-34",
      title: "Candy Crush Saga",
      genres: ["Puzzle", "Casual"],
      desc: "The candy-matching puzzle game that captured the attention of mothers and casual gamers across the nation.",
      tags: ["candy crush", "puzzle", "match 3", "casual", "mobile", "housewives"],
      features: { action: 0.00, pacing: 0.35, vibe: 0.95, complexity: 0.30, era: 0.80 }
    },
    {
      id: "gm-35",
      title: "Angry Birds",
      genres: ["Puzzle", "Casual"],
      desc: "The physics-based bird-slinging mobile game that was highly popular during the early smartphone wave in Pakistan.",
      tags: ["birds", "slingshot", "physics", "puzzle", "casual", "mobile"],
      features: { action: 0.20, pacing: 0.50, vibe: 0.90, complexity: 0.40, era: 0.70 }
    },
    {
      id: "gm-36",
      title: "Shatranj (Chess)",
      genres: ["Traditional", "Indoor"],
      desc: "The intellectual board game of Chess, played in local parks and neighborhood tea-shops by veterans and youngsters.",
      tags: ["chess", "shatranj", "intellectual", "indoor", "traditional", "old famous"],
      features: { action: 0.00, pacing: 0.15, vibe: 0.60, complexity: 1.00, era: 0.10 }
    },
    {
      id: "gm-37",
      title: "Damra (Drafts)",
      genres: ["Traditional", "Indoor"],
      desc: "A simplified board game similar to checkers, played using bottle caps on a hand-drawn grid in villages.",
      tags: ["checkers", "board game", "bottle caps", "traditional", "village", "old famous"],
      features: { action: 0.00, pacing: 0.30, vibe: 0.80, complexity: 0.40, era: 0.05 }
    },
    {
      id: "gm-38",
      title: "Court Piece (Rung / Tas)",
      genres: ["Traditional", "Indoor"],
      desc: "The most popular traditional card game in Pakistan, involving strategy, trick-taking, and partner calls (Rung).",
      tags: ["cards", "tas", "rung", "court piece", "indoor", "traditional", "old famous"],
      features: { action: 0.05, pacing: 0.40, vibe: 0.80, complexity: 0.65, era: 0.10 }
    },
    {
      id: "gm-39",
      title: "Chhupan Chhupai",
      genres: ["Traditional", "Outdoor"],
      desc: "The standard playground game of Hide and Seek, played in street alleys and houses during evenings.",
      tags: ["hide and seek", "street game", "kids", "traditional", "old famous"],
      features: { action: 0.40, pacing: 0.50, vibe: 0.90, complexity: 0.20, era: 0.00 }
    },
    {
      id: "gm-40",
      title: "Stapoo",
      genres: ["Traditional", "Outdoor"],
      desc: "A hopscotch street game played mostly by girls, throwing a slate piece into chalked blocks and hopping through them.",
      tags: ["hopscotch", "street game", "girls", "traditional", "kids", "old famous"],
      features: { action: 0.30, pacing: 0.45, vibe: 0.90, complexity: 0.20, era: 0.00 }
    },
    {
      id: "gm-41",
      title: "Kith Kith",
      genres: ["Traditional", "Outdoor"],
      desc: "A hopping street game variation requiring balance and accuracy to clear marked blocks without touching borders.",
      tags: ["hopscotch", "balance", "street game", "traditional", "old famous"],
      features: { action: 0.30, pacing: 0.40, vibe: 0.85, complexity: 0.25, era: 0.00 }
    },
    {
      id: "gm-42",
      title: "Bandar Killa",
      genres: ["Traditional", "Outdoor"],
      desc: "A rural Punjabi farm game where a 'monkey' stands near a pole with ropes, defending a pile of shoes from other players.",
      tags: ["punjab", "farm game", "shoes", "monkey", "funny", "traditional", "old famous"],
      features: { action: 0.80, pacing: 0.85, vibe: 0.90, complexity: 0.20, era: 0.00 }
    },
    {
      id: "gm-43",
      title: "Kokla Chhapaki",
      genres: ["Traditional", "Outdoor"],
      desc: "A traditional singing circular game where kids sit in a circle while one drops a cloth behind someone without them noticing.",
      tags: ["singing", "circular", "kids", "street game", "traditional", "old famous"],
      features: { action: 0.45, pacing: 0.55, vibe: 0.95, complexity: 0.15, era: 0.00 }
    },
    {
      id: "gm-44",
      title: "Pakdam Pakdai",
      genres: ["Traditional", "Outdoor"],
      desc: "The ultimate chase-and-tag game played in every street corner of Pakistan by school kids.",
      tags: ["chase", "tag", "running", "kids", "traditional", "old famous"],
      features: { action: 0.70, pacing: 0.80, vibe: 0.90, complexity: 0.10, era: 0.00 }
    },
    {
      id: "gm-45",
      title: "Real Rickshaw Drive",
      genres: ["Simulation", "Casual"],
      desc: "A mobile simulator allowing players to navigate a customized local auto-rickshaw through dense city traffic.",
      tags: ["rickshaw", "simulation", "traffic", "mobile", "local culture"],
      features: { action: 0.50, pacing: 0.75, vibe: 0.85, complexity: 0.30, era: 0.90 }
    },
    {
      id: "gm-46",
      title: "Pakistan Bus Simulator",
      genres: ["Simulation", "Casual"],
      desc: "A driving game showcasing highly detailed colorful Pakistani local buses, complete with local horn tracks.",
      tags: ["bus simulator", "truck art", "horn", "highway", "local culture", "mobile"],
      features: { action: 0.45, pacing: 0.70, vibe: 0.85, complexity: 0.40, era: 0.90 }
    },
    {
      id: "gm-47",
      title: "CPEC Express Truck Driver",
      genres: ["Simulation", "Adventure"],
      desc: "Drive massive decorated trucks along the Karakoram Highway from Kashgar to Gwadar, dealing with land slides.",
      tags: ["truck driver", "cpec", "karakoram", "truck art", "highway", "scenery"],
      features: { action: 0.60, pacing: 0.65, vibe: 0.80, complexity: 0.50, era: 0.90 }
    },
    {
      id: "gm-48",
      title: "Lahore Street Racing",
      genres: ["Racing", "Indie"],
      desc: "An independent local drag racing game featuring local customized cars competing on major roads of Lahore.",
      tags: ["racing", "lahore", "drag race", "indie", "custom cars"],
      features: { action: 0.80, pacing: 0.85, vibe: 0.75, complexity: 0.35, era: 0.90 }
    },
    {
      id: "gm-49",
      title: "Peshawar Kite Flying",
      genres: ["Simulation", "Casual"],
      desc: "A mobile simulator of kite-flying where players compete in string-cutting duels over Peshawar rooftops.",
      tags: ["kite flying", "basant", "peshawar", "patang", "duels", "mobile"],
      features: { action: 0.55, pacing: 0.70, vibe: 0.85, complexity: 0.40, era: 0.90 }
    },
    {
      id: "gm-50",
      title: "Patang Bazi (Basant Kite Simulator)",
      genres: ["Simulation", "Traditional"],
      desc: "Celebrate the colorful spring festival of Basant on virtual rooftops, managing thread tension to cut opponent kites.",
      tags: ["basant", "kite fighting", "patang bazi", "rooftop", "traditional", "old famous"],
      features: { action: 0.60, pacing: 0.75, vibe: 0.90, complexity: 0.45, era: 0.50 }
    }
  ]
};

// Application State
const state = {
  activeDomain: "movies",
  userProfile: {
    features: {
      action: 0.50,
      pacing: 0.50,
      vibe: 0.50,
      complexity: 0.50,
      era: 0.50
    },
    genres: new Set(),
    tags: []
  },
  feedback: {}, // Schema: { itemId: 'like' | 'dislike' }
  customItems: {
    movies: [],
    books: [],
    games: []
  }
};

// UI Element Selections
const el = {
  domainButtons: document.querySelectorAll(".domain-btn"),
  resetBtn: document.getElementById("reset-profile-btn"),
  vectorValuesList: document.getElementById("vector-values-list"),
  
  // Sliders
  sliderAction: document.getElementById("slider-action"),
  sliderPacing: document.getElementById("slider-pacing"),
  sliderVibe: document.getElementById("slider-vibe"),
  sliderComplexity: document.getElementById("slider-complexity"),
  sliderEra: document.getElementById("slider-era"),
  
  // Slider Value Displays
  valAction: document.getElementById("val-action"),
  valPacing: document.getElementById("val-pacing"),
  valVibe: document.getElementById("val-vibe"),
  valComplexity: document.getElementById("val-complexity"),
  valEra: document.getElementById("val-era"),
  
  // Additional Filters
  genreContainer: document.getElementById("genre-checkboxes-container"),
  tagInput: document.getElementById("tag-input"),
  activeTagsList: document.getElementById("active-tags-list"),
  searchBar: document.getElementById("search-bar"),
  mixRatio: document.getElementById("mix-ratio"),
  
  // Recommendations Area
  recommendationsContainer: document.getElementById("recommendations-container"),
  matchCountBadge: document.getElementById("match-count-badge"),
  
  // Custom Item Form
  addItemForm: document.getElementById("add-item-form"),
  
  // Profile Modal Elements
  profileToggleBtn: document.getElementById("profile-toggle-btn"),
  profileModal: document.getElementById("profile-modal"),
  closeModalBtn: document.getElementById("close-modal-btn")
};

// --- SIMILARITY MATHEMATICS ---

/**
 * Calculates Cosine Similarity between user preference vector and item vector.
 * Equation: (A . B) / (||A|| * ||B||)
 */
function calculateCosineSimilarity(vecA, vecB) {
  let dotProduct = 0.0;
  let normA = 0.0;
  let normB = 0.0;
  
  const keys = Object.keys(vecA);
  for (const key of keys) {
    const valA = vecA[key];
    const valB = vecB[key] || 0.0;
    dotProduct += valA * valB;
    normA += valA * valA;
    normB += valB * valB;
  }
  
  if (normA === 0 || normB === 0) return 0.0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Calculates Tag Overlap Score (Percentage of user interest tags matched in item tags)
 */
function calculateTagSimilarity(userTags, itemTags) {
  if (userTags.length === 0) return 0.0;
  
  let matches = 0;
  userTags.forEach(uTag => {
    const cleanUTag = uTag.toLowerCase().trim();
    const found = itemTags.some(iTag => {
      const cleanITag = iTag.toLowerCase().trim();
      return cleanITag.includes(cleanUTag) || cleanUTag.includes(cleanITag);
    });
    if (found) {
      matches++;
    }
  });
  
  return matches / userTags.length;
}

// --- DATA CONSTITUTION ---

/**
 * Gets all items for the active domain (including injected custom items)
 */
function getActiveDatabase() {
  const baseItems = databases[state.activeDomain] || [];
  const customItems = state.customItems[state.activeDomain] || [];
  return [...baseItems, ...customItems];
}

/**
 * Extracts unique genres in the active database to populate genre filters
 */
function getUniqueGenres() {
  const db = getActiveDatabase();
  const genres = new Set();
  db.forEach(item => {
    item.genres.forEach(g => genres.add(g));
  });
  return Array.from(genres).sort();
}

// --- UI UPDATERS & STATE MODIFIERS ---

/**
 * Updates the text descriptions & values in the active profile vector card
 */
function renderProfileVectorDisplay() {
  const v = state.userProfile.features;
  el.vectorValuesList.innerHTML = `
    <div class="vector-chip" title="Drama vs Action">
      <span class="v-label">ACT</span>
      <span class="v-value">${v.action.toFixed(2)}</span>
    </div>
    <div class="vector-chip" title="Slow/Deep vs Fast/Snappy">
      <span class="v-label">PAC</span>
      <span class="v-value">${v.pacing.toFixed(2)}</span>
    </div>
    <div class="vector-chip" title="Dark vs Light Tone">
      <span class="v-label">VIB</span>
      <span class="v-value">${v.vibe.toFixed(2)}</span>
    </div>
    <div class="vector-chip" title="Simple vs Complex">
      <span class="v-label">CPX</span>
      <span class="v-value">${v.complexity.toFixed(2)}</span>
    </div>
    <div class="vector-chip" title="Classic vs Modern">
      <span class="v-label">ERA</span>
      <span class="v-value">${v.era.toFixed(2)}</span>
    </div>
  `;
  
  // Set slider values to match state
  el.sliderAction.value = v.action;
  el.valAction.textContent = `${Math.round(v.action * 100)}%`;
  
  el.sliderPacing.value = v.pacing;
  el.valPacing.textContent = `${Math.round(v.pacing * 100)}%`;
  
  el.sliderVibe.value = v.vibe;
  el.valVibe.textContent = `${Math.round(v.vibe * 100)}%`;
  
  el.sliderComplexity.value = v.complexity;
  el.valComplexity.textContent = `${Math.round(v.complexity * 100)}%`;
  
  el.sliderEra.value = v.era;
  el.valEra.textContent = `${Math.round(v.era * 100)}%`;
}

/**
 * Dynamically builds genre checkbox options based on current domain database
 */
function renderGenreFilters() {
  const genres = getUniqueGenres();
  el.genreContainer.innerHTML = "";
  
  genres.forEach(genre => {
    const label = document.createElement("label");
    label.className = "genre-chip";
    
    const isChecked = state.userProfile.genres.has(genre);
    
    label.innerHTML = `
      <input type="checkbox" value="${genre}" ${isChecked ? 'checked' : ''}>
      <span>${genre}</span>
    `;
    
    label.querySelector("input").addEventListener("change", (e) => {
      if (e.target.checked) {
        state.userProfile.genres.add(genre);
      } else {
        state.userProfile.genres.delete(genre);
      }
      renderRecommendations();
    });
    
    el.genreContainer.appendChild(label);
  });
}

/**
 * Visualizes dynamic keyword bubbles
 */
function renderKeywordTags() {
  el.activeTagsList.innerHTML = "";
  state.userProfile.tags.forEach((tag, idx) => {
    const bubble = document.createElement("div");
    bubble.className = "tag-bubble";
    bubble.innerHTML = `
      <span>${tag}</span>
      <button data-index="${idx}">&times;</button>
    `;
    
    bubble.querySelector("button").addEventListener("click", () => {
      state.userProfile.tags.splice(idx, 1);
      renderKeywordTags();
      renderRecommendations();
    });
    
    el.activeTagsList.appendChild(bubble);
  });
}

// --- RECOMMENDATION GENERATOR ---

/**
 * Calculates recommendation similarity score and filters items
 */
function renderRecommendations() {
  const db = getActiveDatabase();
  const mixRatio = parseFloat(el.mixRatio.value); // Slider ratio: Vector weight vs Keyword weight
  const searchText = el.searchBar.value.toLowerCase().trim();
  
  let scoredItems = db.map(item => {
    // 1. Calculate Cosine Vector Similarity
    const cosineSim = calculateCosineSimilarity(state.userProfile.features, item.features);
    
    // 2. Calculate Jaccard-like tag matches
    const tagSim = calculateTagSimilarity(state.userProfile.tags, item.tags);
    
    // 3. Combined Score Formula
    const combinedScore = (mixRatio * cosineSim) + ((1.0 - mixRatio) * tagSim);
    
    return {
      ...item,
      cosineSim,
      tagSim,
      combinedScore
    };
  });
  
  // Filter by search text (checks Title, Genres, Synopsis, and Tags)
  if (searchText) {
    scoredItems = scoredItems.filter(item => {
      return item.title.toLowerCase().includes(searchText) ||
             item.desc.toLowerCase().includes(searchText) ||
             item.genres.some(g => g.toLowerCase().includes(searchText)) ||
             item.tags.some(t => t.toLowerCase().includes(searchText));
    });
  }
  
  // Filter by Checked Genres (if any are selected, the item must contain at least one of them)
  if (state.userProfile.genres.size > 0) {
    scoredItems = scoredItems.filter(item => {
      return item.genres.some(g => state.userProfile.genres.has(g));
    });
  }
  
  // Sort by final combined score descending
  scoredItems.sort((a, b) => b.combinedScore - a.combinedScore);
  
  // Render result cards
  el.recommendationsContainer.innerHTML = "";
  el.matchCountBadge.textContent = `${scoredItems.length} items found`;
  
  if (scoredItems.length === 0) {
    el.recommendationsContainer.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--text-secondary); background: rgba(0,0,0,0.1); border-radius: 12px; border: 1px dashed var(--border-glass)">
        <p style="font-weight: 500; font-size: 1.1rem; margin-bottom: 0.5rem;">No recommendation matches found</p>
        <p style="font-size: 0.85rem; color: var(--text-muted);">Try adjusting your sliders, tags, or clearing the search filter.</p>
      </div>
    `;
    return;
  }
  
  scoredItems.forEach(item => {
    const card = document.createElement("div");
    
    // High match classification
    const percentage = Math.round(item.combinedScore * 100);
    const isHighMatch = percentage >= 80;
    
    card.className = `rec-card ${isHighMatch ? 'high-match-card' : ''}`;
    
    // Genres HTML
    const genresHTML = item.genres.map(g => `<span class="genre-badge">${g}</span>`).join("");
    
    // Check if user already provided feedback for this item
    const currentFeedback = state.feedback[item.id];
    const likedClass = currentFeedback === "like" ? "liked" : "";
    const dislikedClass = currentFeedback === "dislike" ? "disliked" : "";
    
    card.innerHTML = `
      <div>
        <div class="card-top">
          <div class="item-genre-badges">${genresHTML}</div>
          <div class="score-badge ${isHighMatch ? 'high-match' : ''}" title="Cosine Sim: ${Math.round(item.cosineSim*100)}% | Keyword Sim: ${Math.round(item.tagSim*100)}%">
            <span class="score-num">${percentage}%</span>
            <span class="score-label">match</span>
          </div>
        </div>
        <h3 class="item-title">${item.title}</h3>
        <p class="item-desc">${item.desc}</p>
      </div>
      
      <div>
        <div class="attribute-matches">
          <div class="align-row">
            <span class="align-label">Action</span>
            <div class="align-bar-bg">
              <div class="align-bar-fill" style="width: ${item.features.action * 100}%"></div>
            </div>
            <span class="align-val">${Math.round(item.features.action * 100)}%</span>
          </div>
          <div class="align-row">
            <span class="align-label">Pacing</span>
            <div class="align-bar-bg">
              <div class="align-bar-fill" style="width: ${item.features.pacing * 100}%"></div>
            </div>
            <span class="align-val">${Math.round(item.features.pacing * 100)}%</span>
          </div>
          <div class="align-row">
            <span class="align-label">Lightness</span>
            <div class="align-bar-bg">
              <div class="align-bar-fill" style="width: ${item.features.vibe * 100}%"></div>
            </div>
            <span class="align-val">${Math.round(item.features.vibe * 100)}%</span>
          </div>
        </div>
        
        <div class="feedback-actions">
          <span class="feedback-question">Tune profile?</span>
          <div class="feedback-buttons">
            <button class="feedback-btn like-btn ${likedClass}" title="Like this item to nudge your profile towards its features" data-id="${item.id}" data-action="like">
              <svg viewBox="0 0 24 24">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
              </svg>
            </button>
            <button class="feedback-btn dislike-btn ${dislikedClass}" title="Dislike this item to push your profile away from its features" data-id="${item.id}" data-action="dislike">
              <svg viewBox="0 0 24 24">
                <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm12-4h3a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-3"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Attach feedback buttons listener
    card.querySelectorAll(".feedback-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = btn.getAttribute("data-id");
        const act = btn.getAttribute("data-action");
        handleFeedback(id, act);
      });
    });
    
    el.recommendationsContainer.appendChild(card);
  });
}

// --- PROFILE REINFORCEMENT LEARNING ---

/**
 * Handles liking/disliking of items by nudging the profile weights
 */
function handleFeedback(itemId, feedbackType) {
  const db = getActiveDatabase();
  const item = db.find(x => x.id === itemId);
  if (!item) return;
  
  const currentVal = state.feedback[itemId];
  
  if (currentVal === feedbackType) {
    // If user clicks the active feedback button again, undo the feedback (reset nudge)
    // Nudge user features back in opposite direction
    const undoFactor = feedbackType === "like" ? -0.15 : 0.15;
    nudgeUserProfile(item.features, undoFactor);
    delete state.feedback[itemId];
  } else {
    // Nudge profile based on feedback type
    // If they change their mind (like -> dislike), we undo previous nudge first
    if (currentVal) {
      const undoFactor = currentVal === "like" ? -0.15 : 0.15;
      nudgeUserProfile(item.features, undoFactor);
    }
    
    const factor = feedbackType === "like" ? 0.15 : -0.15;
    nudgeUserProfile(item.features, factor);
    state.feedback[itemId] = feedbackType;
  }
  
  renderProfileVectorDisplay();
  renderRecommendations();
}

/**
 * Moves user profile features vector closer to or away from item target features
 */
function nudgeUserProfile(targetFeatures, factor) {
  const f = state.userProfile.features;
  for (const key in f) {
    if (factor > 0) {
      // Like nudge: move user weight towards target
      f[key] += (targetFeatures[key] - f[key]) * factor;
    } else {
      // Dislike nudge: push user weight away from target
      f[key] += (f[key] - targetFeatures[key]) * Math.abs(factor);
    }
    // Clamp to [0.0, 1.0] boundary
    f[key] = Math.max(0.0, Math.min(1.0, f[key]));
  }
}

// --- EVENT ROUTING & BINDING ---

/**
 * Initialize event handlers for user interaction controls
 */
function initializeEventListeners() {
  // Domain selection clicks
  el.domainButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      el.domainButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      state.activeDomain = btn.getAttribute("data-domain");
      state.userProfile.genres.clear(); // Reset genre filters on domain switch
      
      renderGenreFilters();
      renderRecommendations();
    });
  });
  
  // Slider dragging
  const bindSlider = (slider, key, displayEl) => {
    slider.addEventListener("input", (e) => {
      const val = parseFloat(e.target.value);
      state.userProfile.features[key] = val;
      displayEl.textContent = `${Math.round(val * 100)}%`;
      
      renderProfileVectorDisplay();
      renderRecommendations();
    });
  };
  
  bindSlider(el.sliderAction, "action", el.valAction);
  bindSlider(el.sliderPacing, "pacing", el.valPacing);
  bindSlider(el.sliderVibe, "vibe", el.valVibe);
  bindSlider(el.sliderComplexity, "complexity", el.valComplexity);
  bindSlider(el.sliderEra, "era", el.valEra);
  
  // Reset profile
  el.resetBtn.addEventListener("click", () => {
    state.userProfile.features = { action: 0.5, pacing: 0.5, vibe: 0.5, complexity: 0.5, era: 0.5 };
    state.userProfile.genres.clear();
    state.userProfile.tags = [];
    state.feedback = {};
    
    // Clear checkboxed list in UI
    const checks = el.genreContainer.querySelectorAll("input");
    checks.forEach(c => c.checked = false);
    
    renderProfileVectorDisplay();
    renderKeywordTags();
    renderRecommendations();
  });
  
  // Keyword entry
  el.tagInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && el.tagInput.value.trim() !== "") {
      const val = el.tagInput.value.trim();
      // Avoid duplicate tags
      if (!state.userProfile.tags.includes(val)) {
        state.userProfile.tags.push(val);
        renderKeywordTags();
        renderRecommendations();
      }
      el.tagInput.value = "";
    }
  });
  
  // Title/Keyword searching
  el.searchBar.addEventListener("input", () => {
    renderRecommendations();
  });
  
  // Algorithm mix blending
  el.mixRatio.addEventListener("input", () => {
    renderRecommendations();
  });
  
  // Injecting Custom items form submit
  el.addItemForm.addEventListener("submit", (e) => {
    e.preventDefault();
    try {
      const titleInput = document.getElementById("custom-title");
      const genresInput = document.getElementById("custom-genres");
      const descInput = document.getElementById("custom-desc");
      const tagsInput = document.getElementById("custom-tags");
      
      const title = titleInput.value.trim();
      const genresRaw = genresInput.value;
      const desc = descInput.value.trim();
      const tagsRaw = tagsInput.value;
      
      const genres = genresRaw.split(",").map(g => g.trim()).filter(g => g !== "");
      const tags = tagsRaw.split(",").map(t => t.trim()).filter(t => t !== "");
      
      const actionVal = parseFloat(document.getElementById("ci-action").value);
      const pacingVal = parseFloat(document.getElementById("ci-pacing").value);
      const vibeVal = parseFloat(document.getElementById("ci-vibe").value);
      const complexityVal = parseFloat(document.getElementById("ci-complexity").value);
      const eraVal = parseFloat(document.getElementById("ci-era").value);

      const customItem = {
        id: `custom-${Date.now()}`,
        title,
        genres,
        desc,
        tags,
        features: {
          action: actionVal,
          pacing: pacingVal,
          vibe: vibeVal,
          complexity: complexityVal,
          era: eraVal
        }
      };
      
      state.customItems[state.activeDomain].push(customItem);
      
      // Clear form inputs
      el.addItemForm.reset();
      
      // Auto-focus search on the new item and sync sliders to highlight it
      el.searchBar.value = title;
      state.userProfile.features = {
        action: actionVal,
        pacing: pacingVal,
        vibe: vibeVal,
        complexity: complexityVal,
        era: eraVal
      };
      
      // Refresh sliders and recommendations list
      renderProfileVectorDisplay();
      renderGenreFilters();
      renderRecommendations();
      
      // Scroll smoothly to recommendations grid to see the item
      el.recommendationsContainer.scrollIntoView({ behavior: 'smooth' });
      
      // Flash status bar to show addition successful
      const statusText = document.getElementById("engine-status");
      statusText.textContent = `Injected & Highlighted: ${title}`;
      statusText.style.color = "var(--accent-light)";
      setTimeout(() => {
        statusText.textContent = "Engine Online";
        statusText.style.color = "";
      }, 4000);
      
    } catch(err) {
      console.error("Injection error:", err);
      alert("Error injecting item: " + err.message);
    }
  });

  // Profile Modal Toggling
  el.profileToggleBtn.addEventListener("click", () => {
    el.profileModal.classList.add("active");
  });
  
  el.closeModalBtn.addEventListener("click", () => {
    el.profileModal.classList.remove("active");
  });
  
  el.profileModal.addEventListener("click", (e) => {
    if (e.target === el.profileModal) {
      el.profileModal.classList.remove("active");
    }
  });
}

// --- BOOTSTRAP INITIALIZATION ---
function init() {
  initializeEventListeners();
  renderProfileVectorDisplay();
  renderGenreFilters();
  renderKeywordTags();
  renderRecommendations();
}

window.addEventListener("DOMContentLoaded", init);
