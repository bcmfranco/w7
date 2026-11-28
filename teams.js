// teams.js
window.gameTeams = [
        {
            id: "argentina",
            name: "Argentina",
            region: "america1",
            jersey: {
                "home-kit": ["hsl(209, 40%, 74%)", "hsl(0, 0%, 21%)"],
                "away-kit": ["hsl(236, 42%, 20%)", "hsl(0, 0%, 90%)"]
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
            name: "Brazil",
            region: "america1",
            jersey: {
                "home-kit": ["hsl(62, 69%, 50%)", "hsl(123, 42%, 19%)"],
                "away-kit": ["hsl(224, 54%, 24%)", "hsl(0, 0%, 97%)"]
            },
            strategy: "4-3-3",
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
        name: "England",
        region: "europa1",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(224, 43%, 22%)"],
            "away-kit": ["hsl(354, 68%, 47%)", "hsl(0, 0%, 96%)"]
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
        name: "France",
        region: "europa1",
        jersey: {
            "home-kit": ["hsl(226, 61%, 35%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 50%, 24%)"]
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
        name: "Italy",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(220, 52%, 34%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(220, 52%, 34%)"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "buffon", name: "Buffon", position: "Q", energy: 9 },
            { key: "cannavaro", name: "Cannavaro", position: "D", energy: 9 },
            { key: "nesta", name: "Nesta", position: "D", energy: 9 },
            { key: "maldini", name: "Maldini", position: "D", energy: 9 },
            { key: "zambrotta", name: "Zambrotta", position: "M", energy: 7 },
            { key: "gattuso", name: "Gattuso", position: "M", energy: 7 },
            { key: "dibiagio", name: "Di Biagio", position: "M", energy: 7 },
            { key: "tommasi", name: "Tommasi", position: "M", energy: 7 },
            { key: "totti", name: "Totti", position: "M", energy: 9 },
            { key: "vieri", name: "Vieri", position: "A", energy: 9 },
            { key: "delpiero", name: "Del Piero", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "toldo", name: "Toldo", position: "Q", energy: 8 },
            { key: "materazzi", name: "Materazzi", position: "D", energy: 8 },
            { key: "panucci", name: "Panucci", position: "D", energy: 6 },
            { key: "perrotta", name: "Perrotta", position: "M", energy: 6 },
            { key: "inzaghi", name: "Inzaghi", position: "A", energy: 8 }
        ]
    },
    {
        id: "alemania",
        name: "Germany",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 13%)"],
            "away-kit": ["hsl(113, 38%, 19%)", "hsl(0, 0%, 96%)"]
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
            { key: "rehmer", name: "Rehmer", position: "D", energy: 6 },
            { key: "kehl", name: "Kehl", position: "D", energy: 6 },
            { key: "ziege", name: "Ziege", position: "M", energy: 7 },
            { key: "jancker", name: "Jancker", position: "A", energy: 8 }
        ]
    },
    {
        id: "ecuador",
        name: "Ecuador",
        region: "america1",
        jersey: {
            "home-kit": ["hsl(50, 66%, 41%)", "hsl(222, 37%, 23%)"],
            "away-kit": ["hsl(222, 37%, 23%)", "hsl(0, 0%, 96%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "cevallos", name: "Cevallos", position: "Q", energy: 7 },
            { key: "delacruz", name: "De la Cruz", position: "D", energy: 8 },
            { key: "hurtado", name: "Hurtado", position: "D", energy: 8 },
            { key: "espinoza", name: "Espinoza", position: "D", energy: 6 },
            { key: "reasco", name: "Reasco", position: "D", energy: 6 },
            { key: "mendeze", name: "Mendez E", position: "M", energy: 5 },
            { key: "tenorioe", name: "Tenorio E", position: "M", energy: 7 },
            { key: "chala", name: "Chala", position: "M", energy: 6 },
            { key: "aguinaga", name: "Aguinaga", position: "M", energy: 9 },
            { key: "delgadoa", name: "Delgado A", position: "A", energy: 8 },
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
        region: "africa",
        jersey: {
            "home-kit": ["hsl(146, 41%, 19%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 23%)"]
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
        name: "Spain",
        region: "europa1",
        jersey: {
            "home-kit": ["hsl(0, 51%, 40%)", "hsl(57, 58%, 42%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 51%, 40%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "casillas", name: "Casillas", position: "Q", energy: 8 },
            { key: "salgado", name: "Salgado", position: "D", energy: 7 },
            { key: "puyol", name: "Puyol", position: "D", energy: 7 },
            { key: "hierro", name: "Hierro", position: "D", energy: 9 },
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
            { key: "helguera", name: "Helguera", position: "D", energy: 7 },
            { key: "albelda", name: "Albelda", position: "M", energy: 6 },
            { key: "luque", name: "Luque", position: "A", energy: 7 },
            { key: "tristan", name: "Tristan", position: "A", energy: 8 }
        ]
    },
    {
        id: "portugal",
        name: "Portugal",
        region: "europa1",
        jersey: {
            "home-kit": ["hsl(0, 44%, 20%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(240, 60%, 17%)"]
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
        region: "america2",
        jersey: {
            "home-kit": ["hsl(153, 55%, 18%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(350, 87%, 24%)"]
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
        name: "Japan",
        region: "asia",
        jersey: {
            "home-kit": ["hsl(222, 44%, 18%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 79%)", "hsl(222, 44%, 18%)"]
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
        name: "South Korea",
        region: "asia",
        jersey: {
            "home-kit": ["hsl(351, 74%, 42%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(227, 33%, 39%)", "hsl(0, 0%, 96%)"]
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
        name: "USA",
        region: "america2",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 67%, 23%)"],
            "away-kit": ["hsl(218, 46%, 15%)", "hsl(0, 0%, 96%)"]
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
        name: "Turkey",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(351, 55%, 28%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(351, 55%, 28%)"]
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
        region: "africa",
        jersey: {
            "home-kit": ["hsl(147, 24%, 18%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 71%, 30%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "tonysylva", name: "Sylva T", position: "Q", energy: 7 },
            { key: "coly", name: "Coly", position: "D", energy: 6 },
            { key: "diatta", name: "Diatta", position: "D", energy: 6 },
            { key: "papediallo", name: "Diop P M", position: "D", energy: 5 },
            { key: "omardaf", name: "Daf", position: "D", energy: 6 },
            { key: "alioucisse", name: "Cisse A", position: "M", energy: 6 },
            { key: "papabouba", name: "Diop P B", position: "M", energy: 8 },
            { key: "fadiga", name: "Fadiga", position: "M", energy: 8 },
            { key: "salifdiao", name: "Diao S", position: "M", energy: 6 },
            { key: "diouf", name: "Diouf", position: "A", energy: 9 },
            { key: "henricamara", name: "Camara H", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "diouf2", name: "Diallo O", position: "Q", energy: 5 },
            { key: "lameck", name: "Diatta L", position: "D", energy: 6 },
            { key: "bocande", name: "Bocande", position: "M", energy: 5 },
            { key: "ndoye", name: "Ndiaye", position: "M", energy: 6 },
            { key: "souleycamara", name: "Camara S", position: "A", energy: 6 }
        ]
    },
        {
        id: "holanda",
        name: "Netherlands",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(27, 100%, 30%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(219, 43%, 17%)"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "vandersar", name: "Van der Sar", position: "Q", energy: 8 },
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
        region: "america1",
        jersey: {
            "home-kit": ["hsl(202, 8%, 54%)", "hsl(0, 0%, 20%)"],
            "away-kit": ["hsl(0, 73%, 41%)", "hsl(0, 0%, 94%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "carini", name: "Carini", position: "Q", energy: 7 },
            { key: "mendezg", name: "Mendez G", position: "D", energy: 6 },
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
        region: "america1",
        jersey: {
            "home-kit": ["hsl(351, 59%, 28%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(220, 41%, 19%)"]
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
        name: "Croatia",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 80%, 26%)"],
            "away-kit": ["hsl(219, 36%, 18%)", "hsl(0, 0%, 96%)"]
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
            { key: "rapaic", name: "Rapaic", position: "M", energy: 7 },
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
        name: "Denmark",
        region: "europa1",
        jersey: {
            "home-kit": ["hsl(351, 68%, 33%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(351, 68%, 33%)"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "sorensen", name: "Sorensen", position: "Q", energy: 7 },
            { key: "helveg", name: "Helveg", position: "D", energy: 7 },
            { key: "henriksen", name: "Henriksen", position: "D", energy: 6 },
            { key: "laursen", name: "Laursen", position: "D", energy: 6 },
            { key: "niclasjensen", name: "Jensen N", position: "D", energy: 6 },
            { key: "gravesen", name: "Gravesen", position: "M", energy: 8 },
            { key: "tomasson", name: "Tomasson", position: "M", energy: 9 },
            { key: "rommedahl", name: "Rommedahl", position: "M", energy: 8 },
            { key: "jorgensen", name: "Jorgensen", position: "A", energy: 7 },
            { key: "sand", name: "Sand E", position: "A", energy: 7 },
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
        name: "Sweden",
        region: "europa1",
        jersey: {
            "home-kit": ["hsl(50, 91%, 54%)", "hsl(219, 64%, 26%)"],
            "away-kit": ["hsl(219, 64%, 26%)", "hsl(50, 91%, 54%)"]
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
        name: "Cameroon",
        region: "africa",
        jersey: {
            "home-kit": ["hsl(147, 46%, 14%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(40, 73%, 41%)", "hsl(0, 65%, 17%)"]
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
        name: "South Africa",
        region: "africa",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(148, 47%, 14%)"],
            "away-kit": ["hsl(46, 61%, 45%)", "hsl(0, 0%, 18%)"]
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
        region: "america2",
        jersey: {
            "home-kit": ["hsl(351, 79%, 47%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(230, 42%, 17%)"]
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
        region: "asia",
        jersey: {
            "home-kit": ["hsl(351, 62%, 35%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(38, 95%, 16%)", "hsl(0, 0%, 96%)"]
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
        name: "Slovenia",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(120, 29%, 16%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(219, 44%, 17%)", "hsl(0, 0%, 96%)"]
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
        name: "Tunisia",
        region: "africa",
        jersey: {
            "home-kit": ["hsl(351, 79%, 47%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(351, 79%, 47%)"]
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
        name: "Saudi Arabia",
        region: "asia",
        jersey: {
            "home-kit": ["hsl(147, 71%, 30%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(147, 71%, 30%)"]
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
        name: "Belgium",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(351, 79%, 47%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 13%)", "hsl(0, 0%, 96%)"]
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
        name: "Russia",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(253, 61%, 16%)"],
            "away-kit": ["hsl(351, 73%, 19%)", "hsl(0, 0%, 96%)"]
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
        name: "Poland",
        region: "europa2",
        jersey: {
            "home-kit": ["hsl(0, 0%, 96%)", "hsl(351, 79%, 47%)"],
            "away-kit": ["hsl(351, 79%, 47%)", "hsl(0, 0%, 96%)"]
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
    name: "Ireland",
    region: "europa1",
    jersey: {
        "home-kit": ["hsl(147, 36%, 17%)", "hsl(0, 0%, 89%)"],
        "away-kit": ["hsl(35, 70%, 26%)", "hsl(0, 0%, 15%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "given", name: "Given", position: "Q", energy: 7 },
        { key: "carr", name: "Carr", position: "D", energy: 6 },
        { key: "breen", name: "Breen", position: "D", energy: 7 },
        { key: "cunninghamd", name: "Cunningham D", position: "D", energy: 6 },
        { key: "harte", name: "Harte", position: "D", energy: 7 },
        { key: "holland", name: "Holland", position: "M", energy: 8 },
        { key: "kilbane", name: "Kilbane", position: "M", energy: 7 },
        { key: "roykeane", name: "Keane Ry", position: "M", energy: 8 },
        { key: "duff", name: "Duff", position: "M", energy: 6 },
        { key: "robbiekeane", name: "Keane Rb", position: "A", energy: 8 },
        { key: "quinn", name: "Quinn", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "kiely", name: "Kiely", position: "Q", energy: 6 },
        { key: "staunton", name: "Staunton", position: "D", energy: 5 },
        { key: "kennedy", name: "Kennedy", position: "M", energy: 6 },
        { key: "mcateer", name: "McAteer", position: "M", energy: 7 },
        { key: "morrison", name: "Morrison", position: "A", energy: 6 }
    ]
},

{
    id: "chile",
    name: "Chile",
    region: "america1",
    jersey: {
        "home-kit": ["hsl(358, 81%, 29%)", "hsl(0, 0%, 92%)"],
        "away-kit": ["hsl(0, 0%, 92%)", "hsl(217, 57%, 22%)"]
    },
    strategy: "3-5-2",
    lineup: [
        { key: "tapia", name: "Tapia", position: "Q", energy: 7 },
        { key: "margass", name: "Margas", position: "D", energy: 7 },
        { key: "pizarron", name: "Pizarro M", position: "D", energy: 6 },
        { key: "fuentes", name: "Fuentes", position: "D", energy: 6 },
        { key: "acunad", name: "Acuna D", position: "M", energy: 6 },
        { key: "maldonado", name: "Maldonado", position: "M", energy: 6 },
        { key: "sierra", name: "Sierra", position: "M", energy: 7 },
        { key: "tello", name: "Tello", position: "M", energy: 7 },
        { key: "gonzalez", name: "Gonzalez S", position: "M", energy: 8 },
        { key: "salas", name: "Salas", position: "A", energy: 8 },
        { key: "zamorano", name: "Zamorano", position: "A", energy: 9 }
    ],
    substitutes: [
        { key: "vargasj", name: "Vargas J", position: "Q", energy: 6 },
        { key: "contreras", name: "Contreras", position: "D", energy: 6 },
        { key: "rojasf", name: "Rojas F", position: "M", energy: 6 },
        { key: "navia", name: "Navia", position: "A", energy: 6 },
        { key: "pinilla", name: "Pinilla", position: "A", energy: 7 }
    ]
},
{
    id: "trinidadtobago",
    name: "Trinidad & T",
    region: "america2",
    jersey: {
        "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 7%)"],
        "away-kit": ["hsl(0, 64%, 19%)", "hsl(0, 0%, 69%)"]
    },
    strategy: "3-5-2",
    lineup: [
        { key: "hislop", name: "Hislop", position: "Q", energy: 6 },
        { key: "saunders", name: "Saunders", position: "D", energy: 5 },
        { key: "andrews", name: "Andrews S", position: "D", energy: 6 },
        { key: "averyjohn", name: "John A", position: "D", energy: 6 },
        { key: "dwarika", name: "Dwarika", position: "M", energy: 5 },
        { key: "carrington", name: "Carrington", position: "M", energy: 5 },
        { key: "rahim", name: "Rahim", position: "M", energy: 6 },
        { key: "elcock", name: "Elcock", position: "M", energy: 5 },
        { key: "mason", name: "Mason", position: "M", energy: 5 },
        { key: "sternjohn", name: "John S", position: "A", energy: 7 },
        { key: "nigelpierre", name: "Pierre N", position: "A", energy: 5 }
    ],
    substitutes: [
        { key: "jack", name: "Jack", position: "Q", energy: 5 },
        { key: "keyenothomas", name: "Thomas", position: "D", energy: 5 },
        { key: "antonpierre", name: "Anton Pierre A", position: "D", energy: 4 },
        { key: "eve", name: "Eve", position: "M", energy: 6 },
        { key: "collinsamuel", name: "Collin S", position: "A", energy: 5 }
    ]
},
{
    id: "colombia",
    name: "Colombia",
    region: "america1",
    jersey: {
        "home-kit": ["hsl(50, 80%, 39%)", "hsl(216, 43%, 22%)"],
        "away-kit": ["hsl(216, 43%, 22%)", "hsl(0, 0%, 100%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "ocordoba", name: "Cordoba O", position: "Q", energy: 9 },
        { key: "bedoya", name: "Bedoya", position: "D", energy: 7 },
        { key: "icordoba", name: "Cordoba I", position: "D", energy: 9 },
        { key: "yepes", name: "Yepes", position: "D", energy: 8 },
        { key: "diaz", name: "Diaz", position: "D", energy: 6 },
        { key: "serna", name: "Serna", position: "M", energy: 8 },
        { key: "vargasf", name: "Vargas F", position: "M", energy: 7 },
        { key: "aristizabal", name: "Aristizabal", position: "M", energy: 8 },
        { key: "angel", name: "angel", position: "M", energy: 9 },
        { key: "asprilla", name: "Asprilla", position: "A", energy: 8 },
        { key: "montano", name: "Montano", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "calero", name: "Calero", position: "Q", energy: 7 },
        { key: "morenop", name: "Moreno", position: "D", energy: 6 },
        { key: "restrepo", name: "Restrepo", position: "M", energy: 7 },
        { key: "rincon", name: "Rincon", position: "M", energy: 8 },
        { key: "murillo", name: "Murillo", position: "A", energy: 7 }
    ]
},
{
    id: "unitedarabemirates",
    name: "UAE",
    region: "asia",
    jersey: {
        "home-kit": ["hsl(0, 0%, 89%)", "hsl(148, 41%, 15%)"],
        "away-kit": ["hsl(0, 0%, 77%)", "hsl(0, 0%, 20%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "ghuloom", name: "Ghuloom", position: "Q", energy: 5 },
        { key: "haideraloali", name: "Alo Ali", position: "D", energy: 5 },
        { key: "basheersaeed", name: "Saeed", position: "D", energy: 5 },
        { key: "jaleelalhosani", name: "Al Hosani", position: "D", energy: 5 },
        { key: "fahadalishamsi", name: "Fahad Ali", position: "D", energy: 5 },
        { key: "abdulrahimjumaa", name: "Ar Jumaa", position: "M", energy: 6 },
        { key: "abdulsalamjumaa", name: "Ab Jumaa", position: "M", energy: 6 },
        { key: "abdulazizalanbari", name: "Al Anbari", position: "M", energy: 5 },
        { key: "subaitkhater", name: "Khater", position: "M", energy: 6 },
        { key: "yasersalemali", name: "Salem Ali", position: "A", energy: 5 },
        { key: "mohammedomar", name: "M Omar", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "waleedsalem", name: "Salem", position: "Q", energy: 4 },
        { key: "fahadmasoud", name: "Masoud", position: "D", energy: 5 },
        { key: "abdullaali", name: "Abdulla Ali", position: "D", energy: 4 },
        { key: "sultanrasheed", name: "Rasheed", position: "M", energy: 5 },
        { key: "zuhairbakheet", name: "Bakheet", position: "A", energy: 5 }
    ]
},
{
    id: "newzealand",
    name: "New Zealand",
    region: "asia",
    jersey: {
        "home-kit": ["hsl(0, 0%, 90%)", "hsl(0, 0%, 13%)"],
        "away-kit": ["hsl(254, 21%, 20%)", "hsl(0, 0%, 90%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "batty", name: "Batty", position: "Q", energy: 6 },
        { key: "oughton", name: "Oughton", position: "D", energy: 5 },
        { key: "nelsen", name: "Nelsen", position: "D", energy: 7 },
        { key: "zoricich", name: "Zoricich", position: "D", energy: 6 },
        { key: "gerarddavis", name: "Gerard Davis", position: "D", energy: 5 },
        { key: "burton", name: "Burton", position: "M", energy: 5 },
        { key: "elliott", name: "Elliott", position: "M", energy: 6 },
        { key: "vicelich", name: "Vicelich", position: "M", energy: 8 },
        { key: "lines", name: "Lines", position: "M", energy: 5 },
        { key: "killen", name: "Killen", position: "A", energy: 6 },
        { key: "coveny", name: "Coveny", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "bannatyne", name: "Bannatyne", position: "Q", energy: 4 },
        { key: "scottsmith", name: "Scott Smith", position: "D", energy: 5 },
        { key: "leejones", name: "Lee Jones", position: "D", energy: 4 },
        { key: "chrisjackson", name: "Chris Jackson", position: "M", energy: 6 },
        { key: "jeffcampbell", name: "Jeff Campbell", position: "A", energy: 5 }
    ]
},
{
    id: "australia",
    name: "Australia",
    region: "asia",
    jersey: {
        "home-kit": ["hsl(55, 56%, 51%)", "hsl(144, 31%, 26%)"],
        "away-kit": ["hsl(235, 51%, 13%)", "hsl(0, 0%, 93%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "schwarzer", name: "Schwarzer", position: "Q", energy: 7 },
        { key: "muscat", name: "Muscat", position: "D", energy: 7 },
        { key: "moore", name: "Moore", position: "D", energy: 6 },
        { key: "popovic", name: "Popovic", position: "D", energy: 6 },
        { key: "lazaridis", name: "Lazaridis", position: "D", energy: 7 },
        { key: "grella", name: "Grella", position: "M", energy: 7 },
        { key: "emerton", name: "Emerton", position: "M", energy: 7 },
        { key: "vidmar", name: "Vidmar", position: "M", energy: 7 },
        { key: "kewell", name: "Kewell", position: "M", energy: 8 },
        { key: "viduka", name: "Viduka", position: "A", energy: 9 },
        { key: "thompson", name: "Thompson", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "calac", name: "Kalac", position: "Q", energy: 7 },
        { key: "neill", name: "Neill", position: "D", energy: 7 },
        { key: "bresciano", name: "Bresciano", position: "M", energy: 8 },
        { key: "zdrilic", name: "Zdrilic", position: "A", energy: 6 },
        { key: "mori", name: "Mori", position: "A", energy: 5 }
    ]
},
{
    id: "iran",
    name: "Iran",
    region: "asia",
    jersey: {
        "home-kit": ["hsl(0, 0%, 90%)", "hsl(148, 53%, 16%)"],
        "away-kit": ["hsl(358, 63%, 23%)", "hsl(0, 0%, 90%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "abedzadeh", name: "Abedzadeh", position: "Q", energy: 8 },
        { key: "mahdavikia", name: "Mahdavikia", position: "D", energy: 8 },
        { key: "rezaei", name: "Rezaei", position: "D", energy: 6 },
        { key: "golmohammadi", name: "Golmohammadi", position: "D", energy: 5 },
        { key: "zare", name: "Zare", position: "D", energy: 5 },
        { key: "karimi", name: "Karimi", position: "M", energy: 9 },
        { key: "nekounam", name: "Nekounam", position: "M", energy: 6 },
        { key: "estili", name: "Estili", position: "M", energy: 7 },
        { key: "minavand", name: "Minavand", position: "M", energy: 6 },
        { key: "azizi", name: "Azizi", position: "A", energy: 6 },
        { key: "dai", name: "Ali Daei", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "mirzapour", name: "Mirzapour", position: "Q", energy: 6 },
        { key: "rezaei2", name: "Badavi", position: "D", energy: 5 },
        { key: "bagheri", name: "Bagheri", position: "M", energy: 6 },
        { key: "khatibi", name: "Khatibi", position: "A", energy: 5 },
        { key: "hashemian", name: "Hashemian", position: "A", energy: 6 }
    ]
},
{
    id: "jamaica",
    name: "Jamaica",
    region: "america2",
    jersey: {
        "home-kit": ["hsl(50, 67%, 58%)", "hsl(120, 1%, 23%)"],
        "away-kit": ["hsl(147, 38%, 20%)", "hsl(50, 67%, 58%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "barrett", name: "Barrett", position: "Q", energy: 7 },
        { key: "goodison", name: "Goodison", position: "D", energy: 6 },
        { key: "gardner", name: "Gardner", position: "D", energy: 6 },
        { key: "cunninghame", name: "Cunningham E", position: "D", energy: 6 },
        { key: "whitmore", name: "Whitmore", position: "D", energy: 8 },
        { key: "burtonc", name: "Burton C", position: "M", energy: 6 },
        { key: "easley", name: "Easley", position: "M", energy: 7 },
        { key: "andrewt", name: "Andrews T", position: "M", energy: 5 },
        { key: "hall", name: "Hall", position: "M", energy: 6 },
        { key: "deand", name: "Burton D", position: "A", energy: 6 },
        { key: "fuller", name: "Fuller", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "miller", name: "Miller", position: "Q", energy: 6 },
        { key: "lowe", name: "Lowe", position: "D", energy: 6 },
        { key: "simpson", name: "Simpson", position: "M", energy: 7 },
        { key: "dawes", name: "Dawes", position: "M", energy: 5 },
        { key: "earle", name: "Earle", position: "A", energy: 7 }
    ]
},
{
    id: "venezuela",
    name: "Venezuela",
    region: "america1",
    jersey: {
        "home-kit": ["hsl(347, 72%, 28%)", "hsl(0, 0%, 100%)"],
        "away-kit": ["hsl(0, 0%, 100%)", "hsl(347, 72%, 28%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "anguelucci", name: "Angelucci", position: "Q", energy: 7 },
        { key: "vallenilla", name: "Vallenilla", position: "D", energy: 7 },
        { key: "rey", name: "Rey", position: "D", energy: 7 },
        { key: "vielma", name: "Vielma", position: "D", energy: 5 },
        { key: "jorgerojas", name: "Rojas J", position: "D", energy: 5 },
        { key: "miguelmeavitali", name: "Mea Vitali M", position: "M", energy: 7 },
        { key: "vera", name: "Vera", position: "M", energy: 6 },
        { key: "jimeneza", name: "Jimenez A", position: "M", energy: 5 },
        { key: "arango", name: "Arango", position: "M", energy: 6 },
        { key: "paez", name: "Paez", position: "A", energy: 5 },
        { key: "moran", name: "Moran", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "sanhouse", name: "Sanhouse", position: "Q", energy: 7 },
        { key: "alvarado", name: "Alvarado", position: "D", energy: 5 },
        { key: "rafaelmeavitali", name: "Mea Vitali R", position: "D", energy: 6 },
        { key: "urdaneta", name: "Urdaneta", position: "M", energy: 6 },
        { key: "nor iega", name: "Noriega", position: "A", energy: 6 }
    ]
},
{
    id: "bolivia",
    name: "Bolivia",
    region: "america1",
    jersey: {
        "home-kit": ["hsl(104, 34%, 15%)", "hsl(0, 0%, 88%)"],
        "away-kit": ["hsl(0, 0%, 100%)", "hsl(358, 62%, 23%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "fernandez", name: "Fernandez", position: "Q", energy: 6 },
        { key: "sandy", name: "Sandy", position: "D", energy: 7 },
        { key: "raldes", name: "Raldes", position: "D", energy: 8 },
        { key: "jimenezc", name: "Jimenez C", position: "D", energy: 6 },
        { key: "cristaldom", name: "Cristaldo M", position: "D", energy: 5 },
        { key: "colque", name: "Colque", position: "M", energy: 7 },
        { key: "cristaldol", name: "Cristaldo L", position: "M", energy: 6 },
        { key: "soria", name: "Soria", position: "M", energy: 6 },
        { key: "limbergutierrez", name: "Gutierrez L", position: "M", energy: 8 },
        { key: "botero", name: "Botero", position: "A", energy: 6 },
        { key: "castillo", name: "Castillo", position: "A", energy: 5 }
    ],
    substitutes: [
        { key: "arias", name: "Arias", position: "Q", energy: 6},
        { key: "reyes", name: "Reyes", position: "D", energy: 5 },
        { key: "pazgarcia", name: "Paz G", position: "M", energy: 5 },
        { key: "vaca", name: "Vaca", position: "M", energy: 6 },
        { key: "jair", name: "Jair", position: "A", energy: 5 }
    ]
},
{
    id: "peru",
    name: "Peru",
    region: "america1",
    jersey: {
        "home-kit": ["hsl(0, 0%, 95%)", "hsl(358, 72%, 18%)"],
        "away-kit": ["hsl(358, 72%, 18%)", "hsl(0, 0%, 95%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "miranda", name: "Miranda", position: "Q", energy: 7 },
        { key: "rebosio", name: "Rebosio", position: "D", energy: 7 },
        { key: "soto", name: "Soto", position: "D", energy: 7 },
        { key: "portilla", name: "Portilla", position: "D", energy: 6 },
        { key: "hidalg o", name: "Hidalgo", position: "D", energy: 6 },
        { key: "jayo", name: "Jayo", position: "M", energy: 8 },
        { key: "ciurlizza", name: "Ciurlizza", position: "M", energy: 6 },
        { key: "solano", name: "Solano", position: "M", energy: 8 },
        { key: "palaciosr", name: "Palacios R", position: "M", energy: 6 },
        { key: "pizarroc", name: "Pizarro C", position: "A", energy: 9 },
        { key: "maestri", name: "Maestri", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "delgadoc", name: "Delgado C", position: "Q", energy: 6 },
        { key: "marengo", name: "Marengo", position: "D", energy: 5 },
        { key: "bazalar", name: "Bazalar", position: "M", energy: 6 },
        { key: "farfan", name: "Farfan", position: "A", energy: 7 },
        { key: "cominges", name: "Cominges", position: "A", energy: 6 }
    ]
},
{
    id: "honduras",
    name: "Honduras",
    region: "america2",
    jersey: {
        "home-kit": ["hsl(0, 0%, 93%)", "hsl(219, 60%, 26%)"],
        "away-kit": ["hsl(0, 0%, 14%)", "hsl(0, 0%, 93%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "valladares", name: "Valladares", position: "Q", energy: 8 },
        { key: "guity", name: "Guity", position: "D", energy: 6 },
        { key: "bertrand", name: "Bertrand", position: "D", energy: 5 },
        { key: "caballeroo", name: "Caballero O", position: "D", energy: 6 },
        { key: "izaguirre", name: "Izaguirre", position: "D", energy: 7 },
        { key: "palaciosw", name: "Palacios W", position: "M", energy: 5 },
        { key: "guevara", name: "Guevara", position: "M", energy: 7 },
        { key: "suazo", name: "Suazo", position: "M", energy: 6 },
        { key: "martinezl", name: "Martinez L", position: "M", energy: 5 },
        { key: "pavon", name: "Pavon", position: "A", energy: 5 },
        { key: "cabanas", name: "Cabanas", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "escobar", name: "Escobar", position: "Q", energy: 6 },
        { key: "vargas", name: "Vargas", position: "D", energy: 5 },
        { key: "nunez", name: "Nunez", position: "M", energy: 5 },
        { key: "wilmervelasquez", name: "Velasquez W", position: "A", energy: 7 },
        { key: "turcios", name: "Turcios", position: "M", energy: 5 }
    ]
},
{
    id: "egipto",
    name: "Egypt",
    region: "africa",
    jersey: {
        "home-kit": ["hsl(358, 57%, 34%)", "hsl(0, 0%, 90%)"],
        "away-kit": ["hsl(112, 42%, 25%)", "hsl(0, 0%, 90%)"]
    },
    strategy: "3-5-2",
    lineup: [
        { key: "elhadary", name: "El Hadary", position: "Q", energy: 6 },
        { key: "gomaa", name: "Gomaa", position: "D", energy: 5 },
        { key: "said", name: "Said", position: "D", energy: 7 },
        { key: "elnagar", name: "El Nagar", position: "D", energy: 6 },
        { key: "aboutrika", name: "Aboutrika", position: "M", energy: 6 },
        { key: "shobeir", name: "Shobeir", position: "M", energy: 5 },
        { key: "hassan", name: "Hassan", position: "M", energy: 6 },
        { key: "shawky", name: "Shawky B", position: "M", energy: 5 },
        { key: "barakat", name: "Barakat", position: "M", energy: 7 },
        { key: "zaki", name: "Zaki A", position: "A", energy: 6 },
        { key: "mido", name: "Mido", position: "A", energy: 8 }
    ],
    substitutes: [
        { key: "sherif", name: "Sherif", position: "Q", energy: 6 },
        { key: "elmoatassem", name: "El Moatassem", position: "D", energy: 5 },
        { key: "fathi", name: "Fathi", position: "M", energy: 6 },
        { key: "meteb", name: "Moteab E", position: "A", energy: 5 },
        { key: "hossam", name: "Hossam H", position: "A", energy: 5 }
    ]
},
{
    id: "marruecos",
    name: "Morocco",
    region: "africa",
    jersey: {
        "home-kit": ["hsl(358, 79%, 47%)", "hsl(0, 0%, 93%)"],
        "away-kit": ["hsl(0, 0%, 100%)", "hsl(110, 39%, 27%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "elbrazi", name: "El Brazi", position: "Q", energy: 7 },
        { key: "naybet", name: "Naybet", position: "D", energy: 8 },
        { key: "elkhalej", name: "El Khalej", position: "D", energy: 6 },
        { key: "rokki", name: "Rokki", position: "D", energy: 6 },
        { key: "chamakh", name: "Chamakh", position: "D", energy: 5 },
        { key: "safri", name: "Safri", position: "M", energy: 7 },
        { key: "hadji", name: "Hadji", position: "M", energy: 8 },
        { key: "boussaboun", name: "Boussaboun", position: "M", energy: 5 },
        { key: "daoudi", name: "Daoudi", position: "M", energy: 6 },
        { key: "bassir", name: "Bassir", position: "A", energy: 8 },
        { key: "alloudi", name: "Alloudi", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "fouhami", name: "Fouhami", position: "Q", energy: 6 },
        { key: "benaskar", name: "Ben Askar", position: "D", energy: 6 },
        { key: "kaissi", name: "Kaissi", position: "M", energy: 5 },
        { key: "elhadri", name: "El Hadri", position: "M", energy: 6 },
        { key: "elark", name: "El Ark", position: "A", energy: 5 }
    ]
},
{
    id: "ghana",
    name: "Ghana",
    region: "africa",
    jersey: {
        "home-kit": ["hsl(0, 0%, 92%)", "hsl(0, 0%, 12%)"],
        "away-kit": ["hsl(55, 40%, 42%)", "hsl(0, 0%, 12%)"]
    },
    strategy: "4-4-2",
    lineup: [
        { key: "kwarasey", name: "Kwarasey", position: "Q", energy: 6 },
        { key: "mensah", name: "Mensah", position: "D", energy: 6 },
        { key: "kufo ur", name: "Kuffour", position: "D", energy: 7 },
        { key: "addo", name: "Addo O", position: "D", energy: 5 },
        { key: "pappoe", name: "Pappoe", position: "D", energy: 6 },
        { key: "essien", name: "Essien", position: "M", energy: 8 },
        { key: "appiah", name: "Appiah", position: "M", energy: 8 },
        { key: "munta ri", name: "Muntari", position: "M", energy: 7 },
        { key: "boateng", name: "Boateng", position: "M", energy: 8 },
        { key: "gyan", name: "Gyan", position: "A", energy: 8 },
        { key: "agogo", name: "Agogo", position: "A", energy: 6 }
    ],
    substitutes: [
        { key: "kingston", name: "Kingston", position: "Q", energy: 6 },
        { key: "quaye", name: "Quaye", position: "D", energy: 5 },
        { key: "dramani", name: "Dramani", position: "M", energy: 6 },
        { key: "owusu", name: "Owusu", position: "M", energy: 5 },
        { key: "pimpong", name: "Pimpong", position: "A", energy: 5 }
    ]
},
    {
        id: "river",
        name: "River Plate",
        region: "club",
        jersey: {
            "home-kit": ["hsl(0, 0%, 93%)", "hsl(355, 56%, 35%)"],
            "away-kit": ["hsl(0, 0%, 12%)", "hsl(0, 0%, 93%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "costanzo", name: "Costanzo", position: "Q", energy: 6 },
            { key: "garce", name: "Garce", position: "D", energy: 6 },
            { key: "celsoayala", name: "Ayala C", position: "D", energy: 7 },
            { key: "berizzo", name: "Berizzo", position: "D", energy: 6 },
            { key: "lombardi", name: "Lombardi", position: "D", energy: 6 },
            { key: "coudet", name: "Coudet", position: "M", energy: 7 },
            { key: "astrada", name: "Astrada", position: "M", energy: 7 },
            { key: "zapata", name: "Zapata", position: "M", energy: 6 },
            { key: "dalessandro", name: "DAlessandro", position: "M", energy: 8 },
            { key: "ortega", name: "Ortega", position: "A", energy: 9 },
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
        name: "Boca Jrs",
        region: "club",
        jersey: {
            "home-kit": ["hsl(222, 67%, 19%)", "hsl(0, 0%, 94%)"],
            "away-kit": ["hsl(0, 0%, 94%)", "hsl(222, 67%, 19%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "abbondanzieri", name: "Abbondanzieri", position: "Q", energy: 7 },
            { key: "schiavi", name: "Schiavi", position: "D", energy: 6 },
            { key: "burdisso", name: "Burdisso", position: "D", energy: 6 },
            { key: "traverso", name: "Traverso", position: "D", energy: 7 },
            { key: "rodriguez", name: "Rodriguez C", position: "D", energy: 6 },
            { key: "serna", name: "Serna", position: "M", energy: 8 },
            { key: "battaglia", name: "Battaglia", position: "M", energy: 7 },
            { key: "villarreal", name: "Villarreal", position: "M", energy: 6 },
            { key: "riquelme", name: "Riquelme", position: "M", energy: 8 },
            { key: "delgadom", name: "Delgado M", position: "A", energy: 7 },
            { key: "schelotto", name: "Schelotto", position: "A", energy: 6 },
        ],
        substitutes: [
            { key: "caballerop", name: "Caballero P", position: "Q", energy: 6 },
            { key: "martinezj", name: "Martinez J", position: "D", energy: 5 },
            { key: "medina", name: "Medina", position: "M", energy: 5 },
            { key: "marchant", name: "Marchant", position: "M", energy: 6 },
            { key: "barijho", name: "Barijho", position: "A", energy: 6 },
        ]
    },
    {
        id: "manutd",
        name: "Man United",
        region: "club",
        jersey: {
            "home-kit": ["hsl(358, 84%, 24%)", "hsl(0, 0%, 94%)"],
            "away-kit": ["hsl(0, 0%, 94%)", "hsl(0, 0%, 11%)"]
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
            { key: "forlan", name: "Forlan", position: "A", energy: 9 },
        ]
    },
    {
        id: "arsenal",
        name: "Arsenal",
        region: "club",
        jersey: {
            "home-kit": ["hsl(354, 79%, 50%)", "hsl(0, 0%, 94%)"],
            "away-kit": ["hsl(249, 31%, 17%)", "hsl(0, 0%, 94%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "seaman", name: "Seaman", position: "Q", energy: 8 },
            { key: "dixon", name: "Dixon", position: "D", energy: 6 },
            { key: "adams", name: "Adams", position: "D", energy: 7 },
            { key: "campbell", name: "Campbell", position: "D", energy: 8 },
            { key: "ashleycole", name: "Cole As", position: "D", energy: 7 },
            { key: "ljungberg", name: "Ljungberg", position: "M", energy: 9 },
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
        region: "club",
        jersey: {
            "home-kit": ["hsl(215, 32%, 37%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(215, 32%, 37%)"]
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
        region: "club",
        jersey: {
            "home-kit": ["hsl(350, 66%, 30%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(111, 31%, 25%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "dudek", name: "Dudek", position: "Q", energy: 8 },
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
        id: "barcelona",
        name: "Barcelona",
        region: "club",
        jersey: {
            "home-kit": ["hsl(222, 57%, 18%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(49, 73%, 46%)", "hsl(222, 57%, 18%)"]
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
        region: "club",
        jersey: {
            "home-kit": ["hsl(0, 0%, 93%)", "hsl(0, 0%, 9%)"],
            "away-kit": ["hsl(230, 51%, 16%)", "hsl(0, 0%, 93%)"]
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
        id: "monaco",
        name: "Monaco",
        region: "club",
        jersey: {
            "home-kit": ["hsl(352, 60%, 31%)", "hsl(0, 0%, 93%)"],
            "away-kit": ["hsl(247, 42%, 23%)", "hsl(50, 84%, 44%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "porato", name: "Porato", position: "Q", energy: 6 },
            { key: "rodriguez", name: "Rodriguez", position: "D", energy: 7 },
            { key: "rafaelmarquez", name: "Marquez", position: "D", energy: 9 },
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
    {
        id: "inter",
        name: "Inter Milan",
        region: "club",
        jersey: {
            "home-kit": ["hsl(247, 61%, 21%)", "hsl(0, 0%, 97%)"],
            "away-kit": ["hsl(0, 0%, 97%)", "hsl(0, 0%, 9%)"]
        },
        strategy: "4-5-1",
        lineup: [
            { key: "toldo", name: "Toldo", position: "Q", energy: 8 },
            { key: "jzanetti", name: "Zanetti J", position: "D", energy: 7 },
            { key: "icordoba", name: "Cordoba I", position: "D", energy: 9 },
            { key: "materazzi", name: "Materazzi", position: "D", energy: 8 },
            { key: "gresko", name: "Gresko", position: "D", energy: 6 },
            { key: "sconceicao", name: "S Conceicao", position: "M", energy: 7 },
            { key: "czanetti", name: "Zanetti C", position: "M", energy: 6 },
            { key: "dibiagio", name: "Di Biagio", position: "M", energy: 7 },
            { key: "seedorf", name: "Seedorf", position: "M", energy: 7 },
            { key: "recoba", name: "Recoba", position: "M", energy: 9 },
            { key: "vieri", name: "Vieri", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "fontana", name: "Fontana", position: "Q", energy: 6 },
            { key: "dsimic", name: "Simic", position: "D", energy: 7 },
            { key: "emre", name: "Emre", position: "M", energy: 8 },
            { key: "ronaldo", name: "Ronaldo", position: "A", energy: 9 },
            { key: "kallon", name: "Kallon", position: "A", energy: 5 },
        ]
    },
    {
        id: "juventus",
        name: "Juventus",
        region: "club",
        jersey: {
            "home-kit": ["hsl(0, 0%, 11%)", "hsl(0, 0%, 95%)"],
            "away-kit": ["hsl(55, 34%, 30%)", "hsl(0, 0%, 11%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "buffon", name: "Buffon", position: "Q", energy: 9 },
            { key: "thuram", name: "Thuram", position: "D", energy: 9 },
            { key: "ferrara", name: "Ferrara", position: "D", energy: 7 },
            { key: "montero", name: "Montero", position: "D", energy: 9 },
            { key: "pessotto", name: "Pessotto", position: "D", energy: 6 },
            { key: "zambrotta", name: "Zambrotta", position: "M", energy: 7 },
            { key: "davids", name: "Davids", position: "M", energy: 8 },
            { key: "tacchinardi", name: "Tacchinardi", position: "M", energy: 6 },
            { key: "nedved", name: "Nedved", position: "M", energy: 9 },
            { key: "delpiero", name: "Del Piero", position: "A", energy: 9 },
            { key: "trezeguet", name: "Trezeguet", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "carini", name: "Carini", position: "Q", energy: 7 },
            { key: "iuliano", name: "Iuliano", position: "D", energy: 6 },
            { key: "tudor", name: "Tudor", position: "D", energy: 8 },
            { key: "maresca", name: "Maresca", position: "M", energy: 6 },
            { key: "salas", name: "Salas", position: "A", energy: 8 },
        ]
    },
    {
        id: "milan",
        name: "AC Milan",
        region: "club",
        jersey: {
            "home-kit": ["hsl(0, 0%, 8%)", "hsl(0, 0%, 95%)"],
            "away-kit": ["hsl(0, 0%, 95%)", "hsl(358, 51%, 21%)"]
        },
        strategy: "4-3-1-2",
        lineup: [
            { key: "abbiati", name: "Abbiati", position: "Q", energy: 7 },
            { key: "helveg", name: "Helveg", position: "D", energy: 7 },
            { key: "roquejunior", name: "Roque Jr", position: "D", energy: 7 },
            { key: "maldini", name: "Maldini", position: "D", energy: 9 },
            { key: "kaladze", name: "Kaladze", position: "D", energy: 7 },
            { key: "gattuso", name: "Gattuso", position: "M", energy: 7 },
            { key: "albertini", name: "Albertini", position: "M", energy: 6 },
            { key: "pirlo", name: "Pirlo", position: "M", energy: 9 },
            { key: "ruicosta", name: "Rui Costa", position: "M", energy: 9 },
            { key: "shevchenko", name: "Shevchenko", position: "A", energy: 9 },
            { key: "finzaghi", name: "Inzaghi F", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "srossi", name: "Rossi S", position: "Q", energy: 6 },
            { key: "costacurta", name: "Costacurta", position: "D", energy: 7 },
            { key: "ambrosini", name: "Ambrosini", position: "M", energy: 7 },
            { key: "serginho", name: "Serginho", position: "M", energy: 6 },
            { key: "javimoreno", name: "Moreno J", position: "A", energy: 5 },
        ]
    },
    {
        id: "lazio",
        name: "Lazio",
        region: "club",
        jersey: {
            "home-kit": ["hsl(214, 17%, 43%)", "hsl(0, 0%, 7%)"],
            "away-kit": ["hsl(55, 63%, 38%)", "hsl(0, 0%, 7%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "peruzzi", name: "Peruzzi", position: "Q", energy: 7 },
            { key: "pancaro", name: "Pancaro", position: "D", energy: 7 },
            { key: "nesta", name: "Nesta", position: "D", energy: 9 },
            { key: "couto", name: "Couto", position: "D", energy: 8 },
            { key: "favalli", name: "Favalli", position: "D", energy: 6 },
            { key: "dstankovic", name: "Stankovic D", position: "M", energy: 9 },
            { key: "simeone", name: "Simeone", position: "M", energy: 8 },
            { key: "liverani", name: "Liverani", position: "M", energy: 6 },
            { key: "fiore", name: "Fiore", position: "M", energy: 7 },
            { key: "crespo", name: "Crespo", position: "A", energy: 9 },
            { key: "claudiolopez", name: "Lopez C", position: "A", energy: 8 },
        ],
        substitutes: [
            { key: "marchegiani", name: "Marchegiani", position: "Q", energy: 7 },
            { key: "stam", name: "Stam", position: "D", energy: 8 },
            { key: "mihajlovic", name: "Mihajlovic", position: "D", energy: 9 },
            { key: "mendieta", name: "Mendieta", position: "M", energy: 7 },
            { key: "sinzaghi", name: "Inzaghi S", position: "A", energy: 6 },
        ]
    },
    {
        id: "roma",
        name: "AS Roma",
        region: "club",
        jersey: {
            "home-kit": ["hsl(352, 32%, 27%)", "hsl(0, 0%, 98%)"],
            "away-kit": ["hsl(230, 46%, 18%)", "hsl(37, 61%, 62%)"]
        },
        strategy: "3-5-2",
        lineup: [
            { key: "pelizzoli", name: "Pelizzoli", position: "Q", energy: 7 },
            { key: "cafu", name: "Cafu", position: "D", energy: 8 },
            { key: "samuel", name: "Samuel", position: "D", energy: 9 },
            { key: "zebina", name: "Zebina", position: "D", energy: 6 },
            { key: "candela", name: "Candela", position: "M", energy: 7 },
            { key: "emerson", name: "Emerson", position: "M", energy: 6 },
            { key: "tommasi", name: "Tommasi", position: "M", energy: 7 },
            { key: "lima", name: "Lima", position: "M", energy: 6 },
            { key: "totti", name: "Totti", position: "M", energy: 9 },
            { key: "montella", name: "Montella", position: "A", energy: 7 },
            { key: "batistuta", name: "Batistuta", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "antonioli", name: "Cejas", position: "Q", energy: 6 },
            { key: "aldair", name: "Aldair", position: "D", energy: 6 },
            { key: "zago", name: "Zago", position: "D", energy: 6 },
            { key: "delvecchio", name: "Delvecchio", position: "A", energy: 7 },
            { key: "cassano", name: "Cassano A", position: "A", energy: 7 },
        ]
    },
    {
        id: "bayern",
        name: "Bayern Munich",
        region: "club",
        jersey: {
            "home-kit": ["hsl(358, 55%, 28%)", "hsl(0, 0%, 96%)"],
            "away-kit": ["hsl(0, 0%, 96%)", "hsl(232, 53%, 17%)"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "kahn", name: "Kahn", position: "Q", energy: 9 },
            { key: "sagnol", name: "Sagnol", position: "D", energy: 7 },
            { key: "kuffour", name: "Kuffour", position: "D", energy: 7 },
            { key: "linke", name: "Linke", position: "D", energy: 7 },
            { key: "lizarazu", name: "Lizarazu", position: "D", energy: 7 },
            { key: "salihamidzic", name: "Salihamidzic", position: "M", energy: 7 },
            { key: "jeremies", name: "Jeremies", position: "M", energy: 7 },
            { key: "effenberg", name: "Effenberg", position: "M", energy: 7 },
            { key: "scholl", name: "Scholl", position: "M", energy: 6 },
            { key: "elber", name: "Elber", position: "A", energy: 6 },
            { key: "cpizarro", name: "Pizarro C", position: "A", energy: 9 },
        ],
        substitutes: [
            { key: "dreher", name: "Dreher", position: "Q", energy: 6 },
            { key: "rkovac", name: "Kovac R", position: "D", energy: 7 },
            { key: "hargreaves", name: "Hargreaves", position: "M", energy: 7 },
            { key: "santacruz", name: "Santa Cruz", position: "A", energy: 9 },
            { key: "jancker", name: "Jancker", position: "A", energy: 8 },
        ]
    },
    {
        id: "sega", 
        name: "Sega",
        region: "especial",
        jersey: {
            "home-kit": ["hsl(0, 0%, 17%)", "hsl(0, 0%, 72%)"],
            "away-kit": ["hsl(0, 0%, 91%)", "hsl(209, 71%, 26%)"]
        },
        strategy: "4-3-3",
        lineup: [
            { key: "fenix", name: "Fenix", position: "Q", energy: 11 },
            { key: "tardini", name: "Tardini", position: "D", energy: 11 },
            { key: "dagnan", name: "Dagnan", position: "D", energy: 11 },
            { key: "shamp", name: "Shamp", position: "D", energy: 11 },
            { key: "keller", name: "Keller", position: "D", energy: 11 },
            { key: "dimartino", name: "Di Martino", position: "M", energy: 11 },
            { key: "cooler", name: "Cooler", position: "M", energy: 11 },
            { key: "jorirdan", name: "Jorirdan", position: "M", energy: 11 },
            { key: "kasei", name: "Kasei", position: "A", energy: 11 },
            { key: "haussbentager", name: "Haussbentager", position: "A", energy: 11 },
            { key: "nehani", name: "Nehani", position: "A", energy: 11 }
        ],
        substitutes: [
            { key: "naquaquer", name: "Naquaquer", position: "Q", energy: 11 },
            { key: "aljoof", name: "Al Joof", position: "D", energy: 11 },
            { key: "moreale", name: "Moreale", position: "D", energy: 11 },
            { key: "dinas", name: "Dinas", position: "A", energy: 11 },
            { key: "armao", name: "Armao", position: "A", energy: 11 }
        ]
    },

    
];