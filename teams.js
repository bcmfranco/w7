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
                { key: "samuel", name: "Samuel", position: "D", energy: 8 },
                { key: "vivas", name: "Vivas", position: "D", energy: 7 },
                { key: "zanetti", name: "Zanetti", position: "M", energy: 9 },
                { key: "simeone", name: "Simeone", position: "M", energy: 8 },
                { key: "veron", name: "Veron", position: "M", energy: 8 },
                { key: "gonzalezk", name: "Gonzalez K", position: "M", energy: 7 },
                { key: "ortega", name: "Ortega", position: "A", energy: 9 },
                { key: "lopez", name: "Lopez", position: "A", energy: 8 },
                { key: "crespo", name: "Crespo", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "sorin", name: "Sorin", position: "D", energy: 8 },
                { key: "cavallero", name: "Cavallero", position: "Q", energy: 7 },
                { key: "placente", name: "Placente", position: "D", energy: 7 },
                { key: "almeyda", name: "Almeyda", position: "M", energy: 8 },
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
                { key: "marcos", name: "Marcos", position: "Q", energy: 8 },
                { key: "cafu", name: "Cafu", position: "D", energy: 9 },
                { key: "lucio", name: "Lucio", position: "D", energy: 8 },
                { key: "roquejr", name: "Roque Jr", position: "D", energy: 7 },
                { key: "rcarlos", name: "R Carlos", position: "D", energy: 9 },
                { key: "gilbertos", name: "Gilberto S", position: "M", energy: 8 },
                { key: "kleberson", name: "Kleberson", position: "M", energy: 8 },
                { key: "edilson", name: "Edilson", position: "M", energy: 7 },
                { key: "ronaldinho", name: "Ronaldinho", position: "A", energy: 9 },
                { key: "rivaldo", name: "Rivaldo", position: "A", energy: 8 },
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
            { key: "ferdinand", name: "Ferdinand", position: "D", energy: 8 },
            { key: "campbell", name: "Campbell", position: "D", energy: 8 },
            { key: "ashleycole", name: "Ashley Cole", position: "D", energy: 8 },
            { key: "beckham", name: "Beckham", position: "M", energy: 9 },
            { key: "gerrard", name: "Gerrard", position: "M", energy: 8 },
            { key: "scholes", name: "Scholes", position: "M", energy: 9 },
            { key: "sinclair", name: "Sinclair", position: "M", energy: 7 },
            { key: "owen", name: "Owen", position: "A", energy: 9 },
            { key: "heskey", name: "Heskey", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "martyn", name: "Martyn", position: "Q", energy: 7 },
            { key: "southgate", name: "Southgate", position: "D", energy: 7 },
            { key: "butt", name: "Butt", position: "M", energy: 7 },
            { key: "joecole", name: "Joe Cole", position: "M", energy: 8 },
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
            { key: "leboeuf", name: "Leboeuf", position: "D", energy: 7 },
            { key: "lizarazu", name: "Lizarazu", position: "D", energy: 8 },
            { key: "vieira", name: "Vieira", position: "M", energy: 9 },
            { key: "petit", name: "Petit", position: "M", energy: 8 },
            { key: "pires", name: "Pires", position: "M", energy: 9 },
            { key: "zidane", name: "Zidane", position: "M", energy: 9 },
            { key: "henry", name: "Henry", position: "A", energy: 9 },
            { key: "trezeguet", name: "Trezeguet", position: "A", energy: 9 }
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
            { key: "zambrotta", name: "Zambrotta", position: "M", energy: 8 },
            { key: "gattuso", name: "Gattuso", position: "M", energy: 8 },
            { key: "dibiagio", name: "Di Biagio", position: "M", energy: 7 },
            { key: "delvecchio", name: "Delvecchio", position: "M", energy: 7 },
            { key: "totti", name: "Totti", position: "M", energy: 9 },
            { key: "vieri", name: "Vieri", position: "A", energy: 9 },
            { key: "delpiero", name: "Del Piero", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "toldo", name: "Toldo", position: "Q", energy: 8 },
            { key: "materazzi", name: "Materazzi", position: "D", energy: 7 },
            { key: "panucci", name: "Panucci", position: "D", energy: 8 },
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
            { key: "metzelder", name: "Metzelder", position: "D", energy: 8 },
            { key: "ramelow", name: "Ramelow", position: "D", energy: 7 },
            { key: "frings", name: "Frings", position: "M", energy: 8 },
            { key: "hamann", name: "Hamann", position: "M", energy: 8 },
            { key: "ballack", name: "Ballack", position: "M", energy: 9 },
            { key: "schneider", name: "Schneider", position: "M", energy: 8 },
            { key: "bode", name: "Bode", position: "M", energy: 7 },
            { key: "klose", name: "Klose", position: "A", energy: 9 },
            { key: "neuville", name: "Neuville", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "lehmann", name: "Lehmann", position: "Q", energy: 8 },
            { key: "jeremies", name: "Jeremies", position: "D", energy: 7 },
            { key: "kehl", name: "Kehl", position: "M", energy: 7 },
            { key: "ziege", name: "Ziege", position: "M", energy: 7 },
            { key: "bierhoff", name: "Bierhoff", position: "A", energy: 8 }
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
            { key: "cevallos", name: "Cevallos", position: "Q", energy: 8 },
            { key: "delacruz", name: "De la Cruz", position: "D", energy: 8 },
            { key: "hurtado", name: "Hurtado", position: "D", energy: 8 },
            { key: "espinoza", name: "Espinoza", position: "D", energy: 7 },
            { key: "reasco", name: "Reasco", position: "D", energy: 7 },
            { key: "mendez", name: "Mendez", position: "M", energy: 8 },
            { key: "tenorioe", name: "Tenorio E", position: "M", energy: 7 },
            { key: "chalá", name: "Chala", position: "M", energy: 7 },
            { key: "aguinaga", name: "Aguinaga", position: "M", energy: 8 },
            { key: "delgado", name: "Delgado", position: "A", energy: 9 },
            { key: "kaviedes", name: "Kaviedes", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "ibarra", name: "Ibarra", position: "Q", energy: 7 },
            { key: "gomez", name: "Gomez", position: "D", energy: 7 },
            { key: "ayovi", name: "Ayovi", position: "D", energy: 7 },
            { key: "obregon", name: "Obregon", position: "M", energy: 7 },
            { key: "tenorioc", name: "Tenorio C", position: "A", energy: 8 }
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
            { key: "shorunmu", name: "Shorunmu", position: "Q", energy: 8 },
            { key: "yobo", name: "Yobo", position: "D", energy: 8 },
            { key: "taribowest", name: "Taribo West", position: "D", energy: 8 },
            { key: "udeze", name: "Udeze", position: "D", energy: 7 },
            { key: "babayaro", name: "Babayaro", position: "D", energy: 8 },
            { key: "oliseh", name: "Oliseh", position: "M", energy: 8 },
            { key: "okocha", name: "Okocha", position: "M", energy: 9 },
            { key: "finidi", name: "Finidi", position: "M", energy: 8 },
            { key: "lawal", name: "Lawal", position: "M", energy: 7 },
            { key: "kanu", name: "Kanu", position: "A", energy: 9 },
            { key: "aghahowa", name: "Aghahowa", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "okafor", name: "Okafor", position: "Q", energy: 7 },
            { key: "rabiuafolabi", name: "Afolabi", position: "D", energy: 7 },
            { key: "echiejile", name: "Echiejile", position: "D", energy: 7 },
            { key: "mikel", name: "Mikel", position: "M", energy: 7 },
            { key: "yakubu", name: "Yakubu", position: "A", energy: 8 }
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
            { key: "casillas", name: "Casillas", position: "Q", energy: 9 },
            { key: "salgado", name: "Salgado", position: "D", energy: 8 },
            { key: "puyol", name: "Puyol", position: "D", energy: 9 },
            { key: "hierro", name: "Hierro", position: "D", energy: 8 },
            { key: "juanfran", name: "Juanfran", position: "D", energy: 7 },
            { key: "joaquín", name: "Joaquin", position: "M", energy: 9 },
            { key: "baraja", name: "Baraja", position: "M", energy: 8 },
            { key: "valeron", name: "Valeron", position: "M", energy: 8 },
            { key: "depedro", name: "De Pedro", position: "M", energy: 8 },
            { key: "raul", name: "Raul", position: "A", energy: 9 },
            { key: "morientes", name: "Morientes", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "cañizares", name: "Canizares", position: "Q", energy: 8 },
            { key: "helguera", name: "Helguera", position: "D", energy: 8 },
            { key: "albelda", name: "Albelda", position: "M", energy: 7 },
            { key: "luque", name: "Luque", position: "A", energy: 8 },
            { key: "tristan", name: "Tristan", position: "A", energy: 8 }
        ]
    },
    {
        id: "portugal",
        name: "Portugal",
        jersey: {
            "home-kit": ["#204a1d", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#111145"]
        },
        strategy: "4-4-2",
        lineup: [
            { key: "vitorbaia", name: "Vitor Baia", position: "Q", energy: 8 },
            { key: "beto", name: "Beto", position: "D", energy: 7 },
            { key: "fernandocouto", name: "F Couto", position: "D", energy: 8 },
            { key: "jorgecosta", name: "J Costa", position: "D", energy: 8 },
            { key: "ruijorge", name: "Rui Jorge", position: "D", energy: 7 },
            { key: "sergioconceicao", name: "S Conceicao", position: "M", energy: 8 },
            { key: "costinha", name: "Costinha", position: "M", energy: 8 },
            { key: "ruicosta", name: "Rui Costa", position: "M", energy: 9 },
            { key: "figo", name: "Figo", position: "M", energy: 9 },
            { key: "joaopinto", name: "Joao Pinto", position: "A", energy: 8 },
            { key: "pauleta", name: "Pauleta", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "ricardo", name: "Ricardo", position: "Q", energy: 7 },
            { key: "abelxavier", name: "A Xavier", position: "D", energy: 7 },
            { key: "maniche", name: "Maniche", position: "M", energy: 8 },
            { key: "simao", name: "Simao", position: "M", energy: 8 },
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
            { key: "oswaldo", name: "O Sanchez", position: "Q", energy: 8 },
            { key: "rafaelmarquez", name: "R Marquez", position: "D", energy: 9 },
            { key: "claudiosuarez", name: "C Suarez", position: "D", energy: 8 },
            { key: "manuelvidrio", name: "Vidrio", position: "D", energy: 7 },
            { key: "pavel", name: "Pavel Pardo", position: "M", energy: 8 },
            { key: "torrado", name: "Torrado", position: "M", energy: 8 },
            { key: "ramonmorales", name: "R Morales", position: "M", energy: 8 },
            { key: "arellano", name: "Arellano", position: "M", energy: 8 },
            { key: "blanco", name: "Blanco", position: "M", energy: 9 },
            { key: "borgetti", name: "Borgetti", position: "A", energy: 9 },
            { key: "luismatador", name: "Luis Hernandez", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "sanchez2", name: "Sanchez", position: "Q", energy: 7 },
            { key: "salcido", name: "Salcido", position: "D", energy: 7 },
            { key: "gerardo", name: "Gerardo Torrado", position: "M", energy: 7 },
            { key: "zague", name: "Zague", position: "A", energy: 7 },
            { key: "palencia", name: "Palencia", position: "A", energy: 8 }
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
            { key: "narazaki", name: "Narazaki", position: "Q", energy: 8 },
            { key: "matsuda", name: "Matsuda", position: "D", energy: 8 },
            { key: "miyamoto", name: "Miyamoto", position: "D", energy: 7 },
            { key: "nakazawa", name: "Nakazawa", position: "D", energy: 8 },
            { key: "ichikawa", name: "Ichikawa", position: "M", energy: 7 },
            { key: "inaramoto", name: "Inamoto", position: "M", energy: 8 },
            { key: "ono", name: "Ono", position: "M", energy: 9 },
            { key: "nakata", name: "Nakata", position: "M", energy: 9 },
            { key: "alex", name: "Alex", position: "M", energy: 8 },
            { key: "yanagisawa", name: "Yanagisawa", position: "A", energy: 8 },
            { key: "suzuki", name: "Suzuki", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "kawaguchi", name: "Kawaguchi", position: "Q", energy: 8 },
            { key: "morishima", name: "Morishima", position: "M", energy: 8 },
            { key: "fukunishi", name: "Fukunishi", position: "M", energy: 7 },
            { key: "nakayama", name: "Nakayama", position: "A", energy: 7 },
            { key: "takahara", name: "Takahara", position: "A", energy: 8 }
        ]
    },
    {
        id: "coreadelsur",
        name: "Corea del Sur",
        jersey: {
            "home-kit": ["#ba1c33", "#f5f5f5"],
            "away-kit": ["#435186", "#f5f5f5"]
        },
        strategy: "3-4-3",
        lineup: [
            { key: "leewoonjae", name: "Lee Woon-jae", position: "Q", energy: 8 },
            { key: "hongmyungbo", name: "Hong Myung-bo", position: "D", energy: 9 },
            { key: "kimtaeyoung", name: "Kim Tae-young", position: "D", energy: 8 },
            { key: "choibyung", name: "Choi Jin-cheul", position: "D", energy: 8 },
            { key: "songchongug", name: "Song Chong-gug", position: "M", energy: 8 },
            { key: "yoosangchul", name: "Yoo Sang-chul", position: "M", energy: 8 },
            { key: "parkjisung", name: "Park Ji-sung", position: "M", energy: 9 },
            { key: "leeul", name: "Lee Eul-yong", position: "M", energy: 8 },
            { key: "seolki", name: "Seol Ki-hyeon", position: "A", energy: 8 },
            { key: "ahn", name: "Ahn Jung-hwan", position: "A", energy: 9 },
            { key: "hwangsun", name: "Hwang Sun-hong", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "kimbyung", name: "Kim Byung-ji", position: "Q", energy: 7 },
            { key: "choiyong", name: "Choi Yong-soo", position: "A", energy: 8 },
            { key: "leecheon", name: "Lee Chun-soo", position: "A", energy: 8 },
            { key: "kimnam", name: "Kim Nam-il", position: "M", energy: 8 },
            { key: "cha", name: "Cha Du-ri", position: "A", energy: 7 }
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
            { key: "friedel", name: "Friedel", position: "Q", energy: 9 },
            { key: "sanneh", name: "Sanneh", position: "D", energy: 8 },
            { key: "pope", name: "Pope", position: "D", energy: 8 },
            { key: "agoos", name: "Agoos", position: "D", energy: 7 },
            { key: "heydude", name: "Hejduk", position: "D", energy: 8 },
            { key: "reyna", name: "Reyna", position: "M", energy: 9 },
            { key: "obrien", name: "O'Brien", position: "M", energy: 8 },
            { key: "stewart", name: "Stewart", position: "M", energy: 7 },
            { key: "donovan", name: "Donovan", position: "M", energy: 9 },
            { key: "mcbride", name: "McBride", position: "A", energy: 9 },
            { key: "mathis", name: "Mathis", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "howard", name: "Howard", position: "Q", energy: 7 },
            { key: "berhalter", name: "Berhalter", position: "D", energy: 7 },
            { key: "mastroeni", name: "Mastroeni", position: "M", energy: 7 },
            { key: "beasley", name: "Beasley", position: "M", energy: 8 },
            { key: "wolff", name: "Wolff", position: "A", energy: 7 }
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
            { key: "fatihakyel", name: "Fatih Akyel", position: "D", energy: 7 },
            { key: "alpay", name: "Alpay", position: "D", energy: 8 },
            { key: "bulent", name: "Bulent", position: "D", energy: 8 },
            { key: "hakanunsal", name: "Hakan Unsal", position: "D", energy: 8 },
            { key: "emre", name: "Emre", position: "M", energy: 9 },
            { key: "tugay", name: "Tugay", position: "M", energy: 8 },
            { key: "hasansas", name: "Hasan Sas", position: "M", energy: 9 },
            { key: "ergun", name: "Ergun", position: "M", energy: 8 },
            { key: "sukur", name: "Hakan Sukur", position: "A", energy: 9 },
            { key: "ilhan", name: "Ilhan Mansız", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "okur", name: "Omer Catkıc", position: "Q", energy: 7 },
            { key: "umit", name: "Umit Ozat", position: "D", energy: 7 },
            { key: "okan", name: "Okan Buruk", position: "M", energy: 8 },
            { key: "basturk", name: "Yıldıray", position: "M", energy: 8 },
            { key: "serhat", name: "Serhat", position: "A", energy: 7 }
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
            { key: "tonysylva", name: "Tony Sylva", position: "Q", energy: 8 },
            { key: "coly", name: "Coly", position: "D", energy: 7 },
            { key: "diatta", name: "Diatta", position: "D", energy: 8 },
            { key: "papediallo", name: "P Malick Diop", position: "D", energy: 7 },
            { key: "omardaf", name: "Omar Daf", position: "D", energy: 8 },
            { key: "alioucisse", name: "Aliou Cisse", position: "M", energy: 8 },
            { key: "papabouba", name: "Papa Bouba Diop", position: "M", energy: 9 },
            { key: "fadiga", name: "Fadiga", position: "M", energy: 9 },
            { key: "salifdiao", name: "Salif Diao", position: "M", energy: 8 },
            { key: "diouf", name: "El Hadji Diouf", position: "A", energy: 9 },
            { key: "henricamara", name: "Henri Camara", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "diouf2", name: "Oumar Diallo", position: "Q", energy: 7 },
            { key: "lameck", name: "Lamine Diatta", position: "D", energy: 7 },
            { key: "bocande", name: "Bocande", position: "M", energy: 7 },
            { key: "ndoye", name: "Ndiaye", position: "M", energy: 7 },
            { key: "souleycamara", name: "Souleymane Camara", position: "A", energy: 7 }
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
            { key: "stam", name: "Stam", position: "D", energy: 9 },
            { key: "fdeboer", name: "F de Boer", position: "D", energy: 8 },
            { key: "vanbronckhorst", name: "Van Bronckhorst", position: "D", energy: 8 },
            { key: "davids", name: "Davids", position: "M", energy: 9 },
            { key: "cocu", name: "Cocu", position: "M", energy: 8 },
            { key: "seedorf", name: "Seedorf", position: "M", energy: 9 },
            { key: "overmars", name: "Overmars", position: "A", energy: 9 },
            { key: "kluivert", name: "Kluivert", position: "A", energy: 9 },
            { key: "bergkamp", name: "Bergkamp", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "waterreus", name: "Waterreus", position: "Q", energy: 7 },
            { key: "hofland", name: "Hofland", position: "D", energy: 7 },
            { key: "bosvelt", name: "Bosvelt", position: "M", energy: 7 },
            { key: "vanbommel", name: "Van Bommel", position: "M", energy: 8 },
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
            { key: "carini", name: "Carini", position: "Q", energy: 8 },
            { key: "mendez", name: "Mendez", position: "D", energy: 7 },
            { key: "montero", name: "Montero", position: "D", energy: 9 },
            { key: "lembo", name: "Lembo", position: "D", energy: 7 },
            { key: "rodriguez", name: "Rodriguez", position: "D", energy: 8 },
            { key: "guigou", name: "Guigou", position: "M", energy: 7 },
            { key: "garcia", name: "Garcia", position: "M", energy: 8 },
            { key: "recoba", name: "Recoba", position: "M", energy: 9 },
            { key: "regueiro", name: "Regueiro", position: "M", energy: 8 },
            { key: "forlan", name: "Forlan", position: "A", energy: 9 },
            { key: "silva", name: "Silva", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "munua", name: "Munua", position: "Q", energy: 7 },
            { key: "sorondo", name: "Sorondo", position: "D", energy: 7 },
            { key: "varela", name: "Varela", position: "M", energy: 8 },
            { key: "sosa", name: "Sosa", position: "M", energy: 7 },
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
            { key: "gamarra", name: "Gamarra", position: "D", energy: 9 },
            { key: "ayala", name: "Ayala", position: "D", energy: 8 },
            { key: "caceres", name: "Caceres", position: "D", energy: 7 },
            { key: "acuna", name: "Acuna", position: "M", energy: 8 },
            { key: "paredes", name: "Paredes", position: "M", energy: 8 },
            { key: "bonet", name: "Bonet", position: "M", energy: 7 },
            { key: "jorgecampos", name: "J Campos", position: "M", energy: 7 },
            { key: "santacruz", name: "Santa Cruz", position: "A", energy: 9 },
            { key: "cardozo", name: "Cardozo", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "tavarelli", name: "Tavarelli", position: "Q", energy: 7 },
            { key: "caniza", name: "Caniza", position: "D", energy: 7 },
            { key: "struway", name: "Struway", position: "M", energy: 7 },
            { key: "gavilan", name: "Gavilan", position: "M", energy: 7 },
            { key: "cuevas", name: "Cuevas", position: "A", energy: 8 }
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
            { key: "pletikosa", name: "Pletikosa", position: "Q", energy: 8 },
            { key: "simic", name: "Simic", position: "D", energy: 8 },
            { key: "kovacr", name: "R Kovac", position: "D", energy: 8 },
            { key: "tudor", name: "Tudor", position: "D", energy: 8 },
            { key: "srna", name: "Srna", position: "M", energy: 8 },
            { key: "kovacn", name: "N Kovac", position: "M", energy: 8 },
            { key: "prosinecki", name: "Prosinecki", position: "M", energy: 8 },
            { key: "rapaic", name: "Rapaic", position: "M", energy: 8 },
            { key: "jarni", name: "Jarni", position: "M", energy: 8 },
            { key: "boksic", name: "Boksic", position: "A", energy: 8 },
            { key: "suker", name: "Suker", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "butina", name: "Butina", position: "Q", energy: 7 },
            { key: "tomas", name: "Tomas", position: "D", energy: 7 },
            { key: "maric", name: "Maric", position: "M", energy: 7 },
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
            { key: "sorensen", name: "T Sørensen", position: "Q", energy: 8 },
            { key: "helveg", name: "Helveg", position: "D", energy: 8 },
            { key: "henriksen", name: "Henriksen", position: "D", energy: 7 },
            { key: "laursen", name: "Laursen", position: "D", energy: 8 },
            { key: "niclasjensen", name: "N Jensen", position: "D", energy: 7 },
            { key: "gravesen", name: "Gravesen", position: "M", energy: 8 },
            { key: "tomasson", name: "Tomasson", position: "M", energy: 9 },
            { key: "rommedahl", name: "Rommedahl", position: "M", energy: 8 },
            { key: "jorgensen", name: "Jørgensen", position: "A", energy: 8 },
            { key: "sand", name: "Eb Sand", position: "A", energy: 8 },
            { key: "brianlaudrup", name: "B Laudrup", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "kjaer", name: "Kjær", position: "Q", energy: 7 },
            { key: "christiansen", name: "Christiansen", position: "D", energy: 7 },
            { key: "danieljensen", name: "D Jensen", position: "M", energy: 7 },
            { key: "tofting", name: "Tofting", position: "M", energy: 7 },
            { key: "madsen", name: "Madsen", position: "A", energy: 7 }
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
            { key: "hedman", name: "Hedman", position: "Q", energy: 8 },
            { key: "mellberg", name: "Mellberg", position: "D", energy: 9 },
            { key: "jakobsson", name: "Jakobsson", position: "D", energy: 8 },
            { key: "mjaby", name: "Mjallby", position: "D", energy: 8 },
            { key: "lucic", name: "Lucic", position: "D", energy: 7 },
            { key: "ljungberg", name: "Ljungberg", position: "M", energy: 9 },
            { key: "andersson", name: "Andersson", position: "M", energy: 8 },
            { key: "svensson", name: "Svensson", position: "M", energy: 8 },
            { key: "alexandersson", name: "Alexandersson", position: "M", energy: 8 },
            { key: "larsson", name: "Larsson", position: "A", energy: 9 },
            { key: "allback", name: "Allback", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "isaksson", name: "Isaksson", position: "Q", energy: 8 },
            { key: "ostlund", name: "Ostlund", position: "D", energy: 7 },
            { key: "kallstrom", name: "Kallstrom", position: "M", energy: 8 },
            { key: "jonson", name: "Jonson", position: "M", energy: 7 },
            { key: "prica", name: "Prica", position: "A", energy: 7 }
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
            { key: "songoo", name: "Songo'o", position: "Q", energy: 8 },
            { key: "kalla", name: "Kalla", position: "D", energy: 7 },
            { key: "song", name: "Rigobert Song", position: "D", energy: 9 },
            { key: "njitap", name: "Geremi", position: "D", energy: 8 },
            { key: "wome", name: "Wome", position: "M", energy: 8 },
            { key: "foe", name: "Foe", position: "M", energy: 8 },
            { key: "olembe", name: "Olembe", position: "M", energy: 8 },
            { key: "laurent", name: "Laurent", position: "M", energy: 7 },
            { key: "etame", name: "Etame", position: "M", energy: 8 },
            { key: "etoo", name: "Eto'o", position: "A", energy: 9 },
            { key: "mboma", name: "Mboma", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "kameni", name: "Kameni", position: "Q", energy: 7 },
            { key: "bipken", name: "Bipken", position: "D", energy: 7 },
            { key: "makoun", name: "Makoun", position: "M", energy: 7 },
            { key: "suffo", name: "Suffo", position: "M", energy: 7 },
            { key: "job", name: "Job", position: "A", energy: 8 }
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
            { key: "fish", name: "Fish", position: "D", energy: 8 },
            { key: "mokoena", name: "Mokoena", position: "D", energy: 7 },
            { key: "isaacs", name: "Isaacs", position: "D", energy: 7 },
            { key: "carnell", name: "Carnell", position: "D", energy: 7 },
            { key: "fortune", name: "Fortune", position: "M", energy: 8 },
            { key: "lekgetho", name: "Lekgetho", position: "M", energy: 7 },
            { key: "tshabalala", name: "Tshabalala", position: "M", energy: 7 },
            { key: "zuma", name: "Zuma", position: "M", energy: 8 },
            { key: "mccarthy", name: "McCarthy", position: "A", energy: 9 },
            { key: "nomvethe", name: "Nomvethe", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "josephs", name: "Josephs", position: "Q", energy: 7 },
            { key: "tovey", name: "Tovey", position: "D", energy: 7 },
            { key: "mokoena2", name: "Mokoena", position: "M", energy: 7 },
            { key: "morule", name: "Morule", position: "M", energy: 7 },
            { key: "mabizela", name: "Mabizela", position: "A", energy: 7 }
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
            { key: "lonis", name: "Lonis", position: "Q", energy: 8 },
            { key: "marin", name: "Marin", position: "D", energy: 8 },
            { key: "wright", name: "Wright", position: "D", energy: 8 },
            { key: "drummond", name: "Drummond", position: "D", energy: 7 },
            { key: "solis", name: "Solis", position: "M", energy: 8 },
            { key: "centeno", name: "Centeno", position: "M", energy: 8 },
            { key: "fonseca", name: "Fonseca", position: "M", energy: 8 },
            { key: "lopez", name: "Lopez", position: "M", energy: 7 },
            { key: "wallace", name: "Wallace", position: "M", energy: 8 },
            { key: "wanchope", name: "Wanchope", position: "A", energy: 9 },
            { key: "gomez", name: "Gomez", position: "A", energy: 9 }
        ],
        substitutes: [
            { key: "mesen", name: "Mesen", position: "Q", energy: 7 },
            { key: "castro", name: "Castro", position: "D", energy: 7 },
            { key: "saborio", name: "Saborio", position: "A", energy: 7 },
            { key: "parks", name: "Parks", position: "M", energy: 7 },
            { key: "loria", name: "Loria", position: "A", energy: 7 }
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
            { key: "jiangjin", name: "Jiang Jin", position: "Q", energy: 7 },
            { key: "sunjixiang", name: "Sun Jixiang", position: "D", energy: 7 },
            { key: "fanzhiyi", name: "Fan Zhiyi", position: "D", energy: 8 },
            { key: "liuwei", name: "Liu Wei", position: "D", energy: 7 },
            { key: "wu", name: "Wu Chengying", position: "D", energy: 7 },
            { key: "liutie", name: "Li Tie", position: "M", energy: 8 },
            { key: "mamingyu", name: "Ma Mingyu", position: "M", energy: 8 },
            { key: "zhengzhi", name: "Zheng Zhi", position: "M", energy: 8 },
            { key: "sunwen", name: "Sun Wen", position: "M", energy: 7 },
            { key: "haohaidong", name: "Hao Haidong", position: "A", energy: 9 },
            { key: "yangchen", name: "Yang Chen", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "anqi", name: "An Qi", position: "Q", energy: 7 },
            { key: "zhangenshua", name: "Zhang Enhua", position: "D", energy: 7 },
            { key: "shaoyi", name: "Shao Jiayi", position: "M", energy: 7 },
            { key: "li", name: "Li Jinyu", position: "A", energy: 8 },
            { key: "qubo", name: "Qu Bo", position: "A", energy: 8 }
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
            { key: "karic", name: "Karic", position: "D", energy: 7 },
            { key: "milinovic", name: "Milinovic", position: "D", energy: 7 },
            { key: "galic", name: "Galic", position: "D", energy: 7 },
            { key: "cesar", name: "Cesar", position: "D", energy: 7 },
            { key: "acimovic", name: "Acimovic", position: "M", energy: 8 },
            { key: "cimerotic", name: "Cimerotic", position: "M", energy: 8 },
            { key: "rudonja", name: "Rudonja", position: "M", energy: 7 },
            { key: "zalogar", name: "Zahovic", position: "M", energy: 9 },
            { key: "osterc", name: "Osterc", position: "A", energy: 8 },
            { key: "novak", name: "Novak", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "dasilva", name: "Dabanovic", position: "Q", energy: 7 },
            { key: "knavs", name: "Knavs", position: "D", energy: 7 },
            { key: "ceh", name: "Ceh", position: "M", energy: 8 },
            { key: "karic2", name: "Karnicar", position: "M", energy: 7 },
            { key: "smar", name: "Smac", position: "A", energy: 7 }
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
            { key: "boumnijel", name: "Boumnijel", position: "Q", energy: 8 },
            { key: "trabelsi", name: "Trabelsi", position: "D", energy: 8 },
            { key: "jaidi", name: "Jaidi", position: "D", energy: 8 },
            { key: "badra", name: "Badra", position: "D", energy: 7 },
            { key: "benachour", name: "Ben Achour", position: "D", energy: 7 },
            { key: "bouazizi", name: "Bouazizi", position: "M", energy: 8 },
            { key: "nafti", name: "Nafti", position: "M", energy: 8 },
            { key: "benachourm", name: "Ben Achour", position: "M", energy: 8 },
            { key: "sellimi", name: "Sellimi", position: "M", energy: 7 },
            { key: "jaziri", name: "Jaziri", position: "A", energy: 8 },
            { key: "benyachou", name: "Ben Yachou", position: "A", energy: 7 }
        ],
        substitutes: [
            { key: "khaled", name: "Khaled Fadhel", position: "Q", energy: 7 },
            { key: "zaalani", name: "Zaalani", position: "D", energy: 7 },
            { key: "ghezal", name: "Ghezal", position: "M", energy: 7 },
            { key: "mnari", name: "Mnari", position: "M", energy: 7 },
            { key: "dossantos", name: "Dos Santos", position: "A", energy: 8 }
        ]
    },
    {
        id: "arabiasaudita",
        name: "Arabia Saudita",
        jersey: {
            "home-kit": ["#168447", "#f5f5f5"],
            "away-kit": ["#f5f5f5", "#168447"]
        },
        strategy: "4-5-1",
        lineup: [
            { key: "aldeayea", name: "Al-Deayea", position: "Q", energy: 9 },
            { key: "sulayman", name: "Sulaiman", position: "D", energy: 7 },
            { key: "zabramawi", name: "Zabrama wi", position: "D", energy: 7 },
            { key: "alharbi", name: "Al-Harbi", position: "D", energy: 7 },
            { key: "suliman", name: "Suliman", position: "D", energy: 7 },
            { key: "noor", name: "Noor", position: "M", energy: 9 },
            { key: "amin", name: "Amin", position: "M", energy: 7 },
            { key: "altemyat", name: "Al-Temyat", position: "M", energy: 8 },
            { key: "alshahrani", name: "Al-Shahrani", position: "M", energy: 7 },
            { key: "aljaber", name: "Al-Jaber", position: "M", energy: 9 },
            { key: "owairan", name: "Al-Owairan", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "khalid", name: "Khalid", position: "Q", energy: 7 },
            { key: "alwakid", name: "Al-Wakid", position: "D", energy: 7 },
            { key: "alhassan", name: "Al-Hassan", position: "M", energy: 7 },
            { key: "almehyani", name: "Al-Mehyani", position: "M", energy: 7 },
            { key: "alotaibi", name: "Al-Otaibi", position: "A", energy: 7 }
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
            { key: "deflandre", name: "Deflandre", position: "D", energy: 7 },
            { key: "staelens", name: "Staelens", position: "D", energy: 7 },
            { key: "vanbuyten", name: "Van Buyten", position: "D", energy: 8 },
            { key: "vanmeir", name: "Van Meir", position: "D", energy: 7 },
            { key: "wilmots", name: "Wilmots", position: "M", energy: 9 },
            { key: "simons", name: "Simons", position: "M", energy: 8 },
            { key: "vanderhaeghe", name: "Vanderhaeghe", position: "M", energy: 8 },
            { key: "gfoor", name: "Goor", position: "M", energy: 8 },
            { key: "mpenza", name: "Mpenza", position: "A", energy: 9 },
            { key: "sonck", name: "Sonck", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "herpoel", name: "Herpoel", position: "Q", energy: 7 },
            { key: "clement", name: "Clement", position: "D", energy: 7 },
            { key: "walem", name: "Walem", position: "M", energy: 7 },
            { key: "baseggio", name: "Baseggio", position: "M", energy: 7 },
            { key: "verheyen", name: "Verheyen", position: "A", energy: 7 }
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
            { key: "nigmatullin", name: "Nigmatullin", position: "Q", energy: 8 },
            { key: "smertin", name: "Smertin", position: "D", energy: 8 },
            { key: "onkopko", name: "Onopko", position: "D", energy: 8 },
            { key: "kovtun", name: "Kovtun", position: "D", energy: 7 },
            { key: "khlestov", name: "Khlestov", position: "D", energy: 7 },
            { key: "mostovoi", name: "Mostovoi", position: "M", energy: 9 },
            { key: "titov", name: "Titov", position: "M", energy: 8 },
            { key: "izmailov", name: "Izmailov", position: "M", energy: 8 },
            { key: "karyaka", name: "Karyaka", position: "M", energy: 7 },
            { key: "sychev", name: "Sychev", position: "A", energy: 9 },
            { key: "pimenov", name: "Pimenov", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "ovchinnikov", name: "Ovchinnikov", position: "Q", energy: 7 },
            { key: "bugayev", name: "Bugayev", position: "D", energy: 7 },
            { key: "khlestov2", name: "Khlestov", position: "D", energy: 7 },
            { key: "khlestovm", name: "Khlestov", position: "M", energy: 7 },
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
            { key: "dudek", name: "Dudek", position: "Q", energy: 9 },
            { key: "kaluzny", name: "Kałuzny", position: "D", energy: 7 },
            { key: "hajto", name: "Hajto", position: "D", energy: 8 },
            { key: "bak", name: "Bak", position: "D", energy: 8 },
            { key: "zewski", name: "Zewłakow", position: "D", energy: 8 },
            { key: "krzynowek", name: "Krzynowek", position: "M", energy: 8 },
            { key: "zielinski", name: "Zielinski", position: "M", energy: 7 },
            { key: "kryszalowicz", name: "Kryszałowicz", position: "M", energy: 7 },
            { key: "kosowski", name: "Kosowski", position: "M", energy: 8 },
            { key: "olisadebe", name: "Olisadebe", position: "A", energy: 9 },
            { key: "zurawski", name: "Zurawski", position: "A", energy: 8 }
        ],
        substitutes: [
            { key: "majewski", name: "Majewski", position: "Q", energy: 7 },
            { key: "michalski", name: "Michalski", position: "D", energy: 7 },
            { key: "swierszczewski", name: "Swierczewski", position: "M", energy: 8 },
            { key: "karwan", name: "Karwan", position: "M", energy: 7 },
            { key: "juskowiak", name: "Juskowiak", position: "A", energy: 7 }
        ]
    }
];