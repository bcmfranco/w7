window.gameTeams = [
        {
            id: "argentina",
            name: "Argentina",
            jersey: {
                "home-kit": ["#a1bdd7", "#363636"],
                "away-kit": ["#1e214a", "#e6e6e6"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "burgos", name: "Burgos", position: "Q", energy: 8 },
                { key: "ayala", name: "Ayala", position: "D", energy: 7 },
                { key: "samuel", name: "Samuel", position: "D", energy: 9 },
                { key: "vivas", name: "Vivas", position: "D", energy: 7 },
                { key: "zanetti", name: "Zanetti", position: "M", energy: 7 },
                { key: "simeone", name: "Simeone", position: "M", energy: 8 },
                { key: "veron", name: "Veron", position: "M", energy: 9 },
                { key: "kilygonzalez", name: "Gonzalez K", position: "M", energy: 8 },
                { key: "ortega", name: "Ortega", position: "A", energy: 9 },
                { key: "claudiolopez", name: "Lopez C", position: "A", energy: 8 },
                { key: "crespo", name: "Crespo", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "cavallero", name: "Cavallero", position: "Q", energy: 7 },
                { key: "sorin", name: "Sorin", position: "D", energy: 8 },
                { key: "placente", name: "Placente", position: "D", energy: 7 },
                { key: "almeyda", name: "Almeyda", position: "M", energy: 7 },
                { key: "batistuta", name: "Batistuta", position: "A", energy: 9 }
            ]
        },
        {
            id: "brasil",
            name: "Brasil",
            jersey: {
                "home-kit": ["#d1d728", "#1c441e"],
                "away-kit": ["#1c2e5f", "#f8f8f8"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "marcos", name: "Marcos", position: "Q", energy: 7 },
                { key: "cafu", name: "Cafu", position: "D", energy: 8 },
                { key: "lucio", name: "Lucio", position: "D", energy: 7 },
                { key: "roquejr", name: "Roque Jr", position: "D", energy: 7 },
                { key: "rcarlos", name: "R Carlos", position: "D", energy: 9 },
                { key: "gilbertos", name: "Gilberto S", position: "M", energy: 7 },
                { key: "kleberson", name: "Kleberson", position: "M", energy: 7 },
                { key: "edilson", name: "Edilson", position: "M", energy: 7 },
                { key: "ronaldinho", name: "Ronaldinho", position: "A", energy: 9 },
                { key: "rivaldo", name: "Rivaldo", position: "A", energy: 9 },
                { key: "ronaldo", name: "Ronaldo", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "dida", name: "Dida", position: "Q", energy: 8 },
                { key: "junior", name: "Junior", position: "D", energy: 7 },
                { key: "vampeta", name: "Vampeta", position: "M", energy: 7 },
                { key: "juninho", name: "Juninho P", position: "M", energy: 8 },
                { key: "luizao", name: "Luizao", position: "A", energy: 7 }
            ]
        },
        {
        id: "inglaterra",
        name: "Inglaterra",
        jersey: {
            "home-kit": ["#f5f5f5", "#202d50"],
            "away-kit": ["#c92736", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "seaman", name: "Seaman", position: "Q", energy: 8 },
            { key: "gneville", name: "G Neville", position: "D", energy: 7 },
            { key: "ferdinand", name: "Ferdinand", position: "D", energy: 9 },
            { key: "campbell", name: "Campbell", position: "D", energy: 8 },
            { key: "ashleycole", name: "Cole As", position: "D", energy: 7 },
            { key: "beckham", name: "Beckham", position: "M", energy: 9 },
            { key: "gerrard", name: "Gerrard", position: "M", energy: 9 },
            { key: "scholes", name: "Scholes", position: "M", energy: 8 },
            { key: "sinclair", name: "Sinclair", position: "M", energy: 7 },
            { key: "owen", name: "Owen", position: "A", energy: 9 },
            { key: "heskey", name: "Heskey", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "martyn", name: "Martyn", position: "Q", energy: 6 },
            { key: "southgate", name: "Southgate", position: "D", energy: 6 },
            { key: "butt", name: "Butt", position: "M", energy: 7 },
            { key: "joecole", name: "Cole J", position: "M", energy: 7 },
            { key: "sheringham", name: "Sheringham", position: "A", energy: 7 }
        ]
    },
    {
        id: "francia",
        name: "Francia",
        jersey: {
            "home-kit": ["#233c91", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#5c1f1f"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "barthez", name: "Barthez", position: "Q", energy: 8 },
            { key: "thuram", name: "Thuram", position: "D", energy: 9 },
            { key: "desailly", name: "Desailly", position: "D", energy: 8 },
            { key: "leboeuf", name: "Leboeuf", position: "D", energy: 6 },
            { key: "lizarazu", name: "Lizarazu", position: "D", energy: 7 },
            { key: "vieira", name: "Vieira", position: "M", energy: 8 },
            { key: "petit", name: "Petit", position: "M", energy: 7 },
            { key: "pires", name: "Pires", position: "M", energy: 8 },
            { key: "zidane", name: "Zidane", position: "M", energy: 9 },
            { key: "henry", name: "Henry", position: "A", energy: 9 },
            { key: "trezeguet", name: "Trezeguet", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "coupet", name: "Coupet", position: "Q", energy: 7 },
            { key: "candela", name: "Candela", position: "D", energy: 7 },
            { key: "makelele", name: "Makelele", position: "M", energy: 7 },
            { key: "wiltord", name: "Wiltord", position: "A", energy: 8 },
            { key: "dugarry", name: "Dugarry", position: "A", energy: 6 }
        ]
    },
        {
        id: "italia",
        name: "Italia",
        jersey: {
            "home-kit": ["#294782", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#294782"]
        },
        strategy: "3-4-1-2",
        lineup: [
            { key: "buffon", name: "Buffon", position: "Q", energy: 9 },
            { key: "cannavaro", name: "Cannavaro", position: "D", energy: 9 },
            { key: "nesta", name: "Nesta", position: "D", energy: 9 },
            { key: "maldini", name: "Maldini", position: "D", energy: 9 },
            { key: "zambrotta", name: "Zambrotta", position: "M", energy: 7 },
            { key: "gattuso", name: "Gattuso", position: "M", energy: 7 },
            { key: "dibiagio", name: "Di Biagio", position: "M", energy: 7 },
            { key: "delvecchio", name: "Delvecchio", position: "M", energy: 7 },
            { key: "totti", name: "Totti", position: "M", energy: 9 },
            { key: "vieri", name: "Vieri", position: "A", energy: 9 },
            { key: "delpiero", name: "Del Piero", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "toldo", name: "Toldo", position: "Q", energy: 9 },
            { key: "materazzi", name: "Materazzi", position: "D", energy: 7 },
            { key: "panucci", name: "Panucci", position: "D", energy: 6 },
            { key: "tommasi", name: "Tommasi", position: "M", energy: 7 },
            { key: "inzaghi", name: "Inzaghi", position: "A", energy: 8 }
        ]
    },
    {
        id: "alemania",
        name: "Alemania",
        jersey: {
            "home-kit": ["#f5f5f5", "#202020"],
            "away-kit": ["#22421e", "#f5f5f5"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "kahn", name: "Kahn", position: "Q", energy: 9 },
            { key: "linke", name: "Linke", position: "D", energy: 7 },
            { key: "metzelder", name: "Metzelder", position: "D", energy: 7 },
            { key: "ramelow", name: "Ramelow", position: "D", energy: 9 },
            { key: "frings", name: "Frings", position: "M", energy: 8 },
            { key: "hamann", name: "Hamann", position: "M", energy: 7 },
            { key: "ballack", name: "Ballack", position: "M", energy: 9 },
            { key: "schneider", name: "Schneider", position: "M", energy: 7 },
            { key: "bode", name: "Bode", position: "M", energy: 6 },
            { key: "klose", name: "Klose", position: "A", energy: 8 },
            { key: "neuville", name: "Neuville", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "lehmann", name: "Lehmann", position: "Q", energy: 8 },
            { key: "jeremies", name: "Jeremies", position: "D", energy: 7 },
            { key: "kehl", name: "Kehl", position: "M", energy: 6 },
            { key: "ziege", name: "Ziege", position: "M", energy: 7 },
            { key: "jancker", name: "Jancker", position: "A", energy: 8 }
        ]
    },
    {
        id: "ecuador",
        name: "Ecuador",
        jersey: {
            "home-kit": ["#ae9724", "#24314f"],
            "away-kit": ["#24314f", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "cevallos", name: "Cevallos", position: "Q", energy: 7 },
            { key: "delacruz", name: "De la Cruz", position: "D", energy: 8 },
            { key: "hurtado", name: "Hurtado", position: "D", energy: 8 },
            { key: "espinoza", name: "Espinoza", position: "D", energy: 6 },
            { key: "reasco", name: "Reasco", position: "D", energy: 6 },
            { key: "mendez", name: "Mendez", position: "M", energy: 5 },
            { key: "tenorioe", name: "Tenorio E", position: "M", energy: 7 },
            { key: "chala", name: "Chala", position: "M", energy: 6 },
            { key: "aguinaga", name: "Aguinaga", position: "M", energy: 9 },
            { key: "delgado", name: "Delgado", position: "A", energy: 8 },
            { key: "kaviedes", name: "Kaviedes", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "ibarra", name: "Ibarra", position: "Q", energy: 6 },
            { key: "gomez", name: "Gomez", position: "D", energy: 5 },
            { key: "ayovi", name: "Ayovi", position: "D", energy: 7 },
            { key: "obregon", name: "Obregon", position: "M", energy: 7 },
            { key: "tenorioc", name: "Tenorio C", position: "A", energy: 6 }
        ]
    },
    {
        id: "nigeria",
        name: "Nigeria",
        jersey: {
            "home-kit": ["#1d462f", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#3a3a3a"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "shorunmu", name: "Shorunmu", position: "Q", energy: 7 },
            { key: "yobo", name: "Yobo", position: "D", energy: 7 },
            { key: "west", name: "West", position: "D", energy: 8 },
            { key: "udeze", name: "Udeze", position: "D", energy: 6 },
            { key: "babayaro", name: "Babayaro", position: "D", energy: 7 },
            { key: "oliseh", name: "Oliseh", position: "M", energy: 8 },
            { key: "okocha", name: "Okocha", position: "M", energy: 9 },
            { key: "finidi", name: "Finidi", position: "M", energy: 7},
            { key: "lawal", name: "Lawal", position: "M", energy: 6 },
            { key: "kanu", name: "Kanu", position: "A", energy: 8 },
            { key: "aghahowa", name: "Aghahowa", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "okafor", name: "Okafor", position: "Q", energy: 7 },
            { key: "rabiuafolabi", name: "Afolabi", position: "D", energy: 5 },
            { key: "echiejile", name: "Echiejile", position: "D", energy: 6 },
            { key: "mikel", name: "Mikel", position: "M", energy: 7 },
            { key: "yakubu", name: "Yakubu", position: "A", energy: 6 }
        ]
    },
        {
        id: "espana",
        name: "Espana",
        jersey: {
            "home-kit": ["#993232", "#a8a22c"],
            "away-kit": ["#f5f5f5", "#993232"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "casillas", name: "Casillas", position: "Q", energy: 8 },
            { key: "salgado", name: "Salgado", position: "D", energy: 7 },
            { key: "puyol", name: "Puyol", position: "D", energy: 8 },
            { key: "hierro", name: "Hierro", position: "D", energy: 8 },
            { key: "juanfran", name: "Juanfran", position: "D", energy: 6 },
            { key: "joaquin", name: "Joaquin", position: "M", energy: 6 },
            { key: "baraja", name: "Baraja", position: "M", energy: 7 },
            { key: "valeron", name: "Valeron", position: "M", energy: 7 },
            { key: "depedro", name: "De Pedro", position: "M", energy: 6 },
            { key: "raul", name: "Raul", position: "A", energy: 9 },
            { key: "morientes", name: "Morientes", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "canizares", name: "Canizares", position: "Q", energy: 8 },
            { key: "helguera", name: "Helguera", position: "D", energy: 8 },
            { key: "albelda", name: "Albelda", position: "M", energy: 6 },
            { key: "luque", name: "Luque", position: "A", energy: 7 },
            { key: "tristan", name: "Tristan", position: "A", energy: 8 }
        ]
    },
    {
        id: "portugal",
        name: "Portugal",
        jersey: {
            "home-kit": ["#4a1d1d", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#111145"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "vitorbaia", name: "Baia", position: "Q", energy: 7 },
            { key: "beto", name: "Beto", position: "D", energy: 6 },
            { key: "fernandocouto", name: "Couto F", position: "D", energy: 8 },
            { key: "jorgecosta", name: "Costa J", position: "D", energy: 7 },
            { key: "ruijorge", name: "Rui Jorge", position: "D", energy: 6 },
            { key: "sergioconceicao", name: "Conceicao S", position: "M", energy: 8 },
            { key: "costinha", name: "Costinha", position: "M", energy: 7 },
            { key: "ruicosta", name: "Rui Costa", position: "M", energy: 9 },
            { key: "figo", name: "Figo", position: "M", energy: 9 },
            { key: "joaopinto", name: "Joao Pinto", position: "A", energy: 7 },
            { key: "pauleta", name: "Pauleta", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "ricardo", name: "Ricardo", position: "Q", energy: 7 },
            { key: "abelxavier", name: "Xavier", position: "D", energy: 7 },
            { key: "maniche", name: "Maniche", position: "M", energy: 7 },
            { key: "simao", name: "Simao", position: "M", energy: 7 },
            { key: "nunogomes", name: "Nuno Gomes", position: "A", energy: 8 }
        ]
    },
    {
        id: "mexico",
        name: "Mexico",
        jersey: {
            "home-kit": ["#154831", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#74081a"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "operez", name: "Perez", position: "Q", energy: 7 },
            { key: "rafaelmarquez", name: "Marquez", position: "D", energy: 9 },
            { key: "claudiosuarez", name: "Suarez C", position: "D", energy: 6 },
            { key: "manuelvidrio", name: "Vidrio", position: "D", energy: 6 },
            { key: "pavel", name: "Pardo", position: "M", energy: 7 },
            { key: "torrado", name: "Torrado", position: "M", energy: 8 },
            { key: "ramonmorales", name: "Morales R", position: "M", energy: 6 },
            { key: "arellano", name: "Arellano", position: "M", energy: 8 },
            { key: "blanco", name: "Blanco", position: "M", energy: 9 },
            { key: "borgetti", name: "Borgetti", position: "A", energy: 7 },
            { key: "luismatador", name: "Hernandez L", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "sanchezo", name: "Sanchez O", position: "Q", energy: 6 },
            { key: "salcido", name: "Salcido", position: "D", energy: 7 },
            { key: "gerardo", name: "Torrado", position: "M", energy: 7 },
            { key: "zague", name: "Zague", position: "A", energy: 5 },
            { key: "palencia", name: "Palencia", position: "A", energy: 9 }
        ]
    },
    {
        id: "japon",
        name: "Japon",
        jersey: {
            "home-kit": ["#192541", "#f5f5f5"],
            "away-kit": ["#c9c9c9", "#192541"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "narazaki", name: "Narazaki", position: "Q", energy: 7 },
            { key: "matsuda", name: "Matsuda", position: "D", energy: 8 },
            { key: "miyamoto", name: "Miyamoto", position: "D", energy: 6 },
            { key: "nakazawa", name: "Nakazawa", position: "D", energy: 5 },
            { key: "ichikawa", name: "Ichikawa", position: "M", energy: 6 },
            { key: "inaramoto", name: "Inamoto", position: "M", energy: 8 },
            { key: "ono", name: "Ono", position: "M", energy: 7 },
            { key: "nakata", name: "Nakata", position: "M", energy: 9 },
            { key: "alex", name: "Alex", position: "M", energy: 7 },
            { key: "yanagisawa", name: "Yanagisawa", position: "A", energy: 7 },
            { key: "suzuki", name: "Suzuki", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "kawaguchi", name: "Kawaguchi", position: "Q", energy: 7 },
            { key: "morishima", name: "Morishima", position: "M", energy: 6 },
            { key: "fukunishi", name: "Fukunishi", position: "M", energy: 5 },
            { key: "nakayama", name: "Nakayama", position: "A", energy: 6 },
            { key: "takahara", name: "Takahara", position: "A", energy: 6 }
        ]
    },
    {
        id: "coreadelsur",
        name: "Corea del S",
        jersey: {
            "home-kit": ["#ba1c33", "#f5f5f5"],
            "away-kit": ["#435186", "#f5f5f5"]
        },
        strategy: "3-4-3",
        lineup: [
            { key: "leewoonjae", name: "Lee Woon jae", position: "Q", energy: 6 },
            { key: "hongmyungbo", name: "Hong Myung bo", position: "D", energy: 7 },
            { key: "kimtaeyoung", name: "Kim Tae young", position: "D", energy: 6 },
            { key: "choibyung", name: "Choi Jin cheul", position: "D", energy: 5 },
            { key: "songchongug", name: "Song Chong gug", position: "M", energy: 5 },
            { key: "yoosangchul", name: "Yoo Sang chul", position: "M", energy: 6 },
            { key: "parkjisung", name: "Park Ji sung", position: "M", energy: 9 },
            { key: "leeul", name: "Lee Eul yong", position: "M", energy: 5 },
            { key: "seolki", name: "Seol Ki hyeon", position: "A", energy: 6 },
            { key: "ahn", name: "Ahn Jung hwan", position: "A", energy: 8 },
            { key: "hwangsun", name: "Hwang Sun hong", position: "A", energy: 6 }
        ],
        substitutes: [
            { key: "kimbyung", name: "Kim Byung ji", position: "Q", energy: 5 },
            { key: "choiyong", name: "Choi Yong soo", position: "A", energy: 6 },
            { key: "leecheon", name: "Lee Chun soo", position: "A", energy: 6 },
            { key: "kimnam", name: "Kim Nam il", position: "M", energy: 4 },
            { key: "cha", name: "Cha Du ri", position: "A", energy: 5 }
        ]
    },
    {
        id: "estadosunidos",
        name: "Estados Unidos",
        jersey: {
            "home-kit": ["#f5f5f5", "#611313"],
            "away-kit": ["#152239", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "friedel", name: "Friedel", position: "Q", energy: 7 },
            { key: "sanneh", name: "Sanneh", position: "D", energy: 6 },
            { key: "pope", name: "Pope", position: "D", energy: 6 },
            { key: "agoos", name: "Agoos", position: "D", energy: 8 },
            { key: "heydude", name: "Hejduk", position: "D", energy: 6 },
            { key: "reyna", name: "Reyna", position: "M", energy: 8 },
            { key: "obrien", name: "OBrien", position: "M", energy: 8 },
            { key: "stewart", name: "Stewart", position: "M", energy: 6 },
            { key: "donovan", name: "Donovan", position: "M", energy: 8 },
            { key: "mcbride", name: "McBride", position: "A", energy: 8 },
            { key: "mathis", name: "Mathis", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "howard", name: "Howard", position: "Q", energy: 7 },
            { key: "berhalter", name: "Berhalter", position: "D", energy: 6 },
            { key: "mastroeni", name: "Mastroeni", position: "M", energy: 6 },
            { key: "beasley", name: "Beasley", position: "M", energy: 7 },
            { key: "wolff", name: "Wolff", position: "A", energy: 5 }
        ]
    },
    {
        id: "turquia",
        name: "Turquia",
        jersey: {
            "home-kit": ["#6e202c", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#6e202c"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "rustu", name: "Rustu", position: "Q", energy: 9 },
            { key: "fatihakyel", name: "Fatih", position: "D", energy: 7 },
            { key: "alpay", name: "Alpay", position: "D", energy: 9 },
            { key: "bulent", name: "Bulent", position: "D", energy: 6 },
            { key: "hakanunsal", name: "H Unsal", position: "D", energy: 5 },
            { key: "emre", name: "Emre", position: "M", energy: 8 },
            { key: "tugay", name: "Tugay", position: "M", energy: 6 },
            { key: "hasansas", name: "H Sas", position: "M", energy: 9 },
            { key: "ergun", name: "Ergun", position: "M", energy: 6 },
            { key: "sukur", name: "H Sukur", position: "A", energy: 8 },
            { key: "ilhan", name: "Mansız", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "okur", name: "Omer", position: "Q", energy: 6 },
            { key: "umit", name: "Umit O", position: "D", energy: 6 },
            { key: "okan", name: "Okan", position: "M", energy: 6 },
            { key: "basturk", name: "Yıldıray", position: "M", energy: 5 },
            { key: "davala", name: "Davala", position: "A", energy: 7 }
        ]
    },
    {
        id: "senegal",
        name: "Senegal",
        jersey: {
            "home-kit": ["#23392d", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#841616"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "tonysylva", name: "Sylva T", position: "Q", energy: 8 },
            { key: "coly", name: "Coly", position: "D", energy: 7 },
            { key: "diatta", name: "Diatta", position: "D", energy: 8 },
            { key: "papediallo", name: "Diop P M", position: "D", energy: 7 },
            { key: "omardaf", name: "Daf", position: "D", energy: 8 },
            { key: "alioucisse", name: "Cisse A", position: "M", energy: 8 },
            { key: "papabouba", name: "Diop P B", position: "M", energy: 9 },
            { key: "fadiga", name: "Fadiga", position: "M", energy: 9 },
            { key: "salifdiao", name: "Diao S", position: "M", energy: 8 },
            { key: "diouf", name: "Diouf", position: "A", energy: 9 },
            { key: "henricamara", name: "Camara H", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "diouf2", name: "Diallo O", position: "Q", energy: 7 },
            { key: "lameck", name: "Diatta L", position: "D", energy: 7 },
            { key: "bocande", name: "Bocande", position: "M", energy: 7 },
            { key: "ndoye", name: "Ndiaye", position: "M", energy: 7 },
            { key: "souleycamara", name: "Camara S", position: "A", energy: 7 }
        ]
    },
        {
        id: "holanda",
        name: "Holanda",
        jersey: {
            "home-kit": ["#974400", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#19263f"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "vandersar", name: "Van der Sar", position: "Q", energy: 9 },
            { key: "reiziger", name: "Reiziger", position: "D", energy: 7 },
            { key: "stam", name: "Stam", position: "D", energy: 8 },
            { key: "fdeboer", name: "De Boer F", position: "D", energy: 8 },
            { key: "vanbronckhorst", name: "Van Bronckhorst", position: "D", energy: 7 },
            { key: "davids", name: "Davids", position: "M", energy: 8 },
            { key: "cocu", name: "Cocu", position: "M", energy: 7 },
            { key: "seedorf", name: "Seedorf", position: "M", energy: 7 },
            { key: "overmars", name: "Overmars", position: "A", energy: 8 },
            { key: "kluivert", name: "Kluivert", position: "A", energy: 9 },
            { key: "bergkamp", name: "Bergkamp", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "waterreus", name: "Waterreus", position: "Q", energy: 6 },
            { key: "hofland", name: "Hofland", position: "D", energy: 6 },
            { key: "bosvelt", name: "Bosvelt", position: "M", energy: 6 },
            { key: "vanbommel", name: "Van Bommel", position: "M", energy: 7 },
            { key: "makaay", name: "Makaay", position: "A", energy: 8 }
        ]
    },
    {
        id: "uruguay",
        name: "Uruguay",
        jersey: {
            "home-kit": ["#818d94", "#333333"],
            "away-kit": ["#b31c1c", "#efefef"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "carini", name: "Carini", position: "Q", energy: 7 },
            { key: "mendez", name: "Mendez", position: "D", energy: 6 },
            { key: "montero", name: "Montero", position: "D", energy: 9 },
            { key: "lembo", name: "Lembo", position: "D", energy: 7 },
            { key: "rodriguez", name: "Rodriguez D", position: "D", energy: 7 },
            { key: "guigou", name: "Guigou", position: "M", energy: 6 },
            { key: "garcia", name: "Garcia", position: "M", energy: 7 },
            { key: "recoba", name: "Recoba", position: "M", energy: 9 },
            { key: "regueiro", name: "Regueiro", position: "M", energy: 6 },
            { key: "forlan", name: "Forlan", position: "A", energy: 9 },
            { key: "silva", name: "Silva D", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "munua", name: "Munua", position: "Q", energy: 7 },
            { key: "sorondo", name: "Sorondo", position: "D", energy: 6 },
            { key: "varela", name: "Varela", position: "M", energy: 5 },
            { key: "sosa", name: "Sosa", position: "M", energy: 5 },
            { key: "morales", name: "Morales", position: "A", energy: 7 }
        ]
    },
    {
        id: "paraguay",
        name: "Paraguay",
        jersey: {
            "home-kit": ["#701d29", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#1d2b46"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "chilavert", name: "Chilavert", position: "Q", energy: 9 },
            { key: "arce", name: "Arce", position: "D", energy: 8 },
            { key: "gamarra", name: "Gamarra", position: "D", energy: 7 },
            { key: "ayalacelso", name: "Ayala C", position: "D", energy: 7 },
            { key: "caceres", name: "Caceres", position: "D", energy: 6 },
            { key: "acuna", name: "Acuna", position: "M", energy: 9 },
            { key: "paredes", name: "Paredes", position: "M", energy: 6 },
            { key: "bonet", name: "Bonet", position: "M", energy: 6 },
            { key: "jorgecampos", name: "Campos", position: "M", energy: 5 },
            { key: "santacruz", name: "Santa Cruz", position: "A", energy: 9 },
            { key: "cardozo", name: "Cardozo", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "tavarelli", name: "Tavarelli", position: "Q", energy: 7 },
            { key: "caniza", name: "Caniza", position: "D", energy: 7 },
            { key: "struway", name: "Struway", position: "M", energy: 6 },
            { key: "gavilan", name: "Gavilan", position: "M", energy: 5 },
            { key: "cuevas", name: "Cuevas", position: "A", energy: 7 }
        ]
    },
    {
        id: "croacia",
        name: "Croacia",
        jersey: {
            "home-kit": ["#f5f5f5", "#780d0d"],
            "away-kit": ["#1d283d", "#f5f5f5"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "pletikosa", name: "Pletikosa", position: "Q", energy: 7 },
            { key: "simic", name: "Simic", position: "D", energy: 7 },
            { key: "kovacr", name: "Kovac R", position: "D", energy: 7 },
            { key: "tudor", name: "Tudor", position: "D", energy: 8 },
            { key: "srna", name: "Srna", position: "M", energy: 6 },
            { key: "kovacn", name: "Kovac N", position: "M", energy: 8 },
            { key: "prosinecki", name: "Prosinecki", position: "M", energy: 7 },
            { key: "rapaic", name: "Rapaic", position: "M", energy: 8 },
            { key: "jarni", name: "Jarni", position: "M", energy: 7 },
            { key: "boksic", name: "Boksic", position: "A", energy: 8 },
            { key: "suker", name: "Suker", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "butina", name: "Butina", position: "Q", energy: 7 },
            { key: "tomas", name: "Tomas", position: "D", energy: 7 },
            { key: "maric", name: "Maric", position: "M", energy: 6 },
            { key: "vranjes", name: "Vranjes", position: "M", energy: 7 },
            { key: "olic", name: "Olic", position: "A", energy: 8 }
        ]
    },
    {
        id: "dinamarca",
        name: "Dinamarca",
        jersey: {
            "home-kit": ["#8e1b2c", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#8e1b2c"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "sorensen", name: "Sorensen", position: "Q", energy: 8 },
            { key: "helveg", name: "Helveg", position: "D", energy: 7 },
            { key: "henriksen", name: "Henriksen", position: "D", energy: 7 },
            { key: "laursen", name: "Laursen", position: "D", energy: 8 },
            { key: "niclasjensen", name: "Jensen N", position: "D", energy: 6 },
            { key: "gravesen", name: "Gravesen", position: "M", energy: 8 },
            { key: "tomasson", name: "Tomasson", position: "M", energy: 9 },
            { key: "rommedahl", name: "Rommedahl", position: "M", energy: 8 },
            { key: "jorgensen", name: "Jorgensen", position: "A", energy: 7 },
            { key: "sand", name: "Sand E", position: "A", energy: 8 },
            { key: "brianlaudrup", name: "Laudrup B", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "kjaer", name: "Kjær", position: "Q", energy: 6 },
            { key: "christiansen", name: "Christiansen", position: "D", energy: 6 },
            { key: "danieljensen", name: "Jensen D", position: "M", energy: 6 },
            { key: "tofting", name: "Tofting", position: "M", energy: 6 },
            { key: "madsen", name: "Madsen", position: "A", energy: 5 }
        ]
    },
    {
        id: "suecia",
        name: "Suecia",
        jersey: {
            "home-kit": ["#f4d21f", "#18366c"],
            "away-kit": ["#18366c", "#f4d21f"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "hedman", name: "Hedman", position: "Q", energy: 7 },
            { key: "mellberg", name: "Mellberg", position: "D", energy: 8 },
            { key: "jakobsson", name: "Jakobsson", position: "D", energy: 6 },
            { key: "mjaby", name: "Mjallby", position: "D", energy: 7 },
            { key: "lucic", name: "Lucic", position: "D", energy: 6 },
            { key: "ljungberg", name: "Ljungberg", position: "M", energy: 9 },
            { key: "andersson", name: "Andersson", position: "M", energy: 7 },
            { key: "svensson", name: "Svensson", position: "M", energy: 8 },
            { key: "alexandersson", name: "Alexandersson", position: "M", energy: 7 },
            { key: "larsson", name: "Larsson", position: "A", energy: 9 },
            { key: "allback", name: "Allback", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "isaksson", name: "Isaksson", position: "Q", energy: 7},
            { key: "ostlund", name: "Ostlund", position: "D", energy: 5 },
            { key: "kallstrom", name: "Kallstrom", position: "M", energy: 7 },
            { key: "jonson", name: "Jonson", position: "M", energy: 6 },
            { key: "prica", name: "Prica", position: "A", energy: 5 }
        ]
    },
    {
        id: "camerun",
        name: "Camerun",
        jersey: {
            "home-kit": ["#133422", "#f5f5f5"],
            "away-kit": ["#b6831c", "#460f0f"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "songoo", name: "Songo'o", position: "Q", energy: 7 },
            { key: "kalla", name: "Kalla", position: "D", energy: 7 },
            { key: "song", name: "Rigobert Song", position: "D", energy: 9 },
            { key: "njitap", name: "Geremi", position: "D", energy: 6 },
            { key: "wome", name: "Wome", position: "M", energy: 9 },
            { key: "foe", name: "Foe", position: "M", energy: 7 },
            { key: "olembe", name: "Olembe", position: "M", energy: 8 },
            { key: "laurent", name: "Laurent", position: "M", energy: 7 },
            { key: "etame", name: "Etame", position: "M", energy: 7 },
            { key: "etoo", name: "Eto'o", position: "A", energy: 8 },
            { key: "mboma", name: "Mboma", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "kameni", name: "Kameni", position: "Q", energy: 7 },
            { key: "bipken", name: "Bipken", position: "D", energy: 6 },
            { key: "makoun", name: "Makoun", position: "M", energy: 5 },
            { key: "suffo", name: "Suffo", position: "M", energy: 7 },
            { key: "job", name: "Job", position: "A", energy: 6 }
        ]
    },
    {
        id: "sudafrica",
        name: "Sudafrica",
        jersey: {
            "home-kit": ["#f5f5f5", "#133523"],
            "away-kit": ["#b8972c", "#2d2d2d"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "arendse", name: "Arendse", position: "Q", energy: 7 },
            { key: "fish", name: "Fish", position: "D", energy: 7 },
            { key: "tebohomokoena", name: "Mokoena T", position: "D", energy: 6 },
            { key: "isaacs", name: "Isaacs", position: "D", energy:6 },
            { key: "carnell", name: "Carnell", position: "D", energy: 6 },
            { key: "fortune", name: "Fortune", position: "M", energy: 8 },
            { key: "lekgetho", name: "Lekgetho", position: "M", energy: 6 },
            { key: "tshabalala", name: "Tshabalala", position: "M", energy: 5 },
            { key: "zuma", name: "Zuma", position: "M", energy: 5 },
            { key: "mccarthy", name: "McCarthy", position: "A", energy: 9 },
            { key: "nomvethe", name: "Nomvethe", position: "A", energy: 6 }
        ],
        substitutes: [
            { key: "josephs", name: "Josephs", position: "Q", energy: 6 },
            { key: "tovey", name: "Tovey", position: "D", energy: 5 },
            { key: "aaronmokoena", name: "Mokoena A", position: "M", energy: 7 },
            { key: "morule", name: "Morule", position: "M", energy: 5 },
            { key: "mabizela", name: "Mabizela", position: "A", energy: 5 }
        ]
    },
        {
        id: "costarica",
        name: "Costa Rica",
        jersey: {
            "home-kit": ["#d71935", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#1a203f"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "lonis", name: "Lonis", position: "Q", energy: 7 },
            { key: "marin", name: "Marin", position: "D", energy: 6 },
            { key: "wright", name: "Wright", position: "D", energy: 6 },
            { key: "drummond", name: "Drummond", position: "D", energy: 6 },
            { key: "solis", name: "Solis", position: "M", energy: 7 },
            { key: "centeno", name: "Centeno", position: "M", energy: 6 },
            { key: "fonseca", name: "Fonseca", position: "M", energy: 7 },
            { key: "wilmerlopez", name: "Lopez W", position: "M", energy: 6 },
            { key: "wallace", name: "Wallace", position: "M", energy: 6 },
            { key: "wanchope", name: "Wanchope", position: "A", energy: 9 },
            { key: "rolandgomez", name: "Gomez R", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "mesen", name: "Mesen", position: "Q", energy: 5 },
            { key: "castro", name: "Castro", position: "D", energy: 6 },
            { key: "saborio", name: "Saborio", position: "A", energy: 7 },
            { key: "parks", name: "Parks", position: "M", energy: 6 },
            { key: "loria", name: "Loria", position: "A", energy: 5 }
        ]
    },
    {
        id: "china",
        name: "China",
        jersey: {
            "home-kit": ["#902232", "#f5f5f5"],
            "away-kit": ["#513402", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "jiangjin", name: "Jiang Jin", position: "Q", energy: 6 },
            { key: "sunjixiang", name: "Sun Jixiang", position: "D", energy: 6 },
            { key: "fanzhiyi", name: "Fan Zhiyi", position: "D", energy: 8 },
            { key: "liuwei", name: "Liu Wei", position: "D", energy: 6 },
            { key: "wu", name: "Wu Chengying", position: "D", energy: 5 },
            { key: "liutie", name: "Li Tie", position: "M", energy: 5 },
            { key: "mamingyu", name: "Ma Mingyu", position: "M", energy: 7 },
            { key: "zhengzhi", name: "Zheng Zhi", position: "M", energy: 6 },
            { key: "sunwen", name: "Sun Wen", position: "M", energy: 5 },
            { key: "haohaidong", name: "Hao Haidong", position: "A", energy: 7 },
            { key: "yangchen", name: "Yang Chen", position: "A", energy: 5 }
        ],
        substitutes: [
            { key: "anqi", name: "An Qi", position: "Q", energy: 5 },
            { key: "zhangenshua", name: "Zhang Enhua", position: "D", energy: 5 },
            { key: "shaoyi", name: "Shao Jiayi", position: "M", energy: 5 },
            { key: "li", name: "Li Jinyu", position: "A", energy: 4 },
            { key: "qubo", name: "Qu Bo", position: "A", energy: 5 }
        ]
    },
    {
        id: "eslovenia",
        name: "Eslovenia",
        jersey: {
            "home-kit": ["#1e361e", "#f5f5f5"],
            "away-kit": ["#18253e", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "simunic", name: "Simunic", position: "Q", energy: 8 },
            { key: "karic", name: "Karic", position: "D", energy: 6 },
            { key: "milinovic", name: "Milinovic", position: "D", energy: 6 },
            { key: "galic", name: "Galic", position: "D", energy: 7 },
            { key: "cesar", name: "Cesar", position: "D", energy: 6 },
            { key: "acimovic", name: "Acimovic", position: "M", energy: 8 },
            { key: "cimerotic", name: "Cimerotic", position: "M", energy: 7 },
            { key: "rudonja", name: "Rudonja", position: "M", energy: 7 },
            { key: "zahovic", name: "Zahovic", position: "M", energy: 9 },
            { key: "osterc", name: "Osterc", position: "A", energy: 6 },
            { key: "novak", name: "Novak", position: "A", energy: 6 }
        ],
        substitutes: [
            { key: "dabanovic", name: "Dabanovic", position: "Q", energy: 6 },
            { key: "knavs", name: "Knavs", position: "D", energy: 7 },
            { key: "ceh", name: "Ceh", position: "M", energy: 7 },
            { key: "karnicar", name: "Karnicar", position: "M", energy: 6 },
            { key: "zoranpavlovic", name: "Zoran Pavlovic", position: "A", energy: 6 }
        ]
    },
    {
        id: "tunez",
        name: "Tunez",
        jersey: {
            "home-kit": ["#d71935", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#d71935"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "boumnijel", name: "Boumnijel", position: "Q", energy: 6 },
            { key: "trabelsi", name: "Trabelsi", position: "D", energy: 6 },
            { key: "jaidi", name: "Jaidi", position: "D", energy: 6},
            { key: "badra", name: "Badra", position: "D", energy: 5 },
            { key: "benachour", name: "Ben Achour", position: "D", energy: 7 },
            { key: "bouazizi", name: "Bouazizi", position: "M", energy: 7 },
            { key: "nafti", name: "Nafti", position: "M", energy: 6 },
            { key: "benachourm", name: "Ben Achour", position: "M", energy: 5 },
            { key: "sellimi", name: "Sellimi", position: "M", energy: 7 },
            { key: "jaziri", name: "Jaziri", position: "A", energy: 8 },
            { key: "benyachou", name: "Ben Yachou", position: "A", energy: 6 }
        ],
        substitutes: [
            { key: "khaled", name: "Khaled Fadhel", position: "Q", energy: 5 },
            { key: "zaalani", name: "Zaalani", position: "D", energy: 5 },
            { key: "ghezal", name: "Ghezal", position: "M", energy: 4 },
            { key: "mnari", name: "Mnari", position: "M", energy: 6 },
            { key: "dossantos", name: "Dos Santos", position: "A", energy: 6}
        ]
    },
    {
        id: "arabiasaudita",
        name: "Arabia S",
        jersey: {
            "home-kit": ["#168447", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#168447"]
        },
        strategy: "4-5-1",
        lineup: [
            { key: "aldeayea", name: "Al-Deayea", position: "Q", energy: 8 },
            { key: "sulayman", name: "Sulaiman", position: "D", energy: 6 },
            { key: "zabramawi", name: "Zabrama wi", position: "D", energy: 5 },
            { key: "alharbi", name: "Al-Harbi", position: "D", energy: 5 },
            { key: "suliman", name: "Suliman", position: "D", energy: 6 },
            { key: "noor", name: "Noor", position: "M", energy: 8 },
            { key: "amin", name: "Amin", position: "M", energy: 6 },
            { key: "altemyat", name: "Al-Temyat", position: "M", energy: 6 },
            { key: "alshahrani", name: "Al-Shahrani", position: "M", energy: 5 },
            { key: "aljaber", name: "Al-Jaber", position: "M", energy: 8 },
            { key: "owairan", name: "Al-Owairan", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "khalid", name: "Khalid", position: "Q", energy: 5 },
            { key: "alwakid", name: "Al-Wakid", position: "D", energy: 5 },
            { key: "alhassan", name: "Al-Hassan", position: "M", energy: 6 },
            { key: "almehyani", name: "Al-Mehyani", position: "M", energy: 5 },
            { key: "alotaibi", name: "Al-Otaibi", position: "A", energy: 5 }
        ]
    },
    {
        id: "belgica",
        name: "Belgica",
        jersey: {
            "home-kit": ["#d71935", "#f5f5f5"],
            "away-kit": ["#202020", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "dewilde", name: "De Wilde", position: "Q", energy: 7 },
            { key: "deflandre", name: "Deflandre", position: "D", energy: 8 },
            { key: "staelens", name: "Staelens", position: "D", energy: 6 },
            { key: "vanbuyten", name: "Van Buyten", position: "D", energy: 8 },
            { key: "vanmeir", name: "Van Meir", position: "D", energy: 6 },
            { key: "wilmots", name: "Wilmots", position: "M", energy: 9 },
            { key: "simons", name: "Simons", position: "M", energy: 8 },
            { key: "vanderhaeghe", name: "Vanderhaeghe", position: "M", energy: 6 },
            { key: "gfoor", name: "Goor", position: "M", energy: 6 },
            { key: "emilempenza", name: "Mpenza E", position: "A", energy: 9 },
            { key: "sonck", name: "Sonck", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "herpoel", name: "Herpoel", position: "Q", energy: 6 },
            { key: "clement", name: "Clement", position: "D", energy: 7 },
            { key: "walem", name: "Walem", position: "M", energy: 6 },
            { key: "baseggio", name: "Baseggio", position: "M", energy: 6 },
            { key: "verheyen", name: "Verheyen", position: "A", energy: 6 }
        ]
    },
    {
        id: "rusia",
        name: "Rusia",
        jersey: {
            "home-kit": ["#f5f5f5", "#1b1042"],
            "away-kit": ["#540d18", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "nigmatullin", name: "Nigmatullin", position: "Q", energy: 7 },
            { key: "smertin", name: "Smertin", position: "D", energy: 9 },
            { key: "onkopko", name: "Onopko", position: "D", energy: 9 },
            { key: "kovtun", name: "Kovtun", position: "D", energy: 6 },
            { key: "khlestov", name: "Khlestov", position: "D", energy: 6 },
            { key: "mostovoi", name: "Mostovoi", position: "M", energy: 8 },
            { key: "titov", name: "Titov", position: "M", energy: 7 },
            { key: "izmailov", name: "Izmailov", position: "M", energy: 8 },
            { key: "karyaka", name: "Karyaka", position: "M", energy: 6 },
            { key: "sychev", name: "Sychev", position: "A", energy: 7},
            { key: "pimenov", name: "Pimenov", position: "A", energy: 6 }
        ],
        substitutes: [
            { key: "ovchinnikov", name: "Ovchinnikov", position: "Q", energy: 8 },
            { key: "bugayev", name: "Bugayev", position: "D", energy: 6 },
            { key: "sennikov", name: "Sennikov", position: "D", energy: 6 },
            { key: "alenichev", name: "Alenichev", position: "M", energy: 7 },
            { key: "beschastnykh", name: "Beschastnykh", position: "A", energy: 8 }
        ]
    },
    {
        id: "polonia",
        name: "Polonia",
        jersey: {
            "home-kit": ["#f5f5f5", "#d71935"],
            "away-kit": ["#d71935", "#f5f5f5"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "dudek", name: "Dudek", position: "Q", energy: 8 },
            { key: "kaluzny", name: "Kałuzny", position: "D", energy: 7 },
            { key: "hajto", name: "Hajto", position: "D", energy: 6 },
            { key: "bak", name: "Bak", position: "D", energy: 6 },
            { key: "zewski", name: "Zewłakow", position: "D", energy: 6 },
            { key: "krzynowek", name: "Krzynowek", position: "M", energy: 7 },
            { key: "zielinski", name: "Zielinski", position: "M", energy: 7 },
            { key: "kryszalowicz", name: "Kryszałowicz", position: "M", energy: 7 },
            { key: "kosowski", name: "Kosowski", position: "M", energy: 6 },
            { key: "olisadebe", name: "Olisadebe", position: "A", energy: 8 },
            { key: "zurawski", name: "Zurawski", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "majewski", name: "Majewski", position: "Q", energy: 6 },
            { key: "michalski", name: "Michalski", position: "D", energy: 6 },
            { key: "swierszczewski", name: "Swierczewski", position: "M", energy: 8 },
            { key: "karwan", name: "Karwan", position: "M", energy: 6 },
            { key: "juskowiak", name: "Juskowiak", position: "A", energy: 7 }
        ]
    },
    {
    id: "irlanda",
    name: "Irlanda",
    jersey: {
        "home-kit": ["#1c3b2a", "#e3e3e3"],
        "away-kit": ["#704914", "#252525"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "given", name: "Given", position: "Q", energy: 8 },
        { key: "carr", name: "Carr", position: "D", energy: 7 },
        { key: "breen", name: "Breen", position: "D", energy: 7 },
        { key: "cunningham", name: "Cunningham", position: "D", energy: 8 },
        { key: "harte", name: "Harte", position: "D", energy: 8 },
        { key: "holland", name: "Holland", position: "M", energy: 7 },
        { key: "kilbane", name: "Kilbane", position: "M", energy: 8 },
        { key: "roykeane", name: "Roy Keane", position: "M", energy: 9 },
        { key: "duff", name: "Duff", position: "M", energy: 9 },
        { key: "robbiekeane", name: "Robbie Keane", position: "A", energy: 9 },
        { key: "quinn", name: "Quinn", position: "A", energy: 7 }
    ],
    substitutes: [
        { key: "kiely", name: "Kiely", position: "Q", energy: 7 },
        { key: "staunton", name: "Staunton", position: "D", energy: 7 },
        { key: "kennedy", name: "Kennedy", position: "M", energy: 7 },
        { key: "mcateer", name: "McAteer", position: "M", energy: 7 },
        { key: "morrison", name: "Morrison", position: "A", energy: 8 }
    ]
},
{
    id: "noruega",
    name: "Noruega",
    jersey: {
        "home-kit": ["#511416", "#f1efef"],
        "away-kit": ["#f1efef", "#0f203a"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "myhre", name: "Myhre", position: "Q", energy: 7 },
        { key: "bergdahl", name: "Bergdolmo", position: "D", energy: 7 },
        { key: "henningberg", name: "Henning Berg", position: "D", energy: 8 },
        { key: "johnsen", name: "Johnsen", position: "D", energy: 8 },
        { key: "riise", name: "Riise", position: "D", energy: 8 },
        { key: "solbakken", name: "Solbakken", position: "M", energy: 7 },
        { key: "andresen", name: "Andresen", position: "M", energy: 7 },
        { key: "leonhardsen", name: "Leonhardsen", position: "M", energy: 8 },
        { key: "oveflo", name: "Ovrebp", position: "M", energy: 6 },
        { key: "carew", name: "Carew", position: "A", energy: 8 },
        { key: "flo", name: "Flo T", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "jmt", name: "Johnsen", position: "Q", energy: 7 },
        { key: "haestad", name: "Hastad", position: "D", energy: 6 },
        { key: "bakke", name: "Bakke", position: "M", energy: 7 },
        { key: "solskjaer", name: "Solskjaer", position: "A", energy: 9 },
        { key: "iversen", name: "Iversen", position: "A", energy: 8 }
    ]
},
{
    id: "republicacheca",
    name: "R Checa",
    jersey: {
        "home-kit": ["#ffffff", "#d71920"],
        "away-kit": ["#d71920", "#ffffff"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "cech", name: "Cech", position: "Q", energy: 8 },
        { key: "grygera", name: "Grygera", position: "D", energy: 7 },
        { key: "bolder", name: "Bolf", position: "D", energy: 7 },
        { key: "repka", name: "Repka", position: "D", energy: 8 },
        { key: "jankulovski", name: "Jankulovski", position: "D", energy: 8 },
        { key: "galasek", name: "Galasek", position: "M", energy: 8 },
        { key: "rosicky", name: "Rosicky", position: "M", energy: 9 },
        { key: "nedved", name: "Nedved", position: "M", energy: 9 },
        { key: "poborsky", name: "Poborsky", position: "M", energy: 8 },
        { key: "koller", name: "Koller", position: "A", energy: 9 },
        { key: "baros", name: "Baros", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "blazek", name: "Blazek", position: "Q", energy: 7 },
        { key: "ude", name: "Ujfalusi", position: "D", energy: 8 },
        { key: "smicer", name: "Smicer", position: "M", energy: 8 },
        { key: "berger", name: "Berger", position: "M", energy: 8 },
        { key: "lokvenc", name: "Lokvenc", position: "A", energy: 7 }
    ]
},
{
    id: "grecia",
    name: "Grecia",
    jersey: {
        "home-kit": ["#ebebeb", "#343434"],
        "away-kit": ["#183057", "#ebebeb"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "nikopolidis", name: "Nikopolidis", position: "Q", energy: 8 },
        { key: "seitaridis", name: "Seitaridis", position: "D", energy: 8 },
        { key: "delas", name: "Dellas", position: "D", energy: 8 },
        { key: "kapsis", name: "Kapsis", position: "D", energy: 7 },
        { key: "fyssas", name: "Fyssas", position: "D", energy: 7 },
        { key: "zagorakis", name: "Zagorakis", position: "M", energy: 8 },
        { key: "basinas", name: "Basinas", position: "M", energy: 8 },
        { key: "karagounis", name: "Karagounis", position: "M", energy: 8 },
        { key: "georgiadis", name: "Georgiadis", position: "M", energy: 7 },
        { key: "charisteas", name: "Charisteas", position: "A", energy: 8 },
        { key: "nikolaidis", name: "Nikolaidis", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "katergiannakis", name: "Katergiannakis", position: "Q", energy: 7 },
        { key: "venetidis", name: "Venetidis", position: "D", energy: 7 },
        { key: "kafes", name: "Kafes", position: "M", energy: 7 },
        { key: "tsartas", name: "Tsartas", position: "M", energy: 8 },
        { key: "papadopoulos", name: "Papadopoulos", position: "A", energy: 7 }
    ]
},
{
    id: "chile",
    name: "Chile",
    jersey: {
        "home-kit": ["#880e12", "#ebebeb"],
        "away-kit": ["#ebebeb", "#183057"]
    },
    strategy: "3-5-2",
    lineup: [
        { key: "tapia", name: "Tapia", position: "Q", energy: 7 },
        { key: "margass", name: "Margas", position: "D", energy: 7 },
        { key: "pizarro", name: "Pizarro", position: "D", energy: 8 },
        { key: "fuentes", name: "Fuentes", position: "D", energy: 7 },
        { key: "acuna", name: "Acuna", position: "M", energy: 8 },
        { key: "maldonado", name: "Maldonado", position: "M", energy: 7 },
        { key: "sierra", name: "Sierra", position: "M", energy: 8 },
        { key: "tello", name: "Tello", position: "M", energy: 7 },
        { key: "gonzalez", name: "Gonzalez S", position: "M", energy: 8 },
        { key: "salas", name: "Salas", position: "A", energy: 9 },
        { key: "zamorano", name: "Zamorano", position: "A", energy: 9 }
    ],
    substitutes: [
        { key: "vargas", name: "Vargas", position: "Q", energy: 7 },
        { key: "contreras", name: "Contreras", position: "D", energy: 7 },
        { key: "rojas", name: "Rojas", position: "M", energy: 7 },
        { key: "navia", name: "Navia", position: "A", energy: 8 },
        { key: "pinilla", name: "Pinilla", position: "A", energy: 7 }
    ]
},
{
    id: "colombia",
    name: "Colombia",
    jersey: {
        "home-kit": ["#b49914", "#203350"],
        "away-kit": ["#203350", "#ffffff"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "ocordoba", name: "Cordoba O", position: "Q", energy: 8 },
        { key: "bedoya", name: "Bedoya", position: "D", energy: 7 },
        { key: "icordoba", name: "Cordoba I", position: "D", energy: 9 },
        { key: "yepes", name: "Yepes", position: "D", energy: 8 },
        { key: "diaz", name: "Diaz", position: "D", energy: 7 },
        { key: "serna", name: "Serna", position: "M", energy: 8 },
        { key: "vargas", name: "Vargas", position: "M", energy: 7 },
        { key: "aristizabal", name: "Aristizabal", position: "M", energy: 8 },
        { key: "angel", name: "angel", position: "M", energy: 8 },
        { key: "asprilla", name: "Asprilla", position: "A", energy: 8 },
        { key: "montano", name: "Montano", position: "A", energy: 7 }
    ],
    substitutes: [
        { key: "calero", name: "Calero", position: "Q", energy: 8 },
        { key: "morenop", name: "Moreno", position: "D", energy: 7 },
        { key: "restrepo", name: "Restrepo", position: "M", energy: 7 },
        { key: "rincon", name: "Rincon", position: "M", energy: 7 },
        { key: "murillo", name: "Murillo", position: "A", energy: 7 }
    ]
},
{
    id: "australia",
    name: "Australia",
    jersey: {
        "home-kit": ["#e9d92b", "#176b3a"],
        "away-kit": ["#101331", "#ececec"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "schwarzer", name: "Schwarzer", position: "Q", energy: 9 },
        { key: "muscat", name: "Muscat", position: "D", energy: 8 },
        { key: "moore", name: "Moore", position: "D", energy: 8 },
        { key: "popovic", name: "Popovic", position: "D", energy: 7 },
        { key: "lazaridis", name: "Lazaridis", position: "D", energy: 8 },
        { key: "grella", name: "Grella", position: "M", energy: 7 },
        { key: "emerton", name: "Emerton", position: "M", energy: 8 },
        { key: "vidmar", name: "Vidmar", position: "M", energy: 7 },
        { key: "kewell", name: "Kewell", position: "M", energy: 9 },
        { key: "viduka", name: "Viduka", position: "A", energy: 9 },
        { key: "thompson", name: "Thompson", position: "A", energy: 7 }
    ],
    substitutes: [
        { key: "calac", name: "Kalac", position: "Q", energy: 7 },
        { key: "neill", name: "Neill", position: "D", energy: 8 },
        { key: "bresciano", name: "Bresciano", position: "M", energy: 8 },
        { key: "zdrilic", name: "Zdrilic", position: "A", energy: 7 },
        { key: "mori", name: "Mori", position: "A", energy: 7 }
    ]
},
{
    id: "iran",
    name: "Iran",
    jersey: {
        "home-kit": ["#e6e6e6", "#133e27"],
        "away-kit": ["#611618", "#e6e6e6"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "abedzadeh", name: "Abedzadeh", position: "Q", energy: 8 },
        { key: "mahdavikia", name: "Mahdavikia", position: "D", energy: 9 },
        { key: "rezaei", name: "Rezaei", position: "D", energy: 8 },
        { key: "golmohammadi", name: "Golmohammadi", position: "D", energy: 8 },
        { key: "zare", name: "Zare", position: "D", energy: 7 },
        { key: "karimi", name: "Karimi", position: "M", energy: 9 },
        { key: "nekounam", name: "Nekounam", position: "M", energy: 8 },
        { key: "estili", name: "Estili", position: "M", energy: 8 },
        { key: "minavand", name: "Minavand", position: "M", energy: 7 },
        { key: "azizi", name: "Azizi", position: "A", energy: 8 },
        { key: "dai", name: "Ali Daei", position: "A", energy: 9 }
    ],
    substitutes: [
        { key: "mirzapour", name: "Mirzapour", position: "Q", energy: 7 },
        { key: "rezaei2", name: "Badavi", position: "D", energy: 7 },
        { key: "bagheri", name: "Bagheri", position: "M", energy: 8 },
        { key: "khatibi", name: "Khatibi", position: "A", energy: 7 },
        { key: "hashemian", name: "Hashemian", position: "A", energy: 8 }
    ]
},
{
    id: "jamaica",
    name: "Jamaica",
    jersey: {
        "home-kit": ["#dbc34c", "#3a3b3a"],
        "away-kit": ["#1f4530", "#dbc34c"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "barrett", name: "Barrett", position: "Q", energy: 7 },
        { key: "goodison", name: "Goodison", position: "D", energy: 7 },
        { key: "gardner", name: "Gardner", position: "D", energy: 7 },
        { key: "cunningham", name: "Cunningham", position: "D", energy: 8 },
        { key: "whitmore", name: "Whitmore", position: "D", energy: 8 },
        { key: "burton", name: "Burton", position: "M", energy: 7 },
        { key: "easley", name: "Easley", position: "M", energy: 7 },
        { key: "andrews", name: "Andrews", position: "M", energy: 7 },
        { key: "hall", name: "Hall", position: "M", energy: 8 },
        { key: "dean", name: "Deon Burton", position: "A", energy: 8 },
        { key: "fuller", name: "Fuller", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "miller", name: "Miller", position: "Q", energy: 7 },
        { key: "lowe", name: "Lowe", position: "D", energy: 7 },
        { key: "simpson", name: "Simpson", position: "M", energy: 7 },
        { key: "dawes", name: "Dawes", position: "M", energy: 7 },
        { key: "earle", name: "Earle", position: "A", energy: 7 }
    ]
},
{
    id: "bolivia",
    name: "Bolivia",
    jersey: {
        "home-kit": ["#21351a", "#e0e0e0"],
        "away-kit": ["#ffffff", "#5f1619"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "fernandez", name: "Fernandez", position: "Q", energy: 8 },
        { key: "sandy", name: "Sandy", position: "D", energy: 7 },
        { key: "ralsdes", name: "Ralsdes", position: "D", energy: 7 },
        { key: "jimenez", name: "Jimenez", position: "D", energy: 7 },
        { key: "cristaldo", name: "Cristaldo", position: "D", energy: 7 },
        { key: "colque", name: "Colque", position: "M", energy: 7 },
        { key: "luiscristaldo", name: "Luis Cristaldo", position: "M", energy: 8 },
        { key: "soria", name: "Soria", position: "M", energy: 8 },
        { key: "limbergutierrez", name: "Limberg Gutierrez", position: "M", energy: 8 },
        { key: "botero", name: "Botero", position: "A", energy: 9 },
        { key: "castillo", name: "Castillo", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "arias", name: "Arias", position: "Q", energy: 7 },
        { key: "reyes", name: "Reyes", position: "D", energy: 7 },
        { key: "pazgarcia", name: "Paz Garcia", position: "M", energy: 7 },
        { key: "vaca", name: "Vaca", position: "M", energy: 7 },
        { key: "jair", name: "Jair", position: "A", energy: 7 }
    ]
},
{
    id: "peru",
    name: "Peru",
    jersey: {
        "home-kit": ["#f1f1f1", "#510d0f"],
        "away-kit": ["#510d0f", "#f1f1f1"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "miranda", name: "Miranda", position: "Q", energy: 7 },
        { key: "rebosio", name: "Rebosio", position: "D", energy: 8 },
        { key: "soto", name: "Soto", position: "D", energy: 7 },
        { key: "portilla", name: "Portilla", position: "D", energy: 7 },
        { key: "hidalg o", name: "Hidalgo", position: "D", energy: 7 },
        { key: "jayo", name: "Jayo", position: "M", energy: 8 },
        { key: "ciurlizza", name: "Ciurlizza", position: "M", energy: 7 },
        { key: "solano", name: "Solano", position: "M", energy: 9 },
        { key: "palacios", name: "Palacios", position: "M", energy: 8 },
        { key: "pizarro", name: "Claudio Pizarro", position: "A", energy: 9 },
        { key: "maestri", name: "Maestri", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "miranda2", name: "Delgado", position: "Q", energy: 7 },
        { key: "marengo", name: "Marengo", position: "D", energy: 7 },
        { key: "bazalar", name: "Bazalar", position: "M", energy: 7 },
        { key: "farfan", name: "Farfan", position: "A", energy: 8 },
        { key: "cominges", name: "Cominges", position: "A", energy: 7 }
    ]
},
{
    id: "honduras",
    name: "Honduras",
    jersey: {
        "home-kit": ["#ffffff", "#161b24"],
        "away-kit": ["#161b24", "#ffffff"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "valladares", name: "Valladares", position: "Q", energy: 8 },
        { key: "guity", name: "Güity", position: "D", energy: 7 },
        { key: "bertrand", name: "Bertrand", position: "D", energy: 7 },
        { key: "caballero", name: "Caballero", position: "D", energy: 8 },
        { key: "izaguirre", name: "Izaguirre", position: "D", energy: 8 },
        { key: "palacios", name: "Palacios", position: "M", energy: 8 },
        { key: "guevara", name: "Guevara", position: "M", energy: 8 },
        { key: "suazo", name: "Suazo", position: "M", energy: 8 },
        { key: "martinez", name: "Martinez", position: "M", energy: 7 },
        { key: "pavon", name: "Pavon", position: "A", energy: 9 },
        { key: "cabanas", name: "Cabanas", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "escobar", name: "Escobar", position: "Q", energy: 7 },
        { key: "vargas", name: "Vargas", position: "D", energy: 7 },
        { key: "nunez", name: "Nunez", position: "M", energy: 7 },
        { key: "wilmervelasquez", name: "Wilmer Velasquez", position: "A", energy: 8 },
        { key: "turcios", name: "Turcios", position: "M", energy: 7 }
    ]
},
{
    id: "egipto",
    name: "Egipto",
    jersey: {
        "home-kit": ["#d71920", "#ffffff"],
        "away-kit": ["#ffffff", "#1e1e1e"]
    },
    strategy: "3-5-2",
    lineup: [
        { key: "elhadary", name: "El-Hadary", position: "Q", energy: 9 },
        { key: "gomaa", name: "Gomaa", position: "D", energy: 8 },
        { key: "said", name: "Said", position: "D", energy: 7 },
        { key: "elnagar", name: "El-Nagar", position: "D", energy: 7 },
        { key: "aboutrika", name: "Aboutrika", position: "M", energy: 9 },
        { key: "shobeir", name: "Shobeir", position: "M", energy: 7 },
        { key: "hassan", name: "Hassan", position: "M", energy: 8 },
        { key: "shawky", name: "Shawky", position: "M", energy: 7 },
        { key: "barakat", name: "Barakat", position: "M", energy: 8 },
        { key: "zaki", name: "Zaki", position: "A", energy: 8 },
        { key: "mido", name: "Mido", position: "A", energy: 9 }
    ],
    substitutes: [
        { key: "sherif", name: "Sherif", position: "Q", energy: 7 },
        { key: "elmoatassem", name: "El-Moatassem", position: "D", energy: 7 },
        { key: "fathi", name: "Fathi", position: "M", energy: 8 },
        { key: "meteb", name: "Emad Moteab", position: "A", energy: 8 },
        { key: "hossam", name: "Hossam Hassan", position: "A", energy: 8 }
    ]
},
{
    id: "marruecos",
    name: "Marruecos",
    jersey: {
        "home-kit": ["#d71920", "#ededed"],
        "away-kit": ["#ffffff", "#335f2a"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "elbrazi", name: "El Brazi", position: "Q", energy: 7 },
        { key: "naybet", name: "Naybet", position: "D", energy: 9 },
        { key: "elkhalej", name: "El Khalej", position: "D", energy: 8 },
        { key: "rokki", name: "Rokki", position: "D", energy: 7 },
        { key: "chamakh", name: "Chamakh", position: "D", energy: 7 },
        { key: "safri", name: "Safri", position: "M", energy: 8 },
        { key: "hadji", name: "Mustapha Hadji", position: "M", energy: 9 },
        { key: "boussaboun", name: "Boussaboun", position: "M", energy: 7 },
        { key: "daoudi", name: "Daoudi", position: "M", energy: 7 },
        { key: "bassir", name: "Bassir", position: "A", energy: 8 },
        { key: "alloudi", name: "Alloudi", position: "A", energy: 7 }
    ],
    substitutes: [
        { key: "fouhami", name: "Fouhami", position: "Q", energy: 7 },
        { key: "benaskar", name: "Ben Askar", position: "D", energy: 7 },
        { key: "kaissi", name: "Kaissi", position: "M", energy: 7 },
        { key: "elhadri", name: "El Hadri", position: "M", energy: 7 },
        { key: "elark", name: "El Ark", position: "A", energy: 7 }
    ]
},
{
    id: "ghana",
    name: "Ghana",
    jersey: {
        "home-kit": ["#ffffff", "#1e1e1e"],
        "away-kit": ["#b9ab12", "#1e1e1e"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "kwarasey", name: "Kwarasey", position: "Q", energy: 7 },
        { key: "mensah", name: "Mensah", position: "D", energy: 8 },
        { key: "kufo ur", name: "Kuffour", position: "D", energy: 9 },
        { key: "addo", name: "Addo", position: "D", energy: 7 },
        { key: "pappoe", name: "Pappoe", position: "D", energy: 7 },
        { key: "essien", name: "Essien", position: "M", energy: 9 },
        { key: "appiah", name: "Appiah", position: "M", energy: 9 },
        { key: "munta ri", name: "Muntari", position: "M", energy: 8 },
        { key: "boateng", name: "Boateng", position: "M", energy: 7 },
        { key: "gyan", name: "Gyan", position: "A", energy: 8 },
        { key: "agogo", name: "Agogo", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "kingston", name: "Kingston", position: "Q", energy: 7 },
        { key: "quaye", name: "Quaye", position: "D", energy: 7 },
        { key: "dramani", name: "Dramani", position: "M", energy: 7 },
        { key: "owusu", name: "Owusu", position: "M", energy: 7 },
        { key: "pimpong", name: "Pimpong", position: "A", energy: 7 }
    ]
},
{
    id: "yugoslavia",
    name: "Yugoslavia",
    jersey: {
        "home-kit": ["#202241", "#ffffff"],
        "away-kit": ["#ffffff", "#561a1a"]
    },  
    strategy: "4-4-2",
    lineup: [
        { key: "jevr ic", name: "Jevric", position: "Q", energy: 8 },
        { key: "dulej", name: "Dulej", position: "D", energy: 7 },
        { key: "vidic", name: "Vidic", position: "D", energy: 9 },
        { key: "krstajic", name: "Krstajic", position: "D", energy: 8 },
        { key: "dragutinovic", name: "Dragutinovic", position: "D", energy: 8 },
        { key: "stankovic", name: "Stankovic", position: "M", energy: 9 },
        { key: "dule savic", name: "Savicevic", position: "M", energy: 8 },
        { key: "krasic", name: "Krasic", position: "M", energy: 8 },
        { key: "ljuboja", name: "Ljuboja", position: "M", energy: 8 },
        { key: "ke zman", name: "Kezman", position: "A", energy: 8 },
        { key: "mijatovic", name: "Mijatovic", position: "A", energy: 9 }
    ],
    substitutes: [
        { key: "kovacevic", name: "Kovacevic", position: "Q", energy: 7 },
        { key: "gav r an", name: "Gavrancic", position: "D", energy: 7 },
        { key: "dule savic2", name: "Duljaj", position: "M", energy: 7 },
        { key: "ilic", name: "Ilic", position: "M", energy: 7 },
        { key: "milosevic", name: "Milosevic", position: "A", energy: 8 }
    ]
},
    {
        id: "river",
        name: "River Plate",
        jersey: {
            "home-kit": ["#ededed", "#8a272f"],
            "away-kit": ["#1f1f1f", "#ededed"]
        },
        strategy: "4-3-1-2",
        lineup: [
            { key: "costanzo", name: "Costanzo", position: "Q", energy: 6 },
            { key: "garce", name: "Garce", position: "D", energy: 6 },
            { key: "celsoayala", name: "Ayala C", position: "D", energy: 7 },
            { key: "berizzo", name: "Berizzo", position: "D", energy: 6 },
            { key: "lombardi", name: "Lombardi", position: "D", energy: 6 },
            { key: "coudet", name: "Coudet", position: "M", energy: 7 },
            { key: "astrada", name: "Astrada", position: "M", energy: 7 },
            { key: "zapata", name: "Zapata", position: "M", energy: 6 },
            { key: "ortega", name: "Ortega", position: "A", energy: 9 },
            { key: "dalessandro", name: "DAlessandro", position: "M", energy: 8 },
            { key: "cavenaghi", name: "Cavenaghi", position: "A", energy: 7 },
        ],
        substitutes: [
            { key: "sala", name: "Sala", position: "Q", energy: 5 },
            { key: "diaz", name: "Diaz H", position: "D", energy: 6 },
            { key: "sarabia", name: "Sarabia", position: "D", energy: 6 },
            { key: "ledesma", name: "Ledesma", position: "M", energy: 5 },
            { key: "cuevas", name: "Cuevas", position: "A", energy: 7 },
        ]
    },
    {
        id: "boca",
        name: "Boca Juniors",
        jersey: {
            "home-kit": ["#102451", "#dba02b"],
            "away-kit": ["#f0f0f0", "#102451"]
        },
        strategy: "4-3-1-2",
        lineup: [
            { key: "abbondanzieri", name: "Abbondancieri", position: "Q", energy: 7 },
            { key: "schiavi", name: "Schiavi", position: "D", energy: 6 },
            { key: "burdisso", name: "Burdisso", position: "D", energy: 6 },
            { key: "traverso", name: "Traverso", position: "D", energy: 7 },
            { key: "rodriguez", name: "Rodriguez C", position: "D", energy: 6 },
            { key: "serna", name: "Serna", position: "M", energy: 8 },
            { key: "battaglia", name: "Battaglia", position: "M", energy: 7 },
            { key: "villarreal", name: "Villarreal", position: "M", energy: 6 },
            { key: "riquelme", name: "Riquelme", position: "M", energy: 8 },
            { key: "delgado", name: "Delgado", position: "A", energy: 7 },
            { key: "schelotto", name: "Schelotto", position: "A", energy: 6 },
        ],
        substitutes: [
            { key: "caballero", name: "Caballero", position: "Q", energy: 6 },
            { key: "martinez", name: "Martinez", position: "D", energy: 5 },
            { key: "medina", name: "Medina", position: "M", energy: 5 },
            { key: "marchant", name: "Marchant", position: "M", energy: 6 },
            { key: "barijho", name: "Barijho", position: "A", energy: 6 },
        ]
    },
    {
        id: "manutd",
        name: "Manchester U",
        jersey: {
            "home-kit": ["#710a0d", "#f0f0f0"],
            "away-kit": ["#f0f0f0", "#1c1c1c"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "barthez", name: "Barthez", position: "Q", energy: 8 },
            { key: "gneville", name: "Neville G", position: "D", energy: 7 },
            { key: "blanc", name: "Blanc", position: "D", energy: 7 },
            { key: "silvestre", name: "Silvestre", position: "D", energy: 7 },
            { key: "irwin", name: "Irwin", position: "D", energy: 6 },
            { key: "beckham", name: "Beckham", position: "M", energy: 9 },
            { key: "roykeane", name: "Keane Ry", position: "M", energy: 8 },
            { key: "scholes", name: "Scholes", position: "M", energy: 8 },
            { key: "giggs", name: "Giggs", position: "M", energy: 9 },
            { key: "solskjaer", name: "Solskjaer", position: "A", energy: 8 },
            { key: "vannistelrooy", name: "Van Nistelrooy", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "carroll", name: "Carroll", position: "Q", energy: 6 },
            { key: "pneville", name: "Neville P", position: "D", energy: 6 },
            { key: "brown", name: "Brown", position: "D", energy: 6 },
            { key: "veron", name: "Veron", position: "M", energy: 9 },
            { key: "forlan", name: "Forlan", position: "A", energy: 7 },
        ]
    },
    {
        id: "arsenal",
        name: "Arsenal",
        jersey: {
            "home-kit": ["#e51c30", "#f0f0f0"],
            "away-kit": ["#ba8e1f", "#191243"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "seaman", name: "Seaman", position: "Q", energy: 8 },
            { key: "dixon", name: "Dixon", position: "D", energy: 6 },
            { key: "adams", name: "Adams", position: "D", energy: 7 },
            { key: "campbell", name: "Campbell", position: "D", energy: 8 },
            { key: "ashleycole", name: "Cole As", position: "D", energy: 7 },
            { key: "ljungberg", name: "Ljungberg", position: "M", energy: 8 },
            { key: "vieira", name: "Vieira", position: "M", energy: 8 },
            { key: "parlour", name: "Parlour", position: "M", energy: 6 },
            { key: "pires", name: "Pires", position: "M", energy: 8 },
            { key: "bergkamp", name: "Bergkamp", position: "A", energy: 8 },
            { key: "henry", name: "Henry", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "rwright", name: "Wright R", position: "Q", energy: 6 },
            { key: "keown", name: "Keown", position: "D", energy: 7 },
            { key: "edu", name: "Edu", position: "M", energy: 6 },
            { key: "kanu", name: "Kanu N", position: "A", energy: 9 },
            { key: "wiltord", name: "Wiltord", position: "A", energy: 8 },
        ]
    },
    {
        id: "chelsea",
        name: "Chelsea",
        jersey: {
            "home-kit": ["#415a7e", "#f4f4f4"],
            "away-kit": ["#f4f4f4", "#415a7e"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "cudicini", name: "Cudicini", position: "Q", energy: 6 },
            { key: "melchiot", name: "Melchiot", position: "D", energy: 7 },
            { key: "desailly", name: "Desailly", position: "D", energy: 8 },
            { key: "terry", name: "Terry", position: "D", energy: 8 },
            { key: "lesaux", name: "Le Saux", position: "D", energy: 6 },
            { key: "gronkjaer", name: "Gronkjaer", position: "M", energy: 7 },
            { key: "lampard", name: "Lampard", position: "M", energy: 8 },
            { key: "petit", name: "Petit", position: "M", energy: 7 },
            { key: "zenden", name: "Zenden", position: "M", energy: 7 },
            { key: "zola", name: "Zola", position: "A", energy: 7 },
            { key: "hasselbaink", name: "Hasselbaink", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "degoey", name: "De Goey", position: "Q", energy: 6 },
            { key: "gallas", name: "Gallas", position: "D", energy: 7 },
            { key: "babayaro", name: "Babayaro", position: "D", energy: 7 },
            { key: "gudjohnsen", name: "Gudjohnsen", position: "A", energy: 7 },
            { key: "forssell", name: "Forssell", position: "A", energy: 7 },
        ]
    },
    {
        id: "liverpool",
        name: "Liverpool",
        jersey: {
            "home-kit": ["#811a2b", "#f4f4f4"],
            "away-kit": ["#f4f4f4", "#31522b"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "dudek", name: "Dudek", position: "Q", energy: 7 },
            { key: "babbel", name: "Babbel", position: "D", energy: 7 },
            { key: "hyypia", name: "Hyypia", position: "D", energy: 9 },
            { key: "henchoz", name: "Henchoz", position: "D", energy: 8 },
            { key: "carragher", name: "Carragher", position: "D", energy: 7 },
            { key: "murphy", name: "Murphy", position: "M", energy: 7 },
            { key: "hamann", name: "Hamann", position: "M", energy: 7 },
            { key: "gerrard", name: "Gerrard", position: "M", energy: 9 },
            { key: "berger", name: "Berger", position: "M", energy: 6 },
            { key: "owen", name: "Owen", position: "A", energy: 9 },
            { key: "heskey", name: "Heskey", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "arphexad", name: "Arphexad", position: "Q", energy: 6 },
            { key: "riise", name: "Riise", position: "D", energy: 8 },
            { key: "biscan", name: "Biscan", position: "M", energy: 7 },
            { key: "smicer", name: "Smicer", position: "M", energy: 7 },
            { key: "baros", name: "Baros", position: "A", energy: 8 },
        ]
    },
    {
        id: "newcastle",
        name: "Newcastle",
        jersey: {
            "home-kit": ["#252525", "#f4f4f4"],
            "away-kit": ["#f4f4f4", "#17143e"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "given", name: "Given", position: "Q", energy: 7 },
            { key: "griffin", name: "Griffin", position: "D", energy: 6 },
            { key: "dabizas", name: "Dabizas", position: "D", energy: 6 },
            { key: "obrien", name: "OBrien", position: "D", energy: 7 },
            { key: "distin", name: "Distin", position: "D", energy: 6 },
            { key: "solano", name: "Solano", position: "M", energy: 8 },
            { key: "speed", name: "Speed", position: "M", energy: 7 },
            { key: "dyer", name: "Dyer", position: "M", energy: 7 },
            { key: "robert", name: "Robert", position: "M", energy: 7 },
            { key: "shearer", name: "Shearer", position: "A", energy: 8 },
            { key: "bellamy", name: "Bellamy", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "harper", name: "Harper", position: "Q", energy: 6 },
            { key: "ahughes", name: "A Hughes", position: "D", energy: 5 },
            { key: "cacuna", name: "Acuna C ", position: "M", energy: 8 },
            { key: "lualua", name: "Lua Lua", position: "A", energy: 5 },
            { key: "marcelino", name: "Marcelino", position: "D", energy: 6 },
        ]
    },
    {
        id: "barcelona",
        name: "Barcelona",
        jersey: {
            "home-kit": ["#142448", "#f4f4f4"],
            "away-kit": ["#c9aa20", "#142448"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "bonano", name: "Bonano", position: "Q", energy: 7 },
            { key: "reizeger", name: "Reiziger", position: "D", energy: 7 },
            { key: "puyol", name: "Puyol", position: "D", energy: 7 },
            { key: "fdeboer", name: "De Boer F", position: "D", energy: 8 },
            { key: "sergi", name: "Sergi", position: "D", energy: 6 },
            { key: "cocu", name: "Cocu", position: "M", energy: 7 },
            { key: "xavi", name: "Xavi", position: "M", energy: 7 },
            { key: "luisenrique", name: "Luis Enrique", position: "M", energy: 7 },
            { key: "overmars", name: "Overmars", position: "A", energy: 8 },
            { key: "kluivert", name: "Kluivert", position: "A", energy: 9 },
            { key: "rivaldo", name: "Rivaldo", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "reina", name: "Reina", position: "Q", energy: 6 },
            { key: "abelardo", name: "Abelardo", position: "D", energy: 7 },
            { key: "rochemback", name: "Rochemback", position: "M", energy: 6 },
            { key: "saviola", name: "Saviola", position: "A", energy: 8 },
            { key: "geovanni", name: "Geovanni", position: "A", energy: 6 },
        ]
    },
    {
        id: "realmadrid",
        name: "Real Madrid",
        jersey: {
            "home-kit": ["#ececec", "#181818"],
            "away-kit": ["#141b3e", "#ececec"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "casillas", name: "Casillas", position: "Q", energy: 8 },
            { key: "salgado", name: "Salgado", position: "D", energy: 7 },
            { key: "hierro", name: "Hierro", position: "D", energy: 9 },
            { key: "helguera", name: "Helguera", position: "D", energy: 7 },
            { key: "rcarlos", name: "R Carlos", position: "D", energy: 9 },
            { key: "figo", name: "Figo", position: "M", energy: 9 },
            { key: "makelele", name: "Makelele", position: "M", energy: 7 },
            { key: "zidane", name: "Zidane", position: "M", energy: 9 },
            { key: "mcmanaman", name: "McManaman", position: "M", energy: 7 },
            { key: "raul", name: "Raul", position: "A", energy: 9 },
            { key: "morientes", name: "Morientes", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "cesarsanchez", name: "Sanchez C", position: "Q", energy: 6 },
            { key: "ivancampo", name: "Campo I", position: "D", energy: 6 },
            { key: "solari", name: "Solari", position: "M", energy: 7 },
            { key: "guti", name: "Guti", position: "M", energy: 7 },
            { key: "savio", name: "Savio", position: "A", energy: 6 },
        ]
    },
    {
        id: "valencia",
        name: "Valencia",
        jersey: {
            "home-kit": ["#ececec", "#252525"],
            "away-kit": ["#c46e23", "#252525"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "canizares", name: "Canizares", position: "Q", energy: 8 },
            { key: "currotorres", name: "Curro Torres", position: "D", energy: 6 },
            { key: "ayala", name: "Ayala", position: "D", energy: 8 },
            { key: "pellegrino", name: "Pellegrino", position: "D", energy: 7 },
            { key: "carboni", name: "Carboni", position: "D", energy: 6 },
            { key: "rufete", name: "Rufete", position: "M", energy: 6 },
            { key: "albelda", name: "Albelda", position: "M", energy: 6 },
            { key: "baraja", name: "Ruben Baraja", position: "M", energy: 6 },
            { key: "kilygonzalez", name: "Gonzalez K", position: "M", energy: 8 },
            { key: "aimar", name: "Aimar", position: "A", energy: 8 },
            { key: "salva", name: "Salva", position: "A", energy: 6 },
        ],
        substitutes: [
            { key: "palop", name: "Palop", position: "Q", energy: 5 },
            { key: "marchena", name: "Marchena", position: "D", energy: 6 },
            { key: "angloma", name: "Angloma", position: "D", energy: 5 },
            { key: "vicente", name: "Vicente", position: "M", energy: 6 },
            { key: "carew", name: "Carew", position: "A", energy: 8 },
        ]
    },
    {
        id: "deportivo",
        name: "Deportivo L C",
        jersey: {
            "home-kit": ["#455e84", "#ececec"],
            "away-kit": ["#ececec", "#455e84"]
        },
        strategy: "4-2-3-1",
        lineup: [
            { key: "molina", name: "Molina", position: "Q", energy: 6 },
            { key: "manuelpablo", name: "Manuel Pablo", position: "D", energy: 6 },
            { key: "naybet", name: "Naybet", position: "D", energy: 8 },
            { key: "donato", name: "Donato", position: "D", energy: 6 },
            { key: "romero", name: "Romero", position: "D", energy: 6 },
            { key: "maurosilva", name: "Silva M", position: "M", energy: 8 },
            { key: "sergiogonzalez", name: "Gonzalez S", position: "M", energy: 6 },
            { key: "fran", name: "Fran", position: "M", energy: 5 },
            { key: "victor", name: "Victor", position: "M", energy: 6 },
            { key: "valeron", name: "Valeron", position: "A", energy: 7 },
            { key: "diegotristan", name: "Tristan", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "danimallo", name: "Dani Mallo", position: "Q", energy: 5 },
            { key: "capdevila", name: "Capdevila", position: "D", energy: 7 },
            { key: "scaloni", name: "Scaloni", position: "D", energy: 7 },
            { key: "djalminha", name: "Djalminha", position: "M", energy: 6 },
            { key: "makaay", name: "Makaay", position: "A", energy: 8 },
        ]
    },
    {
        id: "monaco",
        name: "Monaco",
        jersey: {
            "home-kit": ["#7d1f2c", "#ececec"],
            "away-kit": ["#282253", "#cfaf12"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "porato", name: "Porato", position: "Q", energy: 6 },
            { key: "rodriguez", name: "Rodriguez", position: "D", energy: 7 },
            { key: "marquez", name: "Marquez", position: "D", energy: 8 },
            { key: "pierrefanfan", name: "Fanfan", position: "D", energy: 6 },
            { key: "abidal", name: "Abidal", position: "D", energy: 7 },
            { key: "giuly", name: "Giuly", position: "M", energy: 8 },
            { key: "bernardi", name: "Bernardi", position: "M", energy: 6 },
            { key: "jugovic", name: "Jugovic", position: "M", energy: 6 },
            { key: "gallardo", name: "Gallardo", position: "M", energy: 8 },
            { key: "prso", name: "Prso", position: "A", energy: 8 },
            { key: "nonda", name: "Nonda", position: "A", energy: 6 },
        ],
        substitutes: [
            { key: "roma", name: "Roma", position: "Q", energy: 6 },
            { key: "irles", name: "Irles", position: "D", energy: 5 },
            { key: "farnerud", name: "Farnerud", position: "M", energy: 6 },
            { key: "bierhoff", name: "Bierhoff", position: "A", energy: 8 },
            { key: "scamara", name: "Camara S", position: "A", energy: 6 },
        ]
    },
    // LLegué hasta acá
    {
        id: "marseille",
        name: "Marseille",
        jersey: {
            "home-kit": ["#ffffff", "#1e4b91"],
            "away-kit": ["#1e4b91", "#ffffff"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "runje", name: "Runje", position: "Q", energy: 7 },
            { key: "yobo", name: "Yobo", position: "D", energy: 8 },
            { key: "vanbuyten", name: "Van Buyten", position: "D", energy: 8 },
            { key: "leboeuf", name: "Leboeuf", position: "D", energy: 8 },
            { key: "dossantos", name: "Dos Santos", position: "D", energy: 7 },
            { key: "hemdani", name: "Hemdani", position: "M", energy: 7 },
            { key: "swierczewski", name: "Swierczewski", position: "M", energy: 7 },
            { key: "dalmat", name: "Dalmat", position: "M", energy: 8 },
            { key: "belmadi", name: "Belmadi", position: "M", energy: 7 },
            { key: "bakayoko", name: "Bakayoko", position: "A", energy: 8 },
            { key: "fernandao", name: "Fernandao", position: "A", energy: 7 },
        ],
        substitutes: [
            { key: "gregorini", name: "Gregorini", position: "Q", energy: 6 },
            { key: "tuzzio", name: "Tuzzio", position: "D", energy: 7 },
            { key: "olembe", name: "Olembe", position: "M", energy: 7 },
            { key: "delfim", name: "Delfim", position: "M", energy: 6 },
            { key: "adriano", name: "Adriano", position: "A", energy: 7 },
        ]
    },
    {
        id: "psg",
        name: "Paris Saint G",
        jersey: {
            "home-kit": ["#153b82", "#e52b36"],
            "away-kit": ["#ffffff", "#153b82"]
        },
        strategy: "4-2-3-1",
        lineup: [
            { key: "letizi", name: "Letizi", position: "Q", energy: 7 },
            { key: "cristobal", name: "Cristobal", position: "D", energy: 7 },
            { key: "pochettino", name: "Pochettino", position: "D", energy: 8 },
            { key: "heinze", name: "Heinze", position: "D", energy: 8 },
            { key: "elkarkouri", name: "El Karkouri", position: "D", energy: 7 },
            { key: "arteta", name: "Arteta", position: "M", energy: 7 },
            { key: "jleroy", name: "J Leroy", position: "M", energy: 7 },
            { key: "okocha", name: "Okocha", position: "M", energy: 9 },
            { key: "ronaldinho", name: "Ronaldinho", position: "A", energy: 9 },
            { key: "aloisio", name: "Aloisio", position: "A", energy: 8 },
            { key: "fiorese", name: "Fiorese", position: "A", energy: 7 },
        ],
        substitutes: [
            { key: "alonzo", name: "Jerome Alonzo", position: "Q", energy: 6 },
            { key: "dehu", name: "Dehu", position: "D", energy: 7 },
            { key: "mendy", name: "Mendy", position: "D", energy: 6 },
            { key: "hugoleal", name: "Hugo Leal", position: "M", energy: 7 },
            { key: "diawara", name: "Diawara", position: "A", energy: 6 },
        ]
    },
    {
        id: "ajax",
        name: "Ajax",
        jersey: {
            "home-kit": ["#ffffff", "#d71920"],
            "away-kit": ["#d71920", "#ffffff"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "stekelenburg", name: "Stekelenburg", position: "Q", energy: 7 },
            { key: "trabelsi", name: "H Trabelsi", position: "D", energy: 8 },
            { key: "chivu", name: "Chivu", position: "D", energy: 8 },
            { key: "bergdolmo", name: "Bergdolmo", position: "D", energy: 7 },
            { key: "maxwell", name: "Maxwell", position: "D", energy: 8 },
            { key: "galasek", name: "Galasek", position: "M", energy: 8 },
            { key: "vandervaart", name: "Van Der Vaart", position: "M", energy: 8 },
            { key: "vanhalst", name: "Van Halst", position: "M", energy: 7 },
            { key: "vandermeyde", name: "Van Der Meyde", position: "A", energy: 8 },
            { key: "ibrahimovic", name: "Ibrahimovic", position: "A", energy: 9 },
            { key: "mido", name: "Mido", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "didulica", name: "Didulica", position: "Q", energy: 7 },
            { key: "heitinga", name: "Heitinga", position: "D", energy: 7 },
            { key: "pienaar", name: "Pienaar", position: "M", energy: 7 },
            { key: "wamberto", name: "Wamberto", position: "A", energy: 7 },
            { key: "machlas", name: "Machlas", position: "A", energy: 7 },
        ]
    },
    {
        id: "feyenoord",
        name: "Feyenoord",
        jersey: {
            "home-kit": ["#e32636", "#ffffff"],
            "away-kit": ["#ffffff", "#111111"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "zoetebier", name: "Zoetebier", position: "Q", energy: 7 },
            { key: "emerton", name: "Emerton", position: "D", energy: 8 },
            { key: "vanwonderen", name: "Van Wonderen", position: "D", energy: 8 },
            { key: "paauwe", name: "Paauwe", position: "D", energy: 7 },
            { key: "rzasa", name: "Rzasa", position: "D", energy: 7 },
            { key: "ono", name: "Ono", position: "M", energy: 8 },
            { key: "bosvelt", name: "Bosvelt", position: "M", energy: 8 },
            { key: "tomasson", name: "Tomasson", position: "M", energy: 8 },
            { key: "leonardo", name: "Leonardo", position: "M", energy: 7 },
            { key: "vanhooijdonk", name: "Van Hooijdonk", position: "A", energy: 9 },
            { key: "kalou", name: "Kalou", position: "A", energy: 7 },
        ],
        substitutes: [
            { key: "timmer", name: "Timmer", position: "Q", energy: 7 },
            { key: "vangobbel", name: "Van Gobbel", position: "D", energy: 7 },
            { key: "gyan", name: "Gyan", position: "M", energy: 7 },
            { key: "elmander", name: "Elmander", position: "A", energy: 7 },
            { key: "vanpersie", name: "Van Persie", position: "A", energy: 8 },
        ]
    },
    {
        id: "psv",
        name: "PSV Eindhoven",
        jersey: {
            "home-kit": ["#e32636", "#ffffff"],
            "away-kit": ["#ffffff", "#e32636"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "waterreus", name: "Waterreus", position: "Q", energy: 8 },
            { key: "bogelund", name: "Bogelund", position: "D", energy: 7 },
            { key: "hofland", name: "Hofland", position: "D", energy: 8 },
                        { key: "nikiforov", name: "Nikiforov", position: "D", energy: 7 },
            { key: "bouma", name: "Bouma", position: "D", energy: 8 },
            { key: "rommedahl", name: "Rommedahl", position: "M", energy: 8 },
            { key: "vanbommel", name: "Van Bommel", position: "M", energy: 9 },
            { key: "vogel", name: "Vogel", position: "M", energy: 8 },
            { key: "ramzi", name: "Ramzi", position: "M", energy: 7 },
            { key: "kezman", name: "Kezman", position: "A", energy: 9 },
            { key: "vennegoor", name: "Vennegoor", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "lodewijks", name: "Lodewijks", position: "Q", energy: 7 },
            { key: "ooijer", name: "Ooijer", position: "D", energy: 7 },
            { key: "heintze", name: "Heintze", position: "D", energy: 7 },
            { key: "eaddo", name: "E Addo", position: "M", energy: 7 },
            { key: "bruggink", name: "Bruggink", position: "A", energy: 7 },
        ]
    },
    {
        id: "inter",
        name: "Inter Milan",
        jersey: {
            "home-kit": ["#111111", "#1d4d9a"],
            "away-kit": ["#ffffff", "#1d4d9a"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "toldo", name: "Toldo", position: "Q", energy: 9 },
            { key: "jzanetti", name: "J Zanetti", position: "D", energy: 9 },
            { key: "icordoba", name: "I Cordoba", position: "D", energy: 9 },
            { key: "materazzi", name: "Materazzi", position: "D", energy: 8 },
            { key: "gresko", name: "Gresko", position: "D", energy: 7 },
            { key: "sconceicao", name: "S Conceicao", position: "M", energy: 8 },
            { key: "czanetti", name: "C Zanetti", position: "M", energy: 7 },
            { key: "dibiagio", name: "Di Biagio", position: "M", energy: 8 },
            { key: "seedorf", name: "Seedorf", position: "M", energy: 9 },
            { key: "recoba", name: "Recoba", position: "A", energy: 9 },
            { key: "vieri", name: "Vieri", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "fontana", name: "Fontana", position: "Q", energy: 7 },
            { key: "dsimic", name: "D Simic", position: "D", energy: 7 },
            { key: "emre", name: "Belozoglu Emre", position: "M", energy: 8 },
            { key: "ronaldo", name: "Ronaldo", position: "A", energy: 9 },
            { key: "kallon", name: "Kallon", position: "A", energy: 7 },
        ]
    },
    {
        id: "juventus",
        name: "Juventus",
        jersey: {
            "home-kit": ["#ffffff", "#111111"],
            "away-kit": ["#111111", "#ffffff"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "buffon", name: "Buffon", position: "Q", energy: 9 },
            { key: "thuram", name: "Thuram", position: "D", energy: 9 },
            { key: "ferrara", name: "Ferrara", position: "D", energy: 8 },
            { key: "montero", name: "Montero", position: "D", energy: 8 },
            { key: "pessotto", name: "Pessotto", position: "D", energy: 7 },
            { key: "zambrotta", name: "Zambrotta", position: "M", energy: 9 },
            { key: "davids", name: "Davids", position: "M", energy: 9 },
            { key: "tacchinardi", name: "Tacchinardi", position: "M", energy: 8 },
            { key: "nedved", name: "Nedved", position: "M", energy: 9 },
            { key: "delpiero", name: "Del Piero", position: "A", energy: 9 },
            { key: "trezeguet", name: "Trezeguet", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "carini", name: "Carini", position: "Q", energy: 7 },
            { key: "iuliano", name: "Iuliano", position: "D", energy: 7 },
            { key: "tudor", name: "Tudor", position: "D", energy: 8 },
            { key: "maresca", name: "Maresca", position: "M", energy: 7 },
            { key: "salas", name: "Salas", position: "A", energy: 8 },
        ]
    },
    {
        id: "milan",
        name: "AC Milan",
        jersey: {
            "home-kit": ["#d71920", "#111111"],
            "away-kit": ["#ffffff", "#d71920"]
        },
        strategy: "4-3-1-2",
        lineup: [
            { key: "abbiati", name: "Abbiati", position: "Q", energy: 8 },
            { key: "helveg", name: "Helveg", position: "D", energy: 7 },
            { key: "roquejunior", name: "Roque Junior", position: "D", energy: 8 },
            { key: "maldini", name: "Maldini", position: "D", energy: 9 },
            { key: "kaladze", name: "Kaladze", position: "D", energy: 8 },
            { key: "gattuso", name: "Gattuso", position: "M", energy: 9 },
            { key: "albertini", name: "Albertini", position: "M", energy: 8 },
            { key: "pirlo", name: "Pirlo", position: "M", energy: 9 },
            { key: "ruicosta", name: "Rui Costa", position: "M", energy: 9 },
            { key: "shevchenko", name: "Shevchenko", position: "A", energy: 9 },
            { key: "finzaghi", name: "F Inzaghi", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "srossi", name: "S Rossi", position: "Q", energy: 7 },
            { key: "costacurta", name: "Costacurta", position: "D", energy: 8 },
            { key: "ambrosini", name: "Ambrosini", position: "M", energy: 8 },
            { key: "serginho", name: "Serginho", position: "M", energy: 8 },
            { key: "javimoreno", name: "Javi Moreno", position: "A", energy: 7 },
        ]
    },
    {
        id: "lazio",
        name: "Lazio",
        jersey: {
            "home-kit": ["#7a9fd2", "#ffffff"],
            "away-kit": ["#ffffff", "#7a9fd2"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "peruzzi", name: "Peruzzi", position: "Q", energy: 9 },
            { key: "pancaro", name: "Pancaro", position: "D", energy: 7 },
            { key: "nesta", name: "Nesta", position: "D", energy: 9 },
            { key: "couto", name: "Couto", position: "D", energy: 8 },
            { key: "favalli", name: "Favalli", position: "D", energy: 8 },
            { key: "dstankovic", name: "D Stankovic", position: "M", energy: 9 },
            { key: "simeone", name: "Simeone", position: "M", energy: 8 },
            { key: "liverani", name: "Liverani", position: "M", energy: 8 },
            { key: "fiore", name: "Fiore", position: "M", energy: 8 },
            { key: "crespo", name: "Crespo", position: "A", energy: 9 },
            { key: "claudiolopez", name: "Claudio Lopez", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "marchegiani", name: "Marchegiani", position: "Q", energy: 8 },
            { key: "stam", name: "Stam", position: "D", energy: 9 },
            { key: "mihajlovic", name: "Mihajlovic", position: "D", energy: 8 },
            { key: "mendieta", name: "Mendieta", position: "M", energy: 8 },
            { key: "sinzaghi", name: "S Inzaghi", position: "A", energy: 8 },
        ]
    },
    {
        id: "roma",
        name: "AS Roma",
        jersey: {
            "home-kit": ["#8b1e2d", "#f0a52b"],
            "away-kit": ["#ffffff", "#8b1e2d"]
        },
        strategy: "3-4-1-2",
        lineup: [
            { key: "pelizzoli", name: "Pelizzoli", position: "Q", energy: 7 },
            { key: "cafu", name: "Cafu", position: "D", energy: 9 },
            { key: "samuel", name: "Samuel", position: "D", energy: 9 },
            { key: "zebina", name: "Zebina", position: "D", energy: 8 },
            { key: "candela", name: "Candela", position: "M", energy: 8 },
            { key: "emerson", name: "Emerson", position: "M", energy: 9 },
            { key: "tommasi", name: "Tommasi", position: "M", energy: 8 },
            { key: "lima", name: "Lima", position: "M", energy: 7 },
            { key: "totti", name: "Totti", position: "A", energy: 9 },
            { key: "montella", name: "Montella", position: "A", energy: 9 },
            { key: "batistuta", name: "Batistuta", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "antonioli", name: "Antonioli", position: "Q", energy: 8 },
            { key: "aldair", name: "Aldair", position: "D", energy: 8 },
            { key: "zago", name: "Zago", position: "D", energy: 8 },
            { key: "delvecchio", name: "Delvecchio", position: "A", energy: 8 },
            { key: "cassano", name: "A Cassano", position: "A", energy: 8 },
        ]
    },
    {
        id: "dortmund",
        name: "B Dortmund",
        jersey: {
            "home-kit": ["#f4df00", "#111111"],
            "away-kit": ["#111111", "#f4df00"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "lehmann", name: "Lehmann", position: "Q", energy: 8 },
            { key: "evanilson", name: "Evanilson", position: "D", energy: 7 },
            { key: "kohler", name: "Kohler", position: "D", energy: 8 },
            { key: "worns", name: "Worns", position: "D", energy: 8 },
            { key: "dede", name: "Dede", position: "D", energy: 8 },
            { key: "rosicky", name: "Rosicky", position: "M", energy: 9 },
            { key: "kehl", name: "Kehl", position: "M", energy: 8 },
            { key: "ricken", name: "Ricken", position: "M", energy: 8 },
            { key: "heinrich", name: "Heinrich", position: "M", energy: 7 },
            { key: "koller", name: "Koller", position: "A", energy: 9 },
            { key: "amoroso", name: "Amoroso", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "ratajczak", name: "Ratajczak", position: "Q", energy: 6 },
            { key: "metzelder", name: "Metzelder", position: "D", energy: 8 },
            { key: "oliseh", name: "Oliseh", position: "M", energy: 7 },
            { key: "oaddo", name: "O Addo", position: "M", energy: 7 },
            { key: "bobic", name: "Bobic", position: "A", energy: 8 },
        ]
    },
    {
        id: "bayern",
        name: "B Munich",
        jersey: {
            "home-kit": ["#d71920", "#ffffff"],
            "away-kit": ["#ffffff", "#d71920"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "kahn", name: "Kahn", position: "Q", energy: 9 },
            { key: "sagnol", name: "Sagnol", position: "D", energy: 8 },
            { key: "kuffour", name: "Kuffour", position: "D", energy: 8 },
            { key: "linke", name: "Linke", position: "D", energy: 8 },
            { key: "lizarazu", name: "Lizarazu", position: "D", energy: 9 },
            { key: "salihamidzic", name: "Salihamidzic", position: "M", energy: 8 },
            { key: "jeremies", name: "Jeremies", position: "M", energy: 8 },
            { key: "effenberg", name: "Effenberg", position: "M", energy: 9 },
            { key: "scholl", name: "Scholl", position: "M", energy: 9 },
            { key: "elber", name: "Elber", position: "A", energy: 9 },
            { key: "cpizarro", name: "C Pizarro", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "dreher", name: "Dreher", position: "Q", energy: 7 },
            { key: "rkovac", name: "R Kovac", position: "D", energy: 7 },
            { key: "hargreaves", name: "Hargreaves", position: "M", energy: 8 },
            { key: "santacruz", name: "Santa Cruz", position: "A", energy: 8 },
            { key: "jancker", name: "Jancker", position: "A", energy: 8 },
        ]
    },
];