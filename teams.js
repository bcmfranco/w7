// teams.js
// Paper Soccer 2: 8 ligas de 8 clubes (region = país), planteles 2026.
window.gameTeams = [
        {
            id: "boca",
            name: "Boca J",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(220, 70%, 25%)", "hsl(48, 95%, 55%)"],
                "away-kit": ["hsl(48, 95%, 55%)", "hsl(220, 70%, 25%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "montero", name: "Montero", position: "Q", energy: 7 },
                { key: "lozano", name: "Lozano", position: "D", energy: 6 },
                { key: "dilollo", name: "Di Lollo", position: "D", energy: 7 },
                { key: "pellegrino", name: "Pellegrino", position: "D", energy: 7 },
                { key: "blanco", name: "Blanco", position: "D", energy: 7 },
                { key: "ascacibar", name: "Ascacibar", position: "M", energy: 7 },
                { key: "paredes", name: "Paredes", position: "M", energy: 9 },
                { key: "delgado", name: "Delgado", position: "M", energy: 7 },
                { key: "villa", name: "Villa", position: "A", energy: 8 },
                { key: "merentiel", name: "Merentiel", position: "A", energy: 8 },
                { key: "floresl", name: "Flores L", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "marchesin", name: "Marchesin", position: "Q", energy: 7 },
                { key: "costa", name: "Costa", position: "D", energy: 7 },
                { key: "velasco", name: "Velasco", position: "M", energy: 7 },
                { key: "palaciosc", name: "Palacios C", position: "M", energy: 7 },
                { key: "valencia", name: "Valencia", position: "A", energy: 7 }
            ]
        },
        {
            id: "river",
            name: "River P",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(355, 80%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "beltrans", name: "Beltran S", position: "Q", energy: 7 },
                { key: "montiel", name: "Montiel", position: "D", energy: 8 },
                { key: "otamendi", name: "Otamendi", position: "D", energy: 8 },
                { key: "martinezq", name: "Martinez Q", position: "D", energy: 8 },
                { key: "acuna", name: "Acuna", position: "D", energy: 8 },
                { key: "moreno", name: "Moreno", position: "M", energy: 7 },
                { key: "arambarri", name: "Arambarri", position: "M", energy: 7 },
                { key: "almada", name: "Almada", position: "M", energy: 8 },
                { key: "correa", name: "Correa", position: "A", energy: 8 },
                { key: "borre", name: "Borre", position: "A", energy: 7 },
                { key: "driussi", name: "Driussi", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "centurion", name: "Centurion", position: "Q", energy: 6 },
                { key: "rivero", name: "Rivero", position: "D", energy: 7 },
                { key: "vera", name: "Vera", position: "M", energy: 7 },
                { key: "meza", name: "Meza", position: "M", energy: 7 },
                { key: "ruberto", name: "Ruberto", position: "A", energy: 6 }
            ]
        },
        {
            id: "racing",
            name: "Racing C",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(200, 65%, 70%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(200, 65%, 70%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "cambeses", name: "Cambeses", position: "Q", energy: 7 },
                { key: "cannavo", name: "Cannavo", position: "D", energy: 6 },
                { key: "dicesare", name: "Di Cesare", position: "D", energy: 7 },
                { key: "escudero", name: "Escudero", position: "D", energy: 6 },
                { key: "espino", name: "Espino", position: "D", energy: 6 },
                { key: "kranevitter", name: "Kranevitter", position: "M", energy: 7 },
                { key: "zaracho", name: "Zaracho", position: "M", energy: 7 },
                { key: "lodico", name: "Lodico", position: "M", energy: 6 },
                { key: "carboni", name: "Carboni", position: "A", energy: 7 },
                { key: "martineza", name: "Martinez A", position: "A", energy: 8 },
                { key: "diazl", name: "Diaz L", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "tagliamonte", name: "Tagliamonte", position: "Q", energy: 6 },
                { key: "perezma", name: "Perez Ma", position: "D", energy: 6 },
                { key: "martinezm", name: "Martinez M", position: "M", energy: 6 },
                { key: "perezl", name: "Perez L", position: "M", energy: 6 },
                { key: "conechny", name: "Conechny", position: "A", energy: 6 }
            ]
        },
        {
            id: "independiente",
            name: "Independiente",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(355, 80%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "rey", name: "Rey", position: "Q", energy: 7 },
                { key: "arias", name: "Arias", position: "D", energy: 7 },
                { key: "fedorco", name: "Fedorco", position: "D", energy: 6 },
                { key: "valdez", name: "Valdez", position: "D", energy: 6 },
                { key: "zabala", name: "Zabala", position: "D", energy: 6 },
                { key: "marcone", name: "Marcone", position: "M", energy: 7 },
                { key: "perezm", name: "Perez M", position: "M", energy: 6 },
                { key: "cabral", name: "Cabral", position: "M", energy: 7 },
                { key: "montiel", name: "Montiel", position: "A", energy: 8 },
                { key: "avila", name: "Avila", position: "A", energy: 8 },
                { key: "abaldo", name: "Abaldo", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "mele", name: "Mele", position: "Q", energy: 6 },
                { key: "godoy", name: "Godoy", position: "D", energy: 6 },
                { key: "millan", name: "Millan", position: "M", energy: 7 },
                { key: "palais", name: "Palais", position: "M", energy: 6 },
                { key: "meza", name: "Meza", position: "A", energy: 7 }
            ]
        },
        {
            id: "sanlorenzo",
            name: "San Lorenzo",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(220, 65%, 25%)", "hsl(355, 75%, 40%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(220, 65%, 25%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "lopezl", name: "Lopez L", position: "Q", energy: 6 },
                { key: "lujan", name: "Lujan", position: "D", energy: 6 },
                { key: "romana", name: "Romana", position: "D", energy: 7 },
                { key: "campi", name: "Campi", position: "D", energy: 7 },
                { key: "baez", name: "Baez", position: "D", energy: 6 },
                { key: "remedi", name: "Remedi", position: "M", energy: 6 },
                { key: "irala", name: "Irala", position: "M", energy: 6 },
                { key: "barrios", name: "Barrios", position: "M", energy: 7 },
                { key: "leguizamon", name: "Leguizamon", position: "M", energy: 6 },
                { key: "cuello", name: "Cuello", position: "A", energy: 7 },
                { key: "altamira", name: "Altamira", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "clemente", name: "Clemente", position: "Q", energy: 5 },
                { key: "hernandez", name: "Hernandez", position: "D", energy: 6 },
                { key: "porra", name: "Porra", position: "M", energy: 6 },
                { key: "tripichio", name: "Tripichio", position: "M", energy: 6 },
                { key: "bustos", name: "Bustos", position: "A", energy: 6 }
            ]
        },
        {
            id: "newells",
            name: "Newells O B",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(0, 0%, 12%)", "hsl(355, 75%, 40%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 75%, 40%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "reinatti", name: "Reinatti", position: "Q", energy: 6 },
                { key: "escobar", name: "Escobar", position: "D", energy: 6 },
                { key: "salcedo", name: "Salcedo", position: "D", energy: 7 },
                { key: "cabrera", name: "Cabrera", position: "D", energy: 6 },
                { key: "luciano", name: "Luciano", position: "D", energy: 6 },
                { key: "regiardo", name: "Regiardo", position: "M", energy: 7 },
                { key: "sotelo", name: "Sotelo", position: "M", energy: 6 },
                { key: "sonora", name: "Sonora", position: "M", energy: 6 },
                { key: "garciam", name: "Garcia M", position: "M", energy: 6 },
                { key: "mazzantti", name: "Mazzantti", position: "A", energy: 7 },
                { key: "coccaro", name: "Coccaro", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "arias", name: "Arias", position: "Q", energy: 6 },
                { key: "salomon", name: "Salomon", position: "D", energy: 6 },
                { key: "gomezl", name: "Gomez L", position: "M", energy: 6 },
                { key: "benedetto", name: "Benedetto", position: "M", energy: 6 },
                { key: "ramirez", name: "Ramirez", position: "A", energy: 6 }
            ]
        },
        {
            id: "central",
            name: "Rosario C",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(215, 70%, 30%)", "hsl(50, 95%, 55%)"],
                "away-kit": ["hsl(50, 95%, 55%)", "hsl(215, 70%, 30%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "ledesma", name: "Ledesma", position: "Q", energy: 7 },
                { key: "coronel", name: "Coronel", position: "D", energy: 6 },
                { key: "avila", name: "Avila", position: "D", energy: 7 },
                { key: "ovando", name: "Ovando", position: "D", energy: 6 },
                { key: "sandez", name: "Sandez", position: "D", energy: 7 },
                { key: "ibarra", name: "Ibarra", position: "M", energy: 7 },
                { key: "pizarro", name: "Pizarro", position: "M", energy: 7 },
                { key: "dimaria", name: "Di Maria", position: "M", energy: 9 },
                { key: "campaz", name: "Campaz", position: "A", energy: 8 },
                { key: "copetti", name: "Copetti", position: "A", energy: 7 },
                { key: "cantizano", name: "Cantizano", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "werner", name: "Werner", position: "Q", energy: 6 },
                { key: "mallo", name: "Mallo", position: "D", energy: 6 },
                { key: "navarro", name: "Navarro", position: "M", energy: 6 },
                { key: "cervi", name: "Cervi", position: "M", energy: 7 },
                { key: "ruben", name: "Ruben", position: "A", energy: 7 }
            ]
        },
        {
            id: "estudiantes",
            name: "Estudiantes",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(355, 75%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(220, 50%, 20%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "muslera", name: "Muslera", position: "Q", energy: 8 },
                { key: "meza", name: "Meza", position: "D", energy: 6 },
                { key: "nunez", name: "Nunez", position: "D", energy: 7 },
                { key: "palaciosto", name: "Palacios To", position: "D", energy: 7 },
                { key: "benedetti", name: "Benedetti", position: "D", energy: 6 },
                { key: "piovi", name: "Piovi", position: "M", energy: 7 },
                { key: "castro", name: "Castro", position: "M", energy: 7 },
                { key: "palaciosti", name: "Palacios Ti", position: "M", energy: 6 },
                { key: "cetre", name: "Cetre", position: "M", energy: 7 },
                { key: "carrillo", name: "Carrillo", position: "A", energy: 7 },
                { key: "tobio", name: "Tobio", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "iacovich", name: "Iacovich", position: "Q", energy: 6 },
                { key: "gonzalezpirez", name: "Gonzalez Pirez", position: "D", energy: 7 },
                { key: "sosa", name: "Sosa", position: "M", energy: 7 },
                { key: "neves", name: "Neves", position: "M", energy: 7 },
                { key: "correa", name: "Correa", position: "A", energy: 7 }
            ]
        },
        {
            id: "flamengo",
            name: "Flamengo",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(355, 80%, 40%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 40%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "rossi", name: "Rossi", position: "Q", energy: 8 },
                { key: "varela", name: "Varela", position: "D", energy: 7 },
                { key: "leoortiz", name: "Leo Ortiz", position: "D", energy: 8 },
                { key: "leopereira", name: "Leo Pereira", position: "D", energy: 8 },
                { key: "alexsandro", name: "Alex Sandro", position: "D", energy: 7 },
                { key: "jorginho", name: "Jorginho", position: "M", energy: 8 },
                { key: "paqueta", name: "Paqueta", position: "M", energy: 8 },
                { key: "arrascaeta", name: "Arrascaeta", position: "M", energy: 9 },
                { key: "lino", name: "Lino", position: "A", energy: 8 },
                { key: "pedro", name: "Pedro", position: "A", energy: 8 },
                { key: "plata", name: "Plata", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "andrew", name: "Andrew", position: "Q", energy: 6 },
                { key: "danilo", name: "Danilo", position: "D", energy: 7 },
                { key: "pulgar", name: "Pulgar", position: "M", energy: 7 },
                { key: "carrascal", name: "Carrascal", position: "M", energy: 7 },
                { key: "brunohenrique", name: "Bruno Henrique", position: "A", energy: 7 }
            ]
        },
        {
            id: "palmeiras",
            name: "Palmeiras",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(145, 60%, 28%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(145, 60%, 28%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "carlosmiguel", name: "Carlos Miguel", position: "Q", energy: 7 },
                { key: "giay", name: "Giay", position: "D", energy: 7 },
                { key: "gomez", name: "Gomez", position: "D", energy: 8 },
                { key: "murilo", name: "Murilo", position: "D", energy: 7 },
                { key: "piquerez", name: "Piquerez", position: "D", energy: 8 },
                { key: "marlonfreitas", name: "Marlon Freitas", position: "M", energy: 7 },
                { key: "pereiraa", name: "Pereira A", position: "M", energy: 8 },
                { key: "mauricio", name: "Mauricio", position: "M", energy: 7 },
                { key: "arias", name: "Arias", position: "A", energy: 8 },
                { key: "lopezj", name: "Lopez J", position: "A", energy: 8 },
                { key: "vitorroque", name: "Vitor Roque", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "lomba", name: "Lomba", position: "Q", energy: 6 },
                { key: "barboza", name: "Barboza", position: "D", energy: 7 },
                { key: "evangelista", name: "Evangelista", position: "M", energy: 6 },
                { key: "felipeanderson", name: "Felipe Anderson", position: "M", energy: 7 },
                { key: "sosa", name: "Sosa", position: "A", energy: 7 }
            ]
        },
        {
            id: "corinthians",
            name: "Corinthians",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "hugosouza", name: "Hugo Souza", position: "Q", energy: 7 },
                { key: "mateuzinho", name: "Mateuzinho", position: "D", energy: 6 },
                { key: "gustavoh", name: "Gustavo H", position: "D", energy: 7 },
                { key: "paulista", name: "Paulista", position: "D", energy: 7 },
                { key: "bidu", name: "Bidu", position: "D", energy: 6 },
                { key: "raniele", name: "Raniele", position: "M", energy: 6 },
                { key: "bidon", name: "Bidon", position: "M", energy: 7 },
                { key: "garro", name: "Garro", position: "M", energy: 8 },
                { key: "carrillo", name: "Carrillo", position: "A", energy: 7 },
                { key: "yurialberto", name: "Yuri Alberto", position: "A", energy: 8 },
                { key: "depay", name: "Depay", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "longo", name: "Longo", position: "Q", energy: 5 },
                { key: "angileri", name: "Angileri", position: "D", energy: 6 },
                { key: "lingard", name: "Lingard", position: "M", energy: 7 },
                { key: "andre", name: "Andre", position: "M", energy: 6 },
                { key: "vitinho", name: "Vitinho", position: "A", energy: 6 }
            ]
        },
        {
            id: "saopaulo",
            name: "Sao Paulo",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(355, 80%, 45%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "rafael", name: "Rafael", position: "Q", energy: 7 },
                { key: "lucasramon", name: "Lucas Ramon", position: "D", energy: 6 },
                { key: "arboleda", name: "Arboleda", position: "D", energy: 7 },
                { key: "sabino", name: "Sabino", position: "D", energy: 6 },
                { key: "wendell", name: "Wendell", position: "D", energy: 7 },
                { key: "marcosantonio", name: "Marcos Antonio", position: "M", energy: 7 },
                { key: "bobadilla", name: "Bobadilla", position: "M", energy: 7 },
                { key: "pablomaia", name: "Pablo Maia", position: "M", energy: 6 },
                { key: "lucasmoura", name: "Lucas Moura", position: "A", energy: 8 },
                { key: "calleri", name: "Calleri", position: "A", energy: 8 },
                { key: "luciano", name: "Luciano", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "coronel", name: "Coronel", position: "Q", energy: 6 },
                { key: "toloi", name: "Toloi", position: "D", energy: 7 },
                { key: "danielzinho", name: "Danielzinho", position: "M", energy: 6 },
                { key: "cauly", name: "Cauly", position: "M", energy: 6 },
                { key: "ferreira", name: "Ferreira", position: "A", energy: 6 }
            ]
        },
        {
            id: "santos",
            name: "Santos",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "brazao", name: "Brazao", position: "Q", energy: 7 },
                { key: "rodinei", name: "Rodinei", position: "D", energy: 6 },
                { key: "verissimo", name: "Verissimo", position: "D", energy: 7 },
                { key: "luanperes", name: "Luan Peres", position: "D", energy: 6 },
                { key: "escobar", name: "Escobar", position: "D", energy: 6 },
                { key: "arao", name: "Arao", position: "M", energy: 7 },
                { key: "oliva", name: "Oliva", position: "M", energy: 6 },
                { key: "coutinho", name: "Coutinho", position: "M", energy: 7 },
                { key: "rollheiser", name: "Rollheiser", position: "A", energy: 7 },
                { key: "gabrielb", name: "Gabriel B", position: "A", energy: 7 },
                { key: "neymar", name: "Neymar", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "diogenes", name: "Diogenes", position: "Q", energy: 5 },
                { key: "igor", name: "Igor", position: "D", energy: 6 },
                { key: "bontempo", name: "Bontempo", position: "M", energy: 6 },
                { key: "thaciano", name: "Thaciano", position: "M", energy: 6 },
                { key: "rony", name: "Rony", position: "A", energy: 7 }
            ]
        },
        {
            id: "fluminense",
            name: "Fluminense",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(345, 60%, 32%)", "hsl(145, 55%, 30%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(345, 60%, 32%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "fabio", name: "Fabio", position: "Q", energy: 7 },
                { key: "samuelxavier", name: "Samuel Xavier", position: "D", energy: 6 },
                { key: "thiagosilva", name: "Thiago Silva", position: "D", energy: 7 },
                { key: "freytes", name: "Freytes", position: "D", energy: 6 },
                { key: "arana", name: "Arana", position: "D", energy: 7 },
                { key: "martinelli", name: "Martinelli", position: "M", energy: 7 },
                { key: "hercules", name: "Hercules", position: "M", energy: 6 },
                { key: "acosta", name: "Acosta", position: "M", energy: 8 },
                { key: "canobbio", name: "Canobbio", position: "A", energy: 7 },
                { key: "hulk", name: "Hulk", position: "A", energy: 8 },
                { key: "serna", name: "Serna", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "vitoreudes", name: "Vitor Eudes", position: "Q", energy: 5 },
                { key: "ignacio", name: "Ignacio", position: "D", energy: 6 },
                { key: "ganso", name: "Ganso", position: "M", energy: 7 },
                { key: "nonato", name: "Nonato", position: "M", energy: 6 },
                { key: "soteldo", name: "Soteldo", position: "A", energy: 7 }
            ]
        },
        {
            id: "gremio",
            name: "Gremio",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(205, 75%, 45%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(205, 75%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "weverton", name: "Weverton", position: "Q", energy: 7 },
                { key: "gustavomartins", name: "Gustavo Martins", position: "D", energy: 6 },
                { key: "balbuena", name: "Balbuena", position: "D", energy: 7 },
                { key: "kannemann", name: "Kannemann", position: "D", energy: 7 },
                { key: "marlon", name: "Marlon", position: "D", energy: 6 },
                { key: "villasanti", name: "Villasanti", position: "M", energy: 7 },
                { key: "noriega", name: "Noriega", position: "M", energy: 6 },
                { key: "nardoni", name: "Nardoni", position: "M", energy: 6 },
                { key: "amuzu", name: "Amuzu", position: "A", energy: 7 },
                { key: "carlosvinicius", name: "Carlos Vinicius", position: "A", energy: 7 },
                { key: "pavon", name: "Pavon", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "grando", name: "Grando", position: "Q", energy: 5 },
                { key: "wagnerl", name: "Wagner L", position: "D", energy: 6 },
                { key: "dodi", name: "Dodi", position: "M", energy: 6 },
                { key: "tete", name: "Tete", position: "A", energy: 7 },
                { key: "braithwaite", name: "Braithwaite", position: "A", energy: 7 }
            ]
        },
        {
            id: "internacional",
            name: "Internacional",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(355, 80%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "rochet", name: "Rochet", position: "Q", energy: 7 },
                { key: "mercado", name: "Mercado", position: "D", energy: 6 },
                { key: "maripan", name: "Maripan", position: "D", energy: 7 },
                { key: "torres", name: "Torres", position: "D", energy: 6 },
                { key: "bernabei", name: "Bernabei", position: "D", energy: 7 },
                { key: "villagra", name: "Villagra", position: "M", energy: 6 },
                { key: "brunogomes", name: "Bruno Gomes", position: "M", energy: 6 },
                { key: "alanpatrick", name: "Alan Patrick", position: "M", energy: 8 },
                { key: "carbonero", name: "Carbonero", position: "A", energy: 7 },
                { key: "alerrandro", name: "Alerrandro", position: "A", energy: 7 },
                { key: "vitinho", name: "Vitinho", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "anthoni", name: "Anthoni", position: "Q", energy: 6 },
                { key: "bahia", name: "Bahia", position: "D", energy: 6 },
                { key: "brunohenrique", name: "Bruno Henrique", position: "M", energy: 6 },
                { key: "thiagomaia", name: "Thiago Maia", position: "M", energy: 6 },
                { key: "aguirre", name: "Aguirre", position: "A", energy: 6 }
            ]
        },
        {
            id: "manunited",
            name: "M United",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(355, 85%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(355, 85%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "lammens", name: "Lammens", position: "Q", energy: 7 },
                { key: "dalot", name: "Dalot", position: "D", energy: 7 },
                { key: "maguire", name: "Maguire", position: "D", energy: 7 },
                { key: "martinezl", name: "Martinez L", position: "D", energy: 8 },
                { key: "shaw", name: "Shaw", position: "D", energy: 7 },
                { key: "mainoo", name: "Mainoo", position: "M", energy: 8 },
                { key: "tielemans", name: "Tielemans", position: "M", energy: 7 },
                { key: "fernandes", name: "Fernandes", position: "M", energy: 9 },
                { key: "mbeumo", name: "Mbeumo", position: "A", energy: 8 },
                { key: "cunha", name: "Cunha", position: "A", energy: 8 },
                { key: "diallo", name: "Diallo", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "darlow", name: "Darlow", position: "Q", energy: 5 },
                { key: "yoro", name: "Yoro", position: "D", energy: 7 },
                { key: "mount", name: "Mount", position: "M", energy: 7 },
                { key: "baleba", name: "Baleba", position: "M", energy: 7 },
                { key: "sesko", name: "Sesko", position: "A", energy: 7 }
            ]
        },
        {
            id: "liverpool",
            name: "Liverpool",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(350, 80%, 38%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(350, 80%, 38%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "alisson", name: "Alisson", position: "Q", energy: 9 },
                { key: "frimpong", name: "Frimpong", position: "D", energy: 7 },
                { key: "vandijk", name: "Van Dijk", position: "D", energy: 9 },
                { key: "araujo", name: "Araujo", position: "D", energy: 8 },
                { key: "kerkez", name: "Kerkez", position: "D", energy: 7 },
                { key: "macallister", name: "Mac Allister", position: "M", energy: 8 },
                { key: "wirtz", name: "Wirtz", position: "M", energy: 9 },
                { key: "szoboszlai", name: "Szoboszlai", position: "M", energy: 8 },
                { key: "barcola", name: "Barcola", position: "A", energy: 8 },
                { key: "isak", name: "Isak", position: "A", energy: 9 },
                { key: "gakpo", name: "Gakpo", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "mamardashvili", name: "Mamardashvili", position: "Q", energy: 7 },
                { key: "jacquet", name: "Jacquet", position: "D", energy: 7 },
                { key: "gravenberch", name: "Gravenberch", position: "M", energy: 8 },
                { key: "nyoni", name: "Nyoni", position: "M", energy: 6 },
                { key: "ekitike", name: "Ekitike", position: "A", energy: 8 }
            ]
        },
        {
            id: "arsenal",
            name: "Arsenal",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(0, 85%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(50, 90%, 60%)", "hsl(220, 60%, 25%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "raya", name: "Raya", position: "Q", energy: 8 },
                { key: "timber", name: "Timber", position: "D", energy: 8 },
                { key: "saliba", name: "Saliba", position: "D", energy: 9 },
                { key: "gabriel", name: "Gabriel", position: "D", energy: 8 },
                { key: "calafiori", name: "Calafiori", position: "D", energy: 7 },
                { key: "rice", name: "Rice", position: "M", energy: 9 },
                { key: "zubimendi", name: "Zubimendi", position: "M", energy: 8 },
                { key: "odegaard", name: "Odegaard", position: "M", energy: 8 },
                { key: "saka", name: "Saka", position: "A", energy: 9 },
                { key: "gyokeres", name: "Gyokeres", position: "A", energy: 8 },
                { key: "eze", name: "Eze", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "kepa", name: "Kepa", position: "Q", energy: 7 },
                { key: "white", name: "White", position: "D", energy: 7 },
                { key: "guimaraes", name: "Guimaraes", position: "M", energy: 8 },
                { key: "merino", name: "Merino", position: "M", energy: 7 },
                { key: "havertz", name: "Havertz", position: "A", energy: 8 }
            ]
        },
        {
            id: "chelsea",
            name: "Chelsea",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(225, 75%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(225, 75%, 35%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "martineze", name: "Martinez E", position: "Q", energy: 8 },
                { key: "james", name: "James", position: "D", energy: 8 },
                { key: "fofana", name: "Fofana", position: "D", energy: 7 },
                { key: "colwill", name: "Colwill", position: "D", energy: 8 },
                { key: "hato", name: "Hato", position: "D", energy: 7 },
                { key: "caicedo", name: "Caicedo", position: "M", energy: 9 },
                { key: "rogers", name: "Rogers", position: "M", energy: 8 },
                { key: "palmer", name: "Palmer", position: "M", energy: 9 },
                { key: "neto", name: "Neto", position: "A", energy: 8 },
                { key: "joaopedro", name: "Joao Pedro", position: "A", energy: 8 },
                { key: "estevao", name: "Estevao", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "penders", name: "Penders", position: "Q", energy: 6 },
                { key: "gusto", name: "Gusto", position: "D", energy: 7 },
                { key: "lavia", name: "Lavia", position: "M", energy: 7 },
                { key: "henderson", name: "Henderson", position: "M", energy: 7 },
                { key: "welbeck", name: "Welbeck", position: "A", energy: 7 }
            ]
        },
        {
            id: "mancity",
            name: "M City",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(200, 70%, 70%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(200, 70%, 70%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "donnarumma", name: "Donnarumma", position: "Q", energy: 9 },
                { key: "oreilly", name: "O Reilly", position: "D", energy: 7 },
                { key: "dias", name: "Dias", position: "D", energy: 8 },
                { key: "guehi", name: "Guehi", position: "D", energy: 8 },
                { key: "gvardiol", name: "Gvardiol", position: "D", energy: 8 },
                { key: "anderson", name: "Anderson", position: "M", energy: 8 },
                { key: "cherki", name: "Cherki", position: "M", energy: 8 },
                { key: "foden", name: "Foden", position: "M", energy: 8 },
                { key: "semenyo", name: "Semenyo", position: "A", energy: 8 },
                { key: "haaland", name: "Haaland", position: "A", energy: 9 },
                { key: "doku", name: "Doku", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "rulli", name: "Rulli", position: "Q", energy: 6 },
                { key: "khusanov", name: "Khusanov", position: "D", energy: 7 },
                { key: "nunes", name: "Nunes", position: "M", energy: 7 },
                { key: "kovacic", name: "Kovacic", position: "M", energy: 7 },
                { key: "ndiaye", name: "Ndiaye", position: "A", energy: 7 }
            ]
        },
        {
            id: "tottenham",
            name: "Tottenham",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(230, 55%, 20%)"],
                "away-kit": ["hsl(230, 55%, 20%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "kinsky", name: "Kinsky", position: "Q", energy: 7 },
                { key: "porro", name: "Porro", position: "D", energy: 8 },
                { key: "vandeven", name: "Van de Ven", position: "D", energy: 8 },
                { key: "vanhecke", name: "Van Hecke", position: "D", energy: 7 },
                { key: "robertson", name: "Robertson", position: "D", energy: 7 },
                { key: "tonali", name: "Tonali", position: "M", energy: 8 },
                { key: "fernandes", name: "Fernandes", position: "M", energy: 7 },
                { key: "maddison", name: "Maddison", position: "M", energy: 8 },
                { key: "kudus", name: "Kudus", position: "A", energy: 8 },
                { key: "solanke", name: "Solanke", position: "A", energy: 7 },
                { key: "marmoush", name: "Marmoush", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "dubravka", name: "Dubravka", position: "Q", energy: 6 },
                { key: "udogie", name: "Udogie", position: "D", energy: 7 },
                { key: "gallagher", name: "Gallagher", position: "M", energy: 7 },
                { key: "bentancur", name: "Bentancur", position: "M", energy: 7 },
                { key: "tel", name: "Tel", position: "A", energy: 7 }
            ]
        },
        {
            id: "newcastle",
            name: "Newcastle",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(0, 0%, 10%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "hornicek", name: "Hornicek", position: "Q", energy: 6 },
                { key: "dedic", name: "Dedic", position: "D", energy: 7 },
                { key: "thiaw", name: "Thiaw", position: "D", energy: 7 },
                { key: "botman", name: "Botman", position: "D", energy: 7 },
                { key: "hall", name: "Hall", position: "D", energy: 7 },
                { key: "miley", name: "Miley", position: "M", energy: 7 },
                { key: "gonzalezn", name: "Gonzalez N", position: "M", energy: 7 },
                { key: "willock", name: "Willock", position: "M", energy: 7 },
                { key: "barnes", name: "Barnes", position: "A", energy: 7 },
                { key: "wissa", name: "Wissa", position: "A", energy: 8 },
                { key: "elanga", name: "Elanga", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "pope", name: "Pope", position: "Q", energy: 7 },
                { key: "burn", name: "Burn", position: "D", energy: 7 },
                { key: "joelinton", name: "Joelinton", position: "M", energy: 7 },
                { key: "murphy", name: "Murphy", position: "M", energy: 7 },
                { key: "osula", name: "Osula", position: "A", energy: 6 }
            ]
        },
        {
            id: "astonvilla",
            name: "Aston Villa",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(340, 60%, 32%)", "hsl(200, 70%, 65%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(340, 60%, 32%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "suzuki", name: "Suzuki", position: "Q", energy: 7 },
                { key: "cash", name: "Cash", position: "D", energy: 7 },
                { key: "lindelof", name: "Lindelof", position: "D", energy: 7 },
                { key: "torres", name: "Torres", position: "D", energy: 7 },
                { key: "maatsen", name: "Maatsen", position: "D", energy: 7 },
                { key: "kamara", name: "Kamara", position: "M", energy: 8 },
                { key: "mcginn", name: "McGinn", position: "M", energy: 8 },
                { key: "goretzka", name: "Goretzka", position: "M", energy: 7 },
                { key: "buendia", name: "Buendia", position: "A", energy: 7 },
                { key: "jackson", name: "Jackson", position: "A", energy: 8 },
                { key: "garnacho", name: "Garnacho", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "bizot", name: "Bizot", position: "Q", energy: 6 },
                { key: "mings", name: "Mings", position: "D", energy: 7 },
                { key: "barkley", name: "Barkley", position: "M", energy: 7 },
                { key: "gomes", name: "Gomes", position: "M", energy: 7 },
                { key: "abraham", name: "Abraham", position: "A", energy: 7 }
            ]
        },
        {
            id: "psg",
            name: "Paris SG",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(225, 65%, 22%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(225, 65%, 22%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "safonov", name: "Safonov", position: "Q", energy: 7 },
                { key: "hakimi", name: "Hakimi", position: "D", energy: 9 },
                { key: "marquinhos", name: "Marquinhos", position: "D", energy: 8 },
                { key: "pacho", name: "Pacho", position: "D", energy: 8 },
                { key: "mendes", name: "Mendes", position: "D", energy: 9 },
                { key: "neves", name: "Neves", position: "M", energy: 8 },
                { key: "vitinha", name: "Vitinha", position: "M", energy: 9 },
                { key: "ruiz", name: "Ruiz", position: "M", energy: 8 },
                { key: "doue", name: "Doue", position: "A", energy: 8 },
                { key: "dembele", name: "Dembele", position: "A", energy: 9 },
                { key: "kvaratskhelia", name: "Kvaratskhelia", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "chevalier", name: "Chevalier", position: "Q", energy: 7 },
                { key: "zabarnyi", name: "Zabarnyi", position: "D", energy: 7 },
                { key: "zaireemery", name: "Zaire Emery", position: "M", energy: 8 },
                { key: "akliouche", name: "Akliouche", position: "M", energy: 7 },
                { key: "torres", name: "Torres", position: "A", energy: 8 }
            ]
        },
        {
            id: "marseille",
            name: "Marseille",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(200, 75%, 55%)"],
                "away-kit": ["hsl(200, 75%, 55%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "delange", name: "De Lange", position: "Q", energy: 6 },
                { key: "eganriley", name: "Egan Riley", position: "D", energy: 6 },
                { key: "aguerd", name: "Aguerd", position: "D", energy: 7 },
                { key: "cornelius", name: "Cornelius", position: "D", energy: 6 },
                { key: "emerson", name: "Emerson", position: "D", energy: 7 },
                { key: "hojbjerg", name: "Hojbjerg", position: "M", energy: 7 },
                { key: "abdelli", name: "Abdelli", position: "M", energy: 7 },
                { key: "gomes", name: "Gomes", position: "M", energy: 7 },
                { key: "weah", name: "Weah", position: "A", energy: 7 },
                { key: "gouiri", name: "Gouiri", position: "A", energy: 8 },
                { key: "paixao", name: "Paixao", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "vermot", name: "Vermot", position: "Q", energy: 5 },
                { key: "garcia", name: "Garcia", position: "D", energy: 6 },
                { key: "kondogbia", name: "Kondogbia", position: "M", energy: 7 },
                { key: "harit", name: "Harit", position: "M", energy: 7 },
                { key: "maupay", name: "Maupay", position: "A", energy: 6 }
            ]
        },
        {
            id: "lyon",
            name: "Lyon",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(225, 65%, 35%)"],
                "away-kit": ["hsl(225, 65%, 35%)", "hsl(355, 75%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "greif", name: "Greif", position: "Q", energy: 7 },
                { key: "athekame", name: "Athekame", position: "D", energy: 6 },
                { key: "niakhate", name: "Niakhate", position: "D", energy: 7 },
                { key: "bacher", name: "Bacher", position: "D", energy: 6 },
                { key: "abner", name: "Abner", position: "D", energy: 6 },
                { key: "morton", name: "Morton", position: "M", energy: 7 },
                { key: "tolisso", name: "Tolisso", position: "M", energy: 7 },
                { key: "sulc", name: "Sulc", position: "M", energy: 7 },
                { key: "nuamah", name: "Nuamah", position: "A", energy: 7 },
                { key: "openda", name: "Openda", position: "A", energy: 8 },
                { key: "nakamura", name: "Nakamura", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "descamps", name: "Descamps", position: "Q", energy: 6 },
                { key: "tagliafico", name: "Tagliafico", position: "D", energy: 7 },
                { key: "bidstrup", name: "Bidstrup", position: "M", energy: 6 },
                { key: "tessmann", name: "Tessmann", position: "M", energy: 6 },
                { key: "duranville", name: "Duranville", position: "A", energy: 6 }
            ]
        },
        {
            id: "monaco",
            name: "Monaco",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(355, 80%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "hradecky", name: "Hradecky", position: "Q", energy: 7 },
                { key: "vanderson", name: "Vanderson", position: "D", energy: 7 },
                { key: "dier", name: "Dier", position: "D", energy: 7 },
                { key: "sane", name: "Sane", position: "D", energy: 6 },
                { key: "nazinho", name: "Nazinho", position: "D", energy: 6 },
                { key: "zakaria", name: "Zakaria", position: "M", energy: 8 },
                { key: "camara", name: "Camara", position: "M", energy: 7 },
                { key: "golovin", name: "Golovin", position: "M", energy: 8 },
                { key: "abline", name: "Abline", position: "A", energy: 7 },
                { key: "balogun", name: "Balogun", position: "A", energy: 7 },
                { key: "brunner", name: "Brunner", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "kohn", name: "Kohn", position: "Q", energy: 6 },
                { key: "salisu", name: "Salisu", position: "D", energy: 6 },
                { key: "coulibaly", name: "Coulibaly", position: "M", energy: 6 },
                { key: "minamino", name: "Minamino", position: "M", energy: 7 },
                { key: "fati", name: "Fati", position: "A", energy: 7 }
            ]
        },
        {
            id: "lille",
            name: "Lille",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 75%, 42%)", "hsl(225, 60%, 25%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 75%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "ozer", name: "Ozer", position: "Q", energy: 6 },
                { key: "santos", name: "Santos", position: "D", energy: 6 },
                { key: "ngoy", name: "Ngoy", position: "D", energy: 6 },
                { key: "alexsandro", name: "Alexsandro", position: "D", energy: 7 },
                { key: "perraud", name: "Perraud", position: "D", energy: 6 },
                { key: "andre", name: "Andre", position: "M", energy: 7 },
                { key: "mukau", name: "Mukau", position: "M", energy: 6 },
                { key: "haraldsson", name: "Haraldsson", position: "M", energy: 7 },
                { key: "bakwa", name: "Bakwa", position: "A", energy: 7 },
                { key: "giroud", name: "Giroud", position: "A", energy: 7 },
                { key: "mbappee", name: "Mbappe E", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "gill", name: "Gill", position: "Q", energy: 6 },
                { key: "verdonk", name: "Verdonk", position: "D", energy: 6 },
                { key: "bentaleb", name: "Bentaleb", position: "M", energy: 6 },
                { key: "kjaergaard", name: "Kjaergaard", position: "M", energy: 6 },
                { key: "ueda", name: "Ueda", position: "A", energy: 6 }
            ]
        },
        {
            id: "nice",
            name: "Nice",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 75%, 40%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 75%, 40%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "diouf", name: "Diouf", position: "Q", energy: 6 },
                { key: "clauss", name: "Clauss", position: "D", energy: 7 },
                { key: "abdelmoneim", name: "Abdelmoneim", position: "D", energy: 6 },
                { key: "mendy", name: "Mendy", position: "D", energy: 6 },
                { key: "nkounkou", name: "Nkounkou", position: "D", energy: 6 },
                { key: "ndayishimiye", name: "Ndayishimiye", position: "M", energy: 7 },
                { key: "witsel", name: "Witsel", position: "M", energy: 6 },
                { key: "diop", name: "Diop", position: "M", energy: 7 },
                { key: "wahi", name: "Wahi", position: "A", energy: 6 },
                { key: "amoura", name: "Amoura", position: "A", energy: 7 },
                { key: "jansson", name: "Jansson", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "boulhendi", name: "Boulhendi", position: "Q", energy: 5 },
                { key: "seidu", name: "Seidu", position: "D", energy: 6 },
                { key: "boudaoui", name: "Boudaoui", position: "M", energy: 6 },
                { key: "sanson", name: "Sanson", position: "M", energy: 6 },
                { key: "ngoumou", name: "Ngoumou", position: "A", energy: 6 }
            ]
        },
        {
            id: "lens",
            name: "Lens",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(48, 95%, 55%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(48, 95%, 55%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "risser", name: "Risser", position: "Q", energy: 7 },
                { key: "aguilar", name: "Aguilar", position: "D", energy: 6 },
                { key: "todibo", name: "Todibo", position: "D", energy: 7 },
                { key: "ganiou", name: "Ganiou", position: "D", energy: 6 },
                { key: "udol", name: "Udol", position: "D", energy: 6 },
                { key: "haidara", name: "Haidara", position: "M", energy: 6 },
                { key: "bulatovic", name: "Bulatovic", position: "M", energy: 6 },
                { key: "cuisance", name: "Cuisance", position: "M", energy: 6 },
                { key: "thauvin", name: "Thauvin", position: "A", energy: 8 },
                { key: "edouard", name: "Edouard", position: "A", energy: 7 },
                { key: "sima", name: "Sima", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "gorgelin", name: "Gorgelin", position: "Q", energy: 5 },
                { key: "baidoo", name: "Baidoo", position: "D", energy: 6 },
                { key: "hazard", name: "Hazard", position: "M", energy: 6 },
                { key: "titraoui", name: "Titraoui", position: "M", energy: 6 },
                { key: "sotoca", name: "Sotoca", position: "A", energy: 6 }
            ]
        },
        {
            id: "rennes",
            name: "Rennes",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 80%, 42%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "samba", name: "Samba", position: "Q", energy: 7 },
                { key: "reynolds", name: "Reynolds", position: "D", energy: 6 },
                { key: "cresswell", name: "Cresswell", position: "D", energy: 6 },
                { key: "rouault", name: "Rouault", position: "D", energy: 6 },
                { key: "merlin", name: "Merlin", position: "D", energy: 6 },
                { key: "rongier", name: "Rongier", position: "M", energy: 7 },
                { key: "camara", name: "Camara", position: "M", energy: 6 },
                { key: "szymanski", name: "Szymanski", position: "M", energy: 7 },
                { key: "blas", name: "Blas", position: "A", energy: 7 },
                { key: "lepaul", name: "Lepaul", position: "A", energy: 7 },
                { key: "altamari", name: "Al Tamari", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "lemaitre", name: "Lemaitre", position: "Q", energy: 5 },
                { key: "nagida", name: "Nagida", position: "D", energy: 6 },
                { key: "thomasson", name: "Thomasson", position: "M", energy: 6 },
                { key: "frankowski", name: "Frankowski", position: "M", energy: 6 },
                { key: "dia", name: "Dia", position: "A", energy: 6 }
            ]
        },
        {
            id: "bayern",
            name: "B Munich",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(355, 85%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 85%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "neuer", name: "Neuer", position: "Q", energy: 8 },
                { key: "stanisic", name: "Stanisic", position: "D", energy: 7 },
                { key: "upamecano", name: "Upamecano", position: "D", energy: 8 },
                { key: "tah", name: "Tah", position: "D", energy: 8 },
                { key: "davies", name: "Davies", position: "D", energy: 8 },
                { key: "kimmich", name: "Kimmich", position: "M", energy: 9 },
                { key: "pavlovic", name: "Pavlovic", position: "M", energy: 8 },
                { key: "musiala", name: "Musiala", position: "M", energy: 9 },
                { key: "olise", name: "Olise", position: "A", energy: 9 },
                { key: "kane", name: "Kane", position: "A", energy: 9 },
                { key: "diaz", name: "Diaz", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "urbig", name: "Urbig", position: "Q", energy: 6 },
                { key: "kim", name: "Kim", position: "D", energy: 8 },
                { key: "laimer", name: "Laimer", position: "M", energy: 7 },
                { key: "karl", name: "Karl", position: "M", energy: 7 },
                { key: "gnabry", name: "Gnabry", position: "A", energy: 7 }
            ]
        },
        {
            id: "dortmund",
            name: "B Dortmund",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(50, 95%, 55%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(50, 95%, 55%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "kobel", name: "Kobel", position: "Q", energy: 8 },
                { key: "ryerson", name: "Ryerson", position: "D", energy: 7 },
                { key: "anton", name: "Anton", position: "D", energy: 7 },
                { key: "schlotterbeck", name: "Schlotterbeck", position: "D", energy: 8 },
                { key: "svensson", name: "Svensson", position: "D", energy: 7 },
                { key: "bellingham", name: "Bellingham", position: "M", energy: 7 },
                { key: "nmecha", name: "Nmecha", position: "M", energy: 7 },
                { key: "veerman", name: "Veerman", position: "M", energy: 7 },
                { key: "nwaneri", name: "Nwaneri", position: "A", energy: 7 },
                { key: "guirassy", name: "Guirassy", position: "A", energy: 8 },
                { key: "beier", name: "Beier", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "meyer", name: "Meyer", position: "Q", energy: 5 },
                { key: "bensebaini", name: "Bensebaini", position: "D", energy: 6 },
                { key: "sabitzer", name: "Sabitzer", position: "M", energy: 7 },
                { key: "karetsas", name: "Karetsas", position: "M", energy: 6 },
                { key: "silva", name: "Silva", position: "A", energy: 6 }
            ]
        },
        {
            id: "leverkusen",
            name: "Leverkusen",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(355, 85%, 45%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 85%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "flekken", name: "Flekken", position: "Q", energy: 7 },
                { key: "vazquez", name: "Vazquez", position: "D", energy: 6 },
                { key: "quansah", name: "Quansah", position: "D", energy: 7 },
                { key: "tapsoba", name: "Tapsoba", position: "D", energy: 7 },
                { key: "gutierrez", name: "Gutierrez", position: "D", energy: 7 },
                { key: "fernandez", name: "Fernandez", position: "M", energy: 7 },
                { key: "garcia", name: "Garcia", position: "M", energy: 8 },
                { key: "tillman", name: "Tillman", position: "M", energy: 7 },
                { key: "maza", name: "Maza", position: "A", energy: 7 },
                { key: "schick", name: "Schick", position: "A", energy: 8 },
                { key: "diaby", name: "Diaby", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "blaswich", name: "Blaswich", position: "Q", energy: 6 },
                { key: "medina", name: "Medina", position: "D", energy: 7 },
                { key: "andrich", name: "Andrich", position: "M", energy: 7 },
                { key: "hofmann", name: "Hofmann", position: "M", energy: 6 },
                { key: "kofane", name: "Kofane", position: "A", energy: 6 }
            ]
        },
        {
            id: "leipzig",
            name: "RB Leipzig",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(225, 60%, 22%)", "hsl(355, 80%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "vandevoordt", name: "Vandevoordt", position: "Q", energy: 7 },
                { key: "baku", name: "Baku", position: "D", energy: 7 },
                { key: "orban", name: "Orban", position: "D", energy: 7 },
                { key: "lukeba", name: "Lukeba", position: "D", energy: 7 },
                { key: "raum", name: "Raum", position: "D", energy: 7 },
                { key: "seiwald", name: "Seiwald", position: "M", energy: 7 },
                { key: "elaynaoui", name: "El Aynaoui", position: "M", energy: 7 },
                { key: "banzuzi", name: "Banzuzi", position: "M", energy: 7 },
                { key: "nusa", name: "Nusa", position: "A", energy: 7 },
                { key: "nkunku", name: "Nkunku", position: "A", energy: 8 },
                { key: "bakayoko", name: "Bakayoko", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "nyland", name: "Nyland", position: "Q", energy: 6 },
                { key: "henrichs", name: "Henrichs", position: "D", energy: 6 },
                { key: "reitz", name: "Reitz", position: "M", energy: 7 },
                { key: "baumgartner", name: "Baumgartner", position: "M", energy: 7 },
                { key: "romulo", name: "Romulo", position: "A", energy: 6 }
            ]
        },
        {
            id: "stuttgart",
            name: "Stuttgart",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(355, 80%, 45%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "bredlow", name: "Bredlow", position: "Q", energy: 6 },
                { key: "vagnoman", name: "Vagnoman", position: "D", energy: 6 },
                { key: "jeltsch", name: "Jeltsch", position: "D", energy: 7 },
                { key: "chabot", name: "Chabot", position: "D", energy: 7 },
                { key: "mittelstadt", name: "Mittelstadt", position: "D", energy: 7 },
                { key: "stiller", name: "Stiller", position: "M", energy: 8 },
                { key: "karazor", name: "Karazor", position: "M", energy: 6 },
                { key: "elkhannouss", name: "El Khannouss", position: "M", energy: 7 },
                { key: "fuhrich", name: "Fuhrich", position: "A", energy: 7 },
                { key: "undav", name: "Undav", position: "A", energy: 8 },
                { key: "demirovic", name: "Demirovic", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "seimen", name: "Seimen", position: "Q", energy: 5 },
                { key: "hendriks", name: "Hendriks", position: "D", energy: 6 },
                { key: "promel", name: "Promel", position: "M", energy: 6 },
                { key: "nartey", name: "Nartey", position: "M", energy: 6 },
                { key: "leweling", name: "Leweling", position: "A", energy: 7 }
            ]
        },
        {
            id: "frankfurt",
            name: "E Frankfurt",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 10%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "atubolu", name: "Atubolu", position: "Q", energy: 7 },
                { key: "baum", name: "Baum", position: "D", energy: 6 },
                { key: "koch", name: "Koch", position: "D", energy: 7 },
                { key: "brassier", name: "Brassier", position: "D", energy: 6 },
                { key: "kosugi", name: "Kosugi", position: "D", energy: 6 },
                { key: "onyedika", name: "Onyedika", position: "M", energy: 7 },
                { key: "gotze", name: "Gotze", position: "M", energy: 7 },
                { key: "uzun", name: "Uzun", position: "M", energy: 7 },
                { key: "doan", name: "Doan", position: "A", energy: 7 },
                { key: "burkardt", name: "Burkardt", position: "A", energy: 8 },
                { key: "knauff", name: "Knauff", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "grahl", name: "Grahl", position: "Q", energy: 5 },
                { key: "collins", name: "Collins", position: "D", energy: 6 },
                { key: "chaibi", name: "Chaibi", position: "M", energy: 6 },
                { key: "aseko", name: "Aseko", position: "M", energy: 6 },
                { key: "ebnoutalib", name: "Ebnoutalib", position: "A", energy: 6 }
            ]
        },
        {
            id: "gladbach",
            name: "M Gladbach",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(145, 55%, 30%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(145, 55%, 30%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "nicolas", name: "Nicolas", position: "Q", energy: 7 },
                { key: "scally", name: "Scally", position: "D", energy: 6 },
                { key: "diks", name: "Diks", position: "D", energy: 6 },
                { key: "itakura", name: "Itakura", position: "D", energy: 7 },
                { key: "ullrich", name: "Ullrich", position: "D", energy: 6 },
                { key: "sander", name: "Sander", position: "M", energy: 6 },
                { key: "neuhaus", name: "Neuhaus", position: "M", energy: 7 },
                { key: "stoger", name: "Stoger", position: "M", energy: 7 },
                { key: "honorat", name: "Honorat", position: "A", energy: 7 },
                { key: "kleindienst", name: "Kleindienst", position: "A", energy: 7 },
                { key: "hack", name: "Hack", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "olschowsky", name: "Olschowsky", position: "Q", energy: 5 },
                { key: "hashioka", name: "Hashioka", position: "D", energy: 6 },
                { key: "bolin", name: "Bolin", position: "M", energy: 6 },
                { key: "mohya", name: "Mohya", position: "M", energy: 6 },
                { key: "machino", name: "Machino", position: "A", energy: 6 }
            ]
        },
        {
            id: "werder",
            name: "W Bremen",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(150, 60%, 30%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(150, 60%, 30%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "hein", name: "Hein", position: "Q", energy: 6 },
                { key: "weiser", name: "Weiser", position: "D", energy: 6 },
                { key: "pieper", name: "Pieper", position: "D", energy: 6 },
                { key: "friedl", name: "Friedl", position: "D", energy: 7 },
                { key: "deman", name: "Deman", position: "D", energy: 6 },
                { key: "stage", name: "Stage", position: "M", energy: 7 },
                { key: "reis", name: "Reis", position: "M", energy: 6 },
                { key: "lynen", name: "Lynen", position: "M", energy: 6 },
                { key: "grull", name: "Grull", position: "A", energy: 6 },
                { key: "fullkrug", name: "Fullkrug", position: "A", energy: 7 },
                { key: "dinkci", name: "Dinkci", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "kolke", name: "Kolke", position: "Q", energy: 5 },
                { key: "stark", name: "Stark", position: "D", energy: 6 },
                { key: "regeer", name: "Regeer", position: "M", energy: 6 },
                { key: "alvero", name: "Alvero", position: "M", energy: 6 },
                { key: "njinmah", name: "Njinmah", position: "A", energy: 6 }
            ]
        },
        {
            id: "juventus",
            name: "Juventus",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(48, 85%, 55%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "vicario", name: "Vicario", position: "Q", energy: 7 },
                { key: "kalulu", name: "Kalulu", position: "D", energy: 7 },
                { key: "bremer", name: "Bremer", position: "D", energy: 8 },
                { key: "lucumi", name: "Lucumi", position: "D", energy: 7 },
                { key: "cambiaso", name: "Cambiaso", position: "D", energy: 7 },
                { key: "locatelli", name: "Locatelli", position: "M", energy: 7 },
                { key: "douglasluiz", name: "Douglas Luiz", position: "M", energy: 7 },
                { key: "koopmeiners", name: "Koopmeiners", position: "M", energy: 7 },
                { key: "conceicao", name: "Conceicao", position: "A", energy: 7 },
                { key: "kolomuani", name: "Kolo Muani", position: "A", energy: 8 },
                { key: "yildiz", name: "Yildiz", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "grabara", name: "Grabara", position: "Q", energy: 6 },
                { key: "gatti", name: "Gatti", position: "D", energy: 7 },
                { key: "mckennie", name: "McKennie", position: "M", energy: 7 },
                { key: "thuram", name: "Thuram", position: "M", energy: 7 },
                { key: "woltemade", name: "Woltemade", position: "A", energy: 7 }
            ]
        },
        {
            id: "inter",
            name: "Inter M",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(215, 75%, 35%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(215, 75%, 35%)"]
            },
            strategy: "3-5-2",
            lineup: [
                { key: "martinezj", name: "Martinez J", position: "Q", energy: 7 },
                { key: "akanji", name: "Akanji", position: "D", energy: 7 },
                { key: "bastoni", name: "Bastoni", position: "D", energy: 8 },
                { key: "bisseck", name: "Bisseck", position: "D", energy: 7 },
                { key: "diouf", name: "Diouf", position: "M", energy: 6 },
                { key: "barella", name: "Barella", position: "M", energy: 8 },
                { key: "calhanoglu", name: "Calhanoglu", position: "M", energy: 8 },
                { key: "sucic", name: "Sucic", position: "M", energy: 7 },
                { key: "dimarco", name: "Dimarco", position: "M", energy: 8 },
                { key: "martinezl", name: "Martinez L", position: "A", energy: 9 },
                { key: "thuram", name: "Thuram", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "provedel", name: "Provedel", position: "Q", energy: 6 },
                { key: "stones", name: "Stones", position: "D", energy: 7 },
                { key: "mkhitaryan", name: "Mkhitaryan", position: "M", energy: 7 },
                { key: "zielinski", name: "Zielinski", position: "M", energy: 7 },
                { key: "esposito", name: "Esposito", position: "A", energy: 7 }
            ]
        },
        {
            id: "milan",
            name: "AC Milan",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(355, 80%, 42%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 42%)"]
            },
            strategy: "3-5-2",
            lineup: [
                { key: "maignan", name: "Maignan", position: "Q", energy: 8 },
                { key: "dewinter", name: "De Winter", position: "D", energy: 7 },
                { key: "gila", name: "Gila", position: "D", energy: 7 },
                { key: "pavlovic", name: "Pavlovic", position: "D", energy: 7 },
                { key: "musah", name: "Musah", position: "M", energy: 7 },
                { key: "jashari", name: "Jashari", position: "M", energy: 7 },
                { key: "modric", name: "Modric", position: "M", energy: 8 },
                { key: "rabiot", name: "Rabiot", position: "M", energy: 8 },
                { key: "estupinan", name: "Estupinan", position: "M", energy: 6 },
                { key: "pulisic", name: "Pulisic", position: "A", energy: 8 },
                { key: "ramos", name: "Ramos", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "terracciano", name: "Terracciano", position: "Q", energy: 5 },
                { key: "tomori", name: "Tomori", position: "D", energy: 7 },
                { key: "loftuscheek", name: "Loftus Cheek", position: "M", energy: 7 },
                { key: "saelemaekers", name: "Saelemaekers", position: "M", energy: 7 },
                { key: "hutchinson", name: "Hutchinson", position: "A", energy: 7 }
            ]
        },
        {
            id: "napoli",
            name: "Napoli",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(200, 75%, 50%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(200, 75%, 50%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "meret", name: "Meret", position: "Q", energy: 7 },
                { key: "dilorenzo", name: "Di Lorenzo", position: "D", energy: 8 },
                { key: "rrahmani", name: "Rrahmani", position: "D", energy: 8 },
                { key: "buongiorno", name: "Buongiorno", position: "D", energy: 7 },
                { key: "olivera", name: "Olivera", position: "D", energy: 7 },
                { key: "lobotka", name: "Lobotka", position: "M", energy: 8 },
                { key: "mctominay", name: "McTominay", position: "M", energy: 8 },
                { key: "debruyne", name: "De Bruyne", position: "M", energy: 9 },
                { key: "politano", name: "Politano", position: "A", energy: 7 },
                { key: "hojlund", name: "Hojlund", position: "A", energy: 8 },
                { key: "lang", name: "Lang", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "milinkovic", name: "Milinkovic", position: "Q", energy: 7 },
                { key: "spinazzola", name: "Spinazzola", position: "D", energy: 7 },
                { key: "anguissa", name: "Anguissa", position: "M", energy: 7 },
                { key: "gilmour", name: "Gilmour", position: "M", energy: 7 },
                { key: "neres", name: "Neres", position: "A", energy: 7 }
            ]
        },
        {
            id: "roma",
            name: "AS Roma",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(350, 65%, 32%)", "hsl(40, 90%, 55%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(350, 65%, 32%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "svilar", name: "Svilar", position: "Q", energy: 8 },
                { key: "mancini", name: "Mancini", position: "D", energy: 7 },
                { key: "ndicka", name: "Ndicka", position: "D", energy: 7 },
                { key: "hermoso", name: "Hermoso", position: "D", energy: 7 },
                { key: "molina", name: "Molina", position: "M", energy: 7 },
                { key: "kone", name: "Kone", position: "M", energy: 8 },
                { key: "cristante", name: "Cristante", position: "M", energy: 7 },
                { key: "wesley", name: "Wesley", position: "M", energy: 7 },
                { key: "soule", name: "Soule", position: "A", energy: 8 },
                { key: "malen", name: "Malen", position: "A", energy: 8 },
                { key: "dybala", name: "Dybala", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "gollini", name: "Gollini", position: "Q", energy: 5 },
                { key: "balerdi", name: "Balerdi", position: "D", energy: 7 },
                { key: "deroon", name: "De Roon", position: "M", energy: 7 },
                { key: "pisilli", name: "Pisilli", position: "M", energy: 6 },
                { key: "castro", name: "Castro", position: "A", energy: 7 }
            ]
        },
        {
            id: "lazio",
            name: "Lazio",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(200, 65%, 70%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(200, 65%, 70%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "mandas", name: "Mandas", position: "Q", energy: 7 },
                { key: "marusic", name: "Marusic", position: "D", energy: 6 },
                { key: "provstgaard", name: "Provstgaard", position: "D", energy: 6 },
                { key: "sutalo", name: "Sutalo", position: "D", energy: 7 },
                { key: "tavares", name: "Tavares", position: "D", energy: 7 },
                { key: "rovella", name: "Rovella", position: "M", energy: 7 },
                { key: "taylor", name: "Taylor", position: "M", energy: 7 },
                { key: "frattesi", name: "Frattesi", position: "M", energy: 7 },
                { key: "isaksen", name: "Isaksen", position: "A", energy: 7 },
                { key: "pinamonti", name: "Pinamonti", position: "A", energy: 7 },
                { key: "zaccagni", name: "Zaccagni", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "motta", name: "Motta", position: "Q", energy: 5 },
                { key: "doekhi", name: "Doekhi", position: "D", energy: 6 },
                { key: "belahyane", name: "Belahyane", position: "M", energy: 6 },
                { key: "delebashiru", name: "Dele Bashiru", position: "M", energy: 6 },
                { key: "gudmundsson", name: "Gudmundsson", position: "A", energy: 7 }
            ]
        },
        {
            id: "atalanta",
            name: "Atalanta",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(215, 70%, 30%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(215, 70%, 30%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "carnesecchi", name: "Carnesecchi", position: "Q", energy: 8 },
                { key: "scalvini", name: "Scalvini", position: "D", energy: 7 },
                { key: "hien", name: "Hien", position: "D", energy: 7 },
                { key: "kolasinac", name: "Kolasinac", position: "D", energy: 6 },
                { key: "bellanova", name: "Bellanova", position: "M", energy: 7 },
                { key: "ederson", name: "Ederson", position: "M", energy: 8 },
                { key: "kessie", name: "Kessie", position: "M", energy: 7 },
                { key: "zalewski", name: "Zalewski", position: "M", energy: 6 },
                { key: "deketelaere", name: "De Ketelaere", position: "A", energy: 8 },
                { key: "scamacca", name: "Scamacca", position: "A", energy: 7 },
                { key: "raspadori", name: "Raspadori", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "sportiello", name: "Sportiello", position: "Q", energy: 6 },
                { key: "kossounou", name: "Kossounou", position: "D", energy: 7 },
                { key: "pasalic", name: "Pasalic", position: "M", energy: 7 },
                { key: "samardzic", name: "Samardzic", position: "M", energy: 7 },
                { key: "krstovic", name: "Krstovic", position: "A", energy: 7 }
            ]
        },
        {
            id: "fiorentina",
            name: "Fiorentina",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(270, 50%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(270, 50%, 35%)"]
            },
            strategy: "3-5-2",
            lineup: [
                { key: "degea", name: "De Gea", position: "Q", energy: 8 },
                { key: "pongracic", name: "Pongracic", position: "D", energy: 6 },
                { key: "dragusin", name: "Dragusin", position: "D", energy: 7 },
                { key: "ranieri", name: "Ranieri", position: "D", energy: 7 },
                { key: "dodo", name: "Dodo", position: "M", energy: 7 },
                { key: "fagioli", name: "Fagioli", position: "M", energy: 7 },
                { key: "ndour", name: "Ndour", position: "M", energy: 7 },
                { key: "goncalves", name: "Goncalves", position: "M", energy: 7 },
                { key: "jimenez", name: "Jimenez", position: "M", energy: 6 },
                { key: "mastantuono", name: "Mastantuono", position: "A", energy: 7 },
                { key: "pellegrino", name: "Pellegrino", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "christensen", name: "Christensen", position: "Q", energy: 6 },
                { key: "viery", name: "Viery", position: "D", energy: 6 },
                { key: "brescianini", name: "Brescianini", position: "M", energy: 6 },
                { key: "atta", name: "Atta", position: "M", energy: 6 },
                { key: "gnonto", name: "Gnonto", position: "A", energy: 7 }
            ]
        },
        {
            id: "realmadrid",
            name: "R Madrid",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(45, 80%, 55%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "courtois", name: "Courtois", position: "Q", energy: 9 },
                { key: "alexandera", name: "Alexander A", position: "D", energy: 8 },
                { key: "huijsen", name: "Huijsen", position: "D", energy: 8 },
                { key: "konate", name: "Konate", position: "D", energy: 8 },
                { key: "cucurella", name: "Cucurella", position: "D", energy: 8 },
                { key: "valverde", name: "Valverde", position: "M", energy: 9 },
                { key: "tchouameni", name: "Tchouameni", position: "M", energy: 8 },
                { key: "bellingham", name: "Bellingham", position: "M", energy: 9 },
                { key: "guler", name: "Guler", position: "A", energy: 8 },
                { key: "mbappe", name: "Mbappe", position: "A", energy: 9 },
                { key: "vinicius", name: "Vinicius", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "lunin", name: "Lunin", position: "Q", energy: 7 },
                { key: "rudiger", name: "Rudiger", position: "D", energy: 8 },
                { key: "camavinga", name: "Camavinga", position: "M", energy: 8 },
                { key: "silvab", name: "Silva B", position: "M", energy: 8 },
                { key: "diomande", name: "Diomande", position: "A", energy: 7 }
            ]
        },
        {
            id: "barcelona",
            name: "Barcelona",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(345, 65%, 30%)", "hsl(220, 70%, 30%)"],
                "away-kit": ["hsl(50, 90%, 60%)", "hsl(345, 65%, 30%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "garciaj", name: "Garcia J", position: "Q", energy: 8 },
                { key: "kounde", name: "Kounde", position: "D", energy: 8 },
                { key: "cubarsi", name: "Cubarsi", position: "D", energy: 8 },
                { key: "garciae", name: "Garcia E", position: "D", energy: 7 },
                { key: "marting", name: "Martin G", position: "D", energy: 7 },
                { key: "pedri", name: "Pedri", position: "M", energy: 9 },
                { key: "rodri", name: "Rodri", position: "M", energy: 9 },
                { key: "olmo", name: "Olmo", position: "M", energy: 8 },
                { key: "yamal", name: "Yamal", position: "A", energy: 9 },
                { key: "gordon", name: "Gordon", position: "A", energy: 8 },
                { key: "raphinha", name: "Raphinha", position: "A", energy: 9 }
            ],
            substitutes: [
                { key: "szczesny", name: "Szczesny", position: "Q", energy: 7 },
                { key: "cancelo", name: "Cancelo", position: "D", energy: 7 },
                { key: "lopezf", name: "Lopez F", position: "M", energy: 8 },
                { key: "gavi", name: "Gavi", position: "M", energy: 7 },
                { key: "adeyemi", name: "Adeyemi", position: "A", energy: 7 }
            ]
        },
        {
            id: "atletico",
            name: "Atletico M",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(220, 60%, 25%)", "hsl(0, 80%, 45%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "oblak", name: "Oblak", position: "Q", energy: 8 },
                { key: "pubill", name: "Pubill", position: "D", energy: 7 },
                { key: "romero", name: "Romero", position: "D", energy: 8 },
                { key: "hancko", name: "Hancko", position: "D", energy: 8 },
                { key: "grimaldo", name: "Grimaldo", position: "D", energy: 8 },
                { key: "llorente", name: "Llorente", position: "M", energy: 8 },
                { key: "hjulmand", name: "Hjulmand", position: "M", energy: 7 },
                { key: "barrios", name: "Barrios", position: "M", energy: 7 },
                { key: "baena", name: "Baena", position: "M", energy: 8 },
                { key: "alvarez", name: "Alvarez", position: "A", energy: 9 },
                { key: "lookman", name: "Lookman", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "musso", name: "Musso", position: "Q", energy: 6 },
                { key: "lenormand", name: "Le Normand", position: "D", energy: 7 },
                { key: "koke", name: "Koke", position: "M", energy: 7 },
                { key: "lee", name: "Lee", position: "M", energy: 7 },
                { key: "simeone", name: "Simeone", position: "A", energy: 7 }
            ]
        },
        {
            id: "athletic",
            name: "Athletic C",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(0, 80%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "simon", name: "Simon", position: "Q", energy: 8 },
                { key: "areso", name: "Areso", position: "D", energy: 7 },
                { key: "paredes", name: "Paredes", position: "D", energy: 7 },
                { key: "laporte", name: "Laporte", position: "D", energy: 7 },
                { key: "berchiche", name: "Berchiche", position: "D", energy: 6 },
                { key: "galarreta", name: "Galarreta", position: "M", energy: 7 },
                { key: "jauregizar", name: "Jauregizar", position: "M", energy: 7 },
                { key: "sancet", name: "Sancet", position: "M", energy: 8 },
                { key: "williamsi", name: "Williams I", position: "A", energy: 8 },
                { key: "berenguer", name: "Berenguer", position: "A", energy: 7 },
                { key: "williamsn", name: "Williams N", position: "A", energy: 8 }
            ],
            substitutes: [
                { key: "padilla", name: "Padilla", position: "Q", energy: 6 },
                { key: "vivian", name: "Vivian", position: "D", energy: 7 },
                { key: "navarro", name: "Navarro", position: "M", energy: 6 },
                { key: "canales", name: "Canales", position: "M", energy: 6 },
                { key: "guruzeta", name: "Guruzeta", position: "A", energy: 7 }
            ]
        },
        {
            id: "realsociedad",
            name: "R Sociedad",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(215, 70%, 40%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(215, 70%, 40%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "remiro", name: "Remiro", position: "Q", energy: 7 },
                { key: "aramburu", name: "Aramburu", position: "D", energy: 7 },
                { key: "martin", name: "Martin", position: "D", energy: 7 },
                { key: "zubeldia", name: "Zubeldia", position: "D", energy: 7 },
                { key: "gomez", name: "Gomez", position: "D", energy: 7 },
                { key: "herrera", name: "Herrera", position: "M", energy: 7 },
                { key: "soler", name: "Soler", position: "M", energy: 7 },
                { key: "sucic", name: "Sucic", position: "M", energy: 7 },
                { key: "kubo", name: "Kubo", position: "A", energy: 8 },
                { key: "oyarzabal", name: "Oyarzabal", position: "A", energy: 8 },
                { key: "guedes", name: "Guedes", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "marrero", name: "Marrero", position: "Q", energy: 5 },
                { key: "munoz", name: "Munoz", position: "D", energy: 6 },
                { key: "turrientes", name: "Turrientes", position: "M", energy: 6 },
                { key: "zakharyan", name: "Zakharyan", position: "M", energy: 6 },
                { key: "oskarsson", name: "Oskarsson", position: "A", energy: 7 }
            ]
        },
        {
            id: "sevilla",
            name: "Sevilla",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 80%, 45%)"],
                "away-kit": ["hsl(0, 80%, 45%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "vlachodimos", name: "Vlachodimos", position: "Q", energy: 6 },
                { key: "iglesias", name: "Iglesias", position: "D", energy: 6 },
                { key: "salas", name: "Salas", position: "D", energy: 6 },
                { key: "castrin", name: "Castrin", position: "D", energy: 6 },
                { key: "suazo", name: "Suazo", position: "D", energy: 7 },
                { key: "agoume", name: "Agoume", position: "M", energy: 7 },
                { key: "fofana", name: "Fofana", position: "M", energy: 7 },
                { key: "vargas", name: "Vargas", position: "M", energy: 7 },
                { key: "correia", name: "Correia", position: "A", energy: 6 },
                { key: "romero", name: "Romero", position: "A", energy: 7 },
                { key: "ejuke", name: "Ejuke", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "gonzalezf", name: "Gonzalez F", position: "Q", energy: 5 },
                { key: "sangante", name: "Sangante", position: "D", energy: 6 },
                { key: "kochorashvili", name: "Kochorashvili", position: "M", energy: 6 },
                { key: "guridi", name: "Guridi", position: "M", energy: 6 },
                { key: "ure", name: "Ure", position: "A", energy: 6 }
            ]
        },
        {
            id: "valencia",
            name: "Valencia",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(30, 90%, 55%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "dimitrievski", name: "Dimitrievski", position: "Q", energy: 7 },
                { key: "maffeo", name: "Maffeo", position: "D", energy: 6 },
                { key: "tarrega", name: "Tarrega", position: "D", energy: 7 },
                { key: "diakhaby", name: "Diakhaby", position: "D", energy: 6 },
                { key: "gaya", name: "Gaya", position: "D", energy: 7 },
                { key: "pepelu", name: "Pepelu", position: "M", energy: 7 },
                { key: "guerra", name: "Guerra", position: "M", energy: 7 },
                { key: "rodriguez", name: "Rodriguez", position: "M", energy: 7 },
                { key: "ugrinic", name: "Ugrinic", position: "M", energy: 6 },
                { key: "danjuma", name: "Danjuma", position: "A", energy: 7 },
                { key: "duro", name: "Duro", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "rivero", name: "Rivero", position: "Q", energy: 5 },
                { key: "vazquez", name: "Vazquez", position: "D", energy: 6 },
                { key: "elliott", name: "Elliott", position: "M", energy: 7 },
                { key: "dieng", name: "Dieng", position: "M", energy: 6 },
                { key: "sadiq", name: "Sadiq", position: "A", energy: 6 }
            ]
        },
        {
            id: "betis",
            name: "R Betis",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(145, 65%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(145, 65%, 35%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "valles", name: "Valles", position: "Q", energy: 7 },
                { key: "bellerin", name: "Bellerin", position: "D", energy: 7 },
                { key: "natan", name: "Natan", position: "D", energy: 7 },
                { key: "bartra", name: "Bartra", position: "D", energy: 6 },
                { key: "garciaf", name: "Garcia F", position: "D", energy: 7 },
                { key: "roca", name: "Roca", position: "M", energy: 7 },
                { key: "fornals", name: "Fornals", position: "M", energy: 7 },
                { key: "isco", name: "Isco", position: "M", energy: 8 },
                { key: "antony", name: "Antony", position: "A", energy: 8 },
                { key: "hernandez", name: "Hernandez", position: "A", energy: 7 },
                { key: "ezzalzouli", name: "Ezzalzouli", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "conde", name: "Conde", position: "Q", energy: 6 },
                { key: "llorente", name: "Llorente", position: "D", energy: 7 },
                { key: "locelso", name: "Lo Celso", position: "M", energy: 7 },
                { key: "deossa", name: "Deossa", position: "M", energy: 6 },
                { key: "parrott", name: "Parrott", position: "A", energy: 7 }
            ]
        },
        {
            id: "kashima",
            name: "Kashima A",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(350, 75%, 32%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(350, 75%, 32%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "hayakawa", name: "Hayakawa", position: "Q", energy: 7 },
                { key: "ueda", name: "Ueda", position: "D", energy: 7 },
                { key: "sekigawa", name: "Sekigawa", position: "D", energy: 7 },
                { key: "kim", name: "Kim", position: "D", energy: 6 },
                { key: "anzai", name: "Anzai", position: "D", energy: 7 },
                { key: "misao", name: "Misao", position: "M", energy: 7 },
                { key: "bueno", name: "Bueno", position: "M", energy: 7 },
                { key: "matsumura", name: "Matsumura", position: "M", energy: 7 },
                { key: "shibasaki", name: "Shibasaki", position: "M", energy: 7 },
                { key: "suzuki", name: "Suzuki", position: "A", energy: 8 },
                { key: "leopereira", name: "Leo Pereira", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "kajikawa", name: "Kajikawa", position: "Q", energy: 5 },
                { key: "tsukui", name: "Tsukui", position: "D", energy: 6 },
                { key: "hayashi", name: "Hayashi", position: "M", energy: 6 },
                { key: "higuchi", name: "Higuchi", position: "M", energy: 6 },
                { key: "cavric", name: "Cavric", position: "A", energy: 6 }
            ]
        },
        {
            id: "urawa",
            name: "Urawa Reds",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(355, 85%, 45%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 85%, 45%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "nishikawa", name: "Nishikawa", position: "Q", energy: 7 },
                { key: "hayashi", name: "Hayashi", position: "D", energy: 6 },
                { key: "boza", name: "Boza", position: "D", energy: 7 },
                { key: "miyamoto", name: "Miyamoto", position: "D", energy: 6 },
                { key: "nemoto", name: "Nemoto", position: "D", energy: 6 },
                { key: "savio", name: "Savio", position: "M", energy: 8 },
                { key: "yasui", name: "Yasui", position: "M", energy: 6 },
                { key: "watanabe", name: "Watanabe", position: "M", energy: 7 },
                { key: "kaneko", name: "Kaneko", position: "M", energy: 7 },
                { key: "minamino", name: "Minamino", position: "A", energy: 7 },
                { key: "komori", name: "Komori", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "fukui", name: "Fukui", position: "Q", energy: 5 },
                { key: "yamane", name: "Yamane", position: "D", energy: 6 },
                { key: "gustafsson", name: "Gustafsson", position: "M", energy: 7 },
                { key: "naganuma", name: "Naganuma", position: "M", energy: 6 },
                { key: "onaiwu", name: "Onaiwu", position: "A", energy: 6 }
            ]
        },
        {
            id: "yokohama",
            name: "Yokohama FM",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(225, 70%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(225, 70%, 35%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "iikura", name: "Iikura", position: "Q", energy: 6 },
                { key: "inoue", name: "Inoue", position: "D", energy: 6 },
                { key: "quinones", name: "Quinones", position: "D", energy: 7 },
                { key: "suwama", name: "Suwama", position: "D", energy: 6 },
                { key: "tsunoda", name: "Tsunoda", position: "D", energy: 6 },
                { key: "yamane", name: "Yamane", position: "M", energy: 7 },
                { key: "amano", name: "Amano", position: "M", energy: 7 },
                { key: "matsumura", name: "Matsumura", position: "M", energy: 6 },
                { key: "miyaichi", name: "Miyaichi", position: "A", energy: 6 },
                { key: "tanimura", name: "Tanimura", position: "A", energy: 7 },
                { key: "kondo", name: "Kondo", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "blanco", name: "Blanco", position: "Q", energy: 6 },
                { key: "fujii", name: "Fujii", position: "D", energy: 6 },
                { key: "suzuki", name: "Suzuki", position: "M", energy: 6 },
                { key: "kida", name: "Kida", position: "M", energy: 6 },
                { key: "araujo", name: "Araujo", position: "A", energy: 7 }
            ]
        },
        {
            id: "kawasaki",
            name: "Kawasaki F",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(200, 80%, 50%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(200, 80%, 50%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "brodersen", name: "Brodersen", position: "Q", energy: 7 },
                { key: "yamahara", name: "Yamahara", position: "D", energy: 6 },
                { key: "taniguchi", name: "Taniguchi", position: "D", energy: 7 },
                { key: "romano", name: "Romano", position: "D", energy: 6 },
                { key: "sasaki", name: "Sasaki", position: "D", energy: 7 },
                { key: "tachibanada", name: "Tachibanada", position: "M", energy: 7 },
                { key: "yamamoto", name: "Yamamoto", position: "M", energy: 7 },
                { key: "wakisaka", name: "Wakisaka", position: "M", energy: 8 },
                { key: "ito", name: "Ito", position: "A", energy: 7 },
                { key: "lacerda", name: "Lacerda", position: "A", energy: 7 },
                { key: "marcinho", name: "Marcinho", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "lazar", name: "Lazar", position: "Q", energy: 5 },
                { key: "uremovic", name: "Uremovic", position: "D", energy: 7 },
                { key: "ozeki", name: "Ozeki", position: "M", energy: 6 },
                { key: "kawahara", name: "Kawahara", position: "M", energy: 6 },
                { key: "kobayashi", name: "Kobayashi", position: "A", energy: 7 }
            ]
        },
        {
            id: "gamba",
            name: "Gamba Osaka",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(220, 70%, 35%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(220, 70%, 35%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "ichimori", name: "Ichimori", position: "Q", energy: 6 },
                { key: "handa", name: "Handa", position: "D", energy: 6 },
                { key: "nakatani", name: "Nakatani", position: "D", energy: 7 },
                { key: "fukuoka", name: "Fukuoka", position: "D", energy: 6 },
                { key: "hatsuse", name: "Hatsuse", position: "D", energy: 7 },
                { key: "abe", name: "Abe", position: "M", energy: 6 },
                { key: "mito", name: "Mito", position: "M", energy: 7 },
                { key: "okunuki", name: "Okunuki", position: "M", energy: 6 },
                { key: "meshino", name: "Meshino", position: "M", energy: 7 },
                { key: "jebali", name: "Jebali", position: "A", energy: 7 },
                { key: "usami", name: "Usami", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "higashiguchi", name: "Higashiguchi", position: "Q", energy: 6 },
                { key: "kishimoto", name: "Kishimoto", position: "D", energy: 6 },
                { key: "suzuki", name: "Suzuki", position: "M", energy: 6 },
                { key: "kurata", name: "Kurata", position: "M", energy: 6 },
                { key: "yamashita", name: "Yamashita", position: "A", energy: 7 }
            ]
        },
        {
            id: "nagoya",
            name: "Nagoya G",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(355, 80%, 45%)", "hsl(30, 90%, 55%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "schmidt", name: "Schmidt", position: "Q", energy: 7 },
                { key: "hara", name: "Hara", position: "D", energy: 6 },
                { key: "fujii", name: "Fujii", position: "D", energy: 7 },
                { key: "nogami", name: "Nogami", position: "D", energy: 6 },
                { key: "nakayama", name: "Nakayama", position: "M", energy: 6 },
                { key: "inagaki", name: "Inagaki", position: "M", energy: 7 },
                { key: "takamine", name: "Takamine", position: "M", energy: 6 },
                { key: "izumi", name: "Izumi", position: "M", energy: 6 },
                { key: "morishima", name: "Morishima", position: "A", energy: 7 },
                { key: "kimura", name: "Kimura", position: "A", energy: 7 },
                { key: "yamagishi", name: "Yamagishi", position: "A", energy: 7 }
            ],
            substitutes: [
                { key: "pisano", name: "Pisano", position: "Q", energy: 6 },
                { key: "sato", name: "Sato", position: "D", energy: 6 },
                { key: "uchida", name: "Uchida", position: "M", energy: 6 },
                { key: "koda", name: "Koda", position: "M", energy: 6 },
                { key: "nagai", name: "Nagai", position: "A", energy: 6 }
            ]
        },
        {
            id: "sanfrecce",
            name: "Sanfrecce H",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(270, 50%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(270, 50%, 35%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "osako", name: "Osako", position: "Q", energy: 7 },
                { key: "arai", name: "Arai", position: "D", energy: 6 },
                { key: "araki", name: "Araki", position: "D", energy: 7 },
                { key: "sasaki", name: "Sasaki", position: "D", energy: 7 },
                { key: "nakano", name: "Nakano", position: "M", energy: 6 },
                { key: "kawabe", name: "Kawabe", position: "M", energy: 7 },
                { key: "matsumoto", name: "Matsumoto", position: "M", energy: 6 },
                { key: "higashi", name: "Higashi", position: "M", energy: 7 },
                { key: "kato", name: "Kato", position: "A", energy: 7 },
                { key: "haller", name: "Haller", position: "A", energy: 7 },
                { key: "suzuki", name: "Suzuki", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "ouchi", name: "Ouchi", position: "Q", energy: 5 },
                { key: "kim", name: "Kim", position: "D", energy: 6 },
                { key: "suga", name: "Suga", position: "M", energy: 6 },
                { key: "kawamura", name: "Kawamura", position: "M", energy: 6 },
                { key: "asano", name: "Asano", position: "A", energy: 7 }
            ]
        },
        {
            id: "vissel",
            name: "Vissel Kobe",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(345, 60%, 30%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(345, 60%, 30%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "gonda", name: "Gonda", position: "Q", energy: 7 },
                { key: "sakai", name: "Sakai", position: "D", energy: 7 },
                { key: "thuler", name: "Thuler", position: "D", energy: 7 },
                { key: "yamakawa", name: "Yamakawa", position: "D", energy: 6 },
                { key: "nagato", name: "Nagato", position: "D", energy: 6 },
                { key: "ideguchi", name: "Ideguchi", position: "M", energy: 7 },
                { key: "goke", name: "Goke", position: "M", energy: 6 },
                { key: "ogihara", name: "Ogihara", position: "M", energy: 6 },
                { key: "muto", name: "Muto", position: "A", energy: 7 },
                { key: "osako", name: "Osako", position: "A", energy: 7 },
                { key: "komatsu", name: "Komatsu", position: "A", energy: 6 }
            ],
            substitutes: [
                { key: "maekawa", name: "Maekawa", position: "Q", energy: 6 },
                { key: "iino", name: "Iino", position: "D", energy: 6 },
                { key: "iwamoto", name: "Iwamoto", position: "M", energy: 6 },
                { key: "takahashi", name: "Takahashi", position: "M", energy: 6 },
                { key: "erik", name: "Erik", position: "A", energy: 6 }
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
        }
];
