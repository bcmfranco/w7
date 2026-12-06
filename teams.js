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
                { key: "montero", name: "Montero", position: "Q" },
                { key: "lozano", name: "Lozano", position: "D" },
                { key: "dilollo", name: "Di Lollo", position: "D" },
                { key: "pellegrinomar", name: "Pellegrino Mar", position: "D" },
                { key: "blancol", name: "Blanco L", position: "D" },
                { key: "ascacibar", name: "Ascacibar", position: "M" },
                { key: "paredesl", name: "Paredes L", position: "M", tier: "figura" },
                { key: "delgado", name: "Delgado", position: "M" },
                { key: "villa", name: "Villa", position: "A" },
                { key: "merentiel", name: "Merentiel", position: "A", tier: "figura" },
                { key: "floresl", name: "Flores L", position: "A" }
            ],
            substitutes: [
                { key: "marchesin", name: "Marchesin", position: "Q" },
                { key: "costa", name: "Costa", position: "D" },
                { key: "velasco", name: "Velasco", position: "M" },
                { key: "palaciosc", name: "Palacios C", position: "M" },
                { key: "valencia", name: "Valencia", position: "A" }
            ]
        },
        {
            id: "river",
            name: "River P",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "beltrans", name: "Beltran S", position: "Q" },
                { key: "montielg", name: "Montiel G", position: "D" },
                { key: "otamendi", name: "Otamendi", position: "D" },
                { key: "martinezq", name: "Martinez Q", position: "D" },
                { key: "acuna", name: "Acuna", position: "D" },
                { key: "moreno", name: "Moreno", position: "M" },
                { key: "arambarri", name: "Arambarri", position: "M" },
                { key: "almada", name: "Almada", position: "M", tier: "figura" },
                { key: "correaa", name: "Correa A", position: "A", tier: "figura" },
                { key: "borre", name: "Borre", position: "A" },
                { key: "driussi", name: "Driussi", position: "A" }
            ],
            substitutes: [
                { key: "centurion", name: "Centurion", position: "Q" },
                { key: "riverol", name: "Rivero L", position: "D" },
                { key: "vera", name: "Vera", position: "M" },
                { key: "mezaj", name: "Meza J", position: "M" },
                { key: "ruberto", name: "Ruberto", position: "A" }
            ]
        },
        {
            id: "racing",
            name: "Racing C",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(200, 65%, 70%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(200, 65%, 70%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "cambeses", name: "Cambeses", position: "Q" },
                { key: "cannavo", name: "Cannavo", position: "D" },
                { key: "dicesare", name: "Di Cesare", position: "D" },
                { key: "escudero", name: "Escudero", position: "D" },
                { key: "espino", name: "Espino", position: "D" },
                { key: "kranevitter", name: "Kranevitter", position: "M" },
                { key: "zaracho", name: "Zaracho", position: "M" },
                { key: "lodico", name: "Lodico", position: "M" },
                { key: "carboni", name: "Carboni", position: "A" },
                { key: "martineza", name: "Martinez A", position: "A", tier: "figura" },
                { key: "diazla", name: "Diaz La", position: "A" }
            ],
            substitutes: [
                { key: "tagliamonte", name: "Tagliamonte", position: "Q" },
                { key: "perezmatias", name: "Perez Matias", position: "D" },
                { key: "martinezm", name: "Martinez M", position: "M" },
                { key: "perezl", name: "Perez L", position: "M" },
                { key: "conechny", name: "Conechny", position: "A" }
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
                { key: "rey", name: "Rey", position: "Q" },
                { key: "ariass", name: "Arias S", position: "D" },
                { key: "fedorco", name: "Fedorco", position: "D" },
                { key: "valdez", name: "Valdez", position: "D" },
                { key: "zabala", name: "Zabala", position: "D" },
                { key: "marcone", name: "Marcone", position: "M" },
                { key: "perezmateo", name: "Perez Mateo", position: "M" },
                { key: "cabral", name: "Cabral", position: "M" },
                { key: "montiels", name: "Montiel S", position: "A" },
                { key: "avilal", name: "Avila L", position: "A", tier: "figura" },
                { key: "abaldo", name: "Abaldo", position: "A" }
            ],
            substitutes: [
                { key: "mele", name: "Mele", position: "Q" },
                { key: "godoy", name: "Godoy", position: "D" },
                { key: "millan", name: "Millan", position: "M" },
                { key: "palais", name: "Palais", position: "M" },
                { key: "mezam", name: "Meza M", position: "A" }
            ]
        },
        {
            id: "sanlorenzo",
            name: "San Lorenzo",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(220, 65%, 25%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(220, 65%, 25%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "lopezl", name: "Lopez L", position: "Q" },
                { key: "lujan", name: "Lujan", position: "D" },
                { key: "romana", name: "Romana", position: "D" },
                { key: "campi", name: "Campi", position: "D" },
                { key: "baez", name: "Baez", position: "D" },
                { key: "remedi", name: "Remedi", position: "M" },
                { key: "irala", name: "Irala", position: "M" },
                { key: "barriosn", name: "Barrios N", position: "M" },
                { key: "leguizamon", name: "Leguizamon", position: "M" },
                { key: "cuello", name: "Cuello", position: "A" },
                { key: "altamira", name: "Altamira", position: "A" }
            ],
            substitutes: [
                { key: "clemente", name: "Clemente", position: "Q" },
                { key: "hernandezg", name: "Hernandez G", position: "D" },
                { key: "porra", name: "Porra", position: "M" },
                { key: "tripichio", name: "Tripichio", position: "M" },
                { key: "bustos", name: "Bustos", position: "A" }
            ]
        },
        {
            id: "newells",
            name: "Newells O B",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(0, 0%, 12%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 75%, 40%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "reinatti", name: "Reinatti", position: "Q" },
                { key: "escobarf", name: "Escobar F", position: "D" },
                { key: "salcedo", name: "Salcedo", position: "D" },
                { key: "cabrera", name: "Cabrera", position: "D" },
                { key: "lucianom", name: "Luciano M", position: "D" },
                { key: "regiardo", name: "Regiardo", position: "M" },
                { key: "sotelo", name: "Sotelo", position: "M" },
                { key: "sonora", name: "Sonora", position: "M" },
                { key: "garciam", name: "Garcia M", position: "M" },
                { key: "mazzantti", name: "Mazzantti", position: "A" },
                { key: "coccaro", name: "Coccaro", position: "A" }
            ],
            substitutes: [
                { key: "ariasg", name: "Arias G", position: "Q" },
                { key: "salomon", name: "Salomon", position: "D" },
                { key: "gomezl", name: "Gomez L", position: "M" },
                { key: "benedetto", name: "Benedetto", position: "M" },
                { key: "ramirez", name: "Ramirez", position: "A" }
            ]
        },
        {
            id: "central",
            name: "R Central",
            region: "argentina",
            jersey: {
                "home-kit": ["hsl(215, 70%, 30%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(50, 95%, 55%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "ledesma", name: "Ledesma", position: "Q" },
                { key: "coronele", name: "Coronel E", position: "D" },
                { key: "avilag", name: "Avila G", position: "D" },
                { key: "ovando", name: "Ovando", position: "D" },
                { key: "sandez", name: "Sandez", position: "D" },
                { key: "ibarra", name: "Ibarra", position: "M" },
                { key: "pizarro", name: "Pizarro", position: "M" },
                { key: "dimaria", name: "Di Maria", position: "M", tier: "figura" },
                { key: "campaz", name: "Campaz", position: "A", tier: "figura" },
                { key: "copetti", name: "Copetti", position: "A" },
                { key: "cantizano", name: "Cantizano", position: "A" }
            ],
            substitutes: [
                { key: "werner", name: "Werner", position: "Q" },
                { key: "mallo", name: "Mallo", position: "D" },
                { key: "navarrof", name: "Navarro F", position: "M" },
                { key: "cervi", name: "Cervi", position: "M" },
                { key: "ruben", name: "Ruben", position: "A" }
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
                { key: "muslera", name: "Muslera", position: "Q", tier: "figura" },
                { key: "mezae", name: "Meza E", position: "D" },
                { key: "nunez", name: "Nunez", position: "D" },
                { key: "palaciosto", name: "Palacios To", position: "D" },
                { key: "benedetti", name: "Benedetti", position: "D" },
                { key: "piovi", name: "Piovi", position: "M" },
                { key: "castroa", name: "Castro A", position: "M" },
                { key: "palaciosti", name: "Palacios Ti", position: "M" },
                { key: "cetre", name: "Cetre", position: "M" },
                { key: "carrillog", name: "Carrillo G", position: "A" },
                { key: "tobio", name: "Tobio", position: "A" }
            ],
            substitutes: [
                { key: "iacovich", name: "Iacovich", position: "Q" },
                { key: "gonzalezpirez", name: "Gonzalez Pirez", position: "D" },
                { key: "sosaj", name: "Sosa J", position: "M" },
                { key: "nevesg", name: "Neves G", position: "M" },
                { key: "correaj", name: "Correa J", position: "A" }
            ]
        },
        {
            id: "flamengo",
            name: "Flamengo",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(355, 80%, 40%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 40%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "rossi", name: "Rossi", position: "Q" },
                { key: "varela", name: "Varela", position: "D" },
                { key: "leoortiz", name: "Leo Ortiz", position: "D" },
                { key: "leopereira", name: "Leo Pereira", position: "D" },
                { key: "alexsandro", name: "Alex Sandro", position: "D" },
                { key: "jorginho", name: "Jorginho", position: "M" },
                { key: "paqueta", name: "Paqueta", position: "M", tier: "figura" },
                { key: "arrascaeta", name: "Arrascaeta", position: "M", tier: "figura" },
                { key: "lino", name: "Lino", position: "A" },
                { key: "pedro", name: "Pedro", position: "A" },
                { key: "plata", name: "Plata", position: "A" }
            ],
            substitutes: [
                { key: "andrew", name: "Andrew", position: "Q" },
                { key: "danilo", name: "Danilo", position: "D" },
                { key: "pulgar", name: "Pulgar", position: "M" },
                { key: "carrascal", name: "Carrascal", position: "M" },
                { key: "brunohenrique", name: "Bruno Henrique", position: "A" }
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
                { key: "carlosmiguel", name: "Carlos Miguel", position: "Q" },
                { key: "giay", name: "Giay", position: "D" },
                { key: "gomezg", name: "Gomez G", position: "D" },
                { key: "murilo", name: "Murilo", position: "D" },
                { key: "piquerez", name: "Piquerez", position: "D" },
                { key: "marlonfreitas", name: "Marlon Freitas", position: "M" },
                { key: "pereiraa", name: "Pereira A", position: "M" },
                { key: "mauricio", name: "Mauricio", position: "M" },
                { key: "ariasj", name: "Arias J", position: "A", tier: "figura" },
                { key: "lopezj", name: "Lopez J", position: "A", tier: "figura" },
                { key: "vitorroque", name: "Vitor Roque", position: "A" }
            ],
            substitutes: [
                { key: "lomba", name: "Lomba", position: "Q" },
                { key: "barboza", name: "Barboza", position: "D" },
                { key: "evangelista", name: "Evangelista", position: "M" },
                { key: "felipeanderson", name: "Felipe Anderson", position: "M" },
                { key: "sosar", name: "Sosa R", position: "A" }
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
                { key: "hugosouza", name: "Hugo Souza", position: "Q" },
                { key: "mateuzinho", name: "Mateuzinho", position: "D" },
                { key: "gustavoh", name: "Gustavo H", position: "D" },
                { key: "paulista", name: "Paulista", position: "D" },
                { key: "bidu", name: "Bidu", position: "D" },
                { key: "raniele", name: "Raniele", position: "M" },
                { key: "bidon", name: "Bidon", position: "M" },
                { key: "garro", name: "Garro", position: "M", tier: "figura" },
                { key: "carrilloa", name: "Carrillo A", position: "A" },
                { key: "yurialberto", name: "Yuri Alberto", position: "A" },
                { key: "depay", name: "Depay", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "longo", name: "Longo", position: "Q" },
                { key: "angileri", name: "Angileri", position: "D" },
                { key: "lingard", name: "Lingard", position: "M" },
                { key: "andre", name: "Andre", position: "M" },
                { key: "kaio", name: "Kaio", position: "A" }
            ]
        },
        {
            id: "saopaulo",
            name: "Sao Paulo",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(355, 80%, 45%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "rafael", name: "Rafael", position: "Q" },
                { key: "lucasramon", name: "Lucas Ramon", position: "D" },
                { key: "arboleda", name: "Arboleda", position: "D" },
                { key: "sabino", name: "Sabino", position: "D" },
                { key: "wendell", name: "Wendell", position: "D" },
                { key: "marcosantonio", name: "Marcos Antonio", position: "M" },
                { key: "bobadilla", name: "Bobadilla", position: "M" },
                { key: "pablomaia", name: "Pablo Maia", position: "M" },
                { key: "lucasmoura", name: "Lucas Moura", position: "A", tier: "figura" },
                { key: "calleri", name: "Calleri", position: "A" },
                { key: "luciano", name: "Luciano", position: "A" }
            ],
            substitutes: [
                { key: "coronelc", name: "Coronel C", position: "Q" },
                { key: "toloi", name: "Toloi", position: "D" },
                { key: "danielzinho", name: "Danielzinho", position: "M" },
                { key: "cauly", name: "Cauly", position: "M" },
                { key: "ferreira", name: "Ferreira", position: "A" }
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
                { key: "brazao", name: "Brazao", position: "Q" },
                { key: "rodinei", name: "Rodinei", position: "D" },
                { key: "verissimo", name: "Verissimo", position: "D" },
                { key: "luanperes", name: "Luan Peres", position: "D" },
                { key: "escobarg", name: "Escobar G", position: "D" },
                { key: "arao", name: "Arao", position: "M" },
                { key: "oliva", name: "Oliva", position: "M" },
                { key: "coutinho", name: "Coutinho", position: "M" },
                { key: "rollheiser", name: "Rollheiser", position: "A" },
                { key: "gabrielb", name: "Gabriel B", position: "A" },
                { key: "neymar", name: "Neymar", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "diogenes", name: "Diogenes", position: "Q" },
                { key: "igor", name: "Igor", position: "D" },
                { key: "bontempo", name: "Bontempo", position: "M" },
                { key: "thaciano", name: "Thaciano", position: "M" },
                { key: "rony", name: "Rony", position: "A" }
            ]
        },
        {
            id: "fluminense",
            name: "Fluminense",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(345, 60%, 32%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(345, 60%, 32%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "fabio", name: "Fabio", position: "Q" },
                { key: "samuelxavier", name: "Samuel Xavier", position: "D" },
                { key: "thiagosilva", name: "Thiago Silva", position: "D" },
                { key: "freytes", name: "Freytes", position: "D" },
                { key: "arana", name: "Arana", position: "D" },
                { key: "martinelli", name: "Martinelli", position: "M" },
                { key: "hercules", name: "Hercules", position: "M" },
                { key: "acosta", name: "Acosta", position: "M", tier: "figura" },
                { key: "canobbio", name: "Canobbio", position: "A" },
                { key: "hulk", name: "Hulk", position: "A" },
                { key: "serna", name: "Serna", position: "A" }
            ],
            substitutes: [
                { key: "vitoreudes", name: "Vitor Eudes", position: "Q" },
                { key: "ignacio", name: "Ignacio", position: "D" },
                { key: "ganso", name: "Ganso", position: "M" },
                { key: "nonato", name: "Nonato", position: "M" },
                { key: "soteldo", name: "Soteldo", position: "A" }
            ]
        },
        {
            id: "gremio",
            name: "Gremio",
            region: "brasil",
            jersey: {
                "home-kit": ["hsl(205, 75%, 40%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "weverton", name: "Weverton", position: "Q" },
                { key: "gustavomartins", name: "Gustavo Martins", position: "D" },
                { key: "balbuena", name: "Balbuena", position: "D" },
                { key: "kannemann", name: "Kannemann", position: "D" },
                { key: "marlon", name: "Marlon", position: "D" },
                { key: "villasanti", name: "Villasanti", position: "M", tier: "figura" },
                { key: "noriega", name: "Noriega", position: "M" },
                { key: "nardoni", name: "Nardoni", position: "M" },
                { key: "amuzu", name: "Amuzu", position: "A" },
                { key: "carlosvinicius", name: "Carlos Vinicius", position: "A" },
                { key: "pavon", name: "Pavon", position: "A" }
            ],
            substitutes: [
                { key: "grando", name: "Grando", position: "Q" },
                { key: "wagnerl", name: "Wagner L", position: "D" },
                { key: "dodi", name: "Dodi", position: "M" },
                { key: "tete", name: "Tete", position: "A" },
                { key: "braithwaite", name: "Braithwaite", position: "A" }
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
                { key: "rochet", name: "Rochet", position: "Q" },
                { key: "mercado", name: "Mercado", position: "D" },
                { key: "maripan", name: "Maripan", position: "D" },
                { key: "torresfe", name: "Torres Fe", position: "D" },
                { key: "bernabei", name: "Bernabei", position: "D" },
                { key: "villagra", name: "Villagra", position: "M" },
                { key: "brunogomes", name: "Bruno Gomes", position: "M" },
                { key: "alanpatrick", name: "Alan Patrick", position: "M", tier: "figura" },
                { key: "carbonero", name: "Carbonero", position: "A" },
                { key: "alerrandro", name: "Alerrandro", position: "A" },
                { key: "vitinho", name: "Vitinho", position: "A" }
            ],
            substitutes: [
                { key: "anthoni", name: "Anthoni", position: "Q" },
                { key: "bahia", name: "Bahia", position: "D" },
                { key: "bhenrique", name: "B Henrique", position: "M" },
                { key: "thiagomaia", name: "Thiago Maia", position: "M" },
                { key: "aguirre", name: "Aguirre", position: "A" }
            ]
        },
        {
            id: "manunited",
            name: "M United",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(355, 85%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "lammens", name: "Lammens", position: "Q" },
                { key: "dalot", name: "Dalot", position: "D" },
                { key: "maguire", name: "Maguire", position: "D" },
                { key: "martinezli", name: "Martinez Li", position: "D" },
                { key: "shaw", name: "Shaw", position: "D" },
                { key: "mainoo", name: "Mainoo", position: "M" },
                { key: "tielemans", name: "Tielemans", position: "M" },
                { key: "fernandesb", name: "Fernandes B", position: "M", tier: "figura" },
                { key: "mbeumo", name: "Mbeumo", position: "A", tier: "figura" },
                { key: "cunha", name: "Cunha", position: "A", tier: "figura" },
                { key: "diallo", name: "Diallo", position: "A" }
            ],
            substitutes: [
                { key: "darlow", name: "Darlow", position: "Q" },
                { key: "yoro", name: "Yoro", position: "D" },
                { key: "mount", name: "Mount", position: "M" },
                { key: "baleba", name: "Baleba", position: "M" },
                { key: "sesko", name: "Sesko", position: "A" }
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
                { key: "alisson", name: "Alisson", position: "Q", tier: "figura" },
                { key: "frimpong", name: "Frimpong", position: "D" },
                { key: "vandijk", name: "Van Dijk", position: "D", tier: "figura" },
                { key: "araujor", name: "Araujo R", position: "D" },
                { key: "kerkez", name: "Kerkez", position: "D" },
                { key: "macallister", name: "Mac Allister", position: "M", tier: "figura" },
                { key: "wirtz", name: "Wirtz", position: "M", tier: "figura" },
                { key: "szoboszlai", name: "Szoboszlai", position: "M", tier: "figura" },
                { key: "barcola", name: "Barcola", position: "A" },
                { key: "isak", name: "Isak", position: "A", tier: "figura" },
                { key: "gakpo", name: "Gakpo", position: "A" }
            ],
            substitutes: [
                { key: "mamardashvili", name: "Mamardashvili", position: "Q" },
                { key: "jacquet", name: "Jacquet", position: "D" },
                { key: "gravenberch", name: "Gravenberch", position: "M", tier: "figura" },
                { key: "nyoni", name: "Nyoni", position: "M" },
                { key: "ekitike", name: "Ekitike", position: "A" }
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
                { key: "raya", name: "Raya", position: "Q", tier: "figura" },
                { key: "timber", name: "Timber", position: "D" },
                { key: "saliba", name: "Saliba", position: "D", tier: "figura" },
                { key: "gabriel", name: "Gabriel", position: "D", tier: "figura" },
                { key: "calafiori", name: "Calafiori", position: "D" },
                { key: "rice", name: "Rice", position: "M", tier: "figura" },
                { key: "zubimendi", name: "Zubimendi", position: "M", tier: "figura" },
                { key: "odegaard", name: "Odegaard", position: "M", tier: "figura" },
                { key: "saka", name: "Saka", position: "A", tier: "estrella" },
                { key: "gyokeres", name: "Gyokeres", position: "A", tier: "figura" },
                { key: "eze", name: "Eze", position: "A" }
            ],
            substitutes: [
                { key: "kepa", name: "Kepa", position: "Q" },
                { key: "white", name: "White", position: "D" },
                { key: "guimaraes", name: "Guimaraes", position: "M" },
                { key: "merino", name: "Merino", position: "M" },
                { key: "havertz", name: "Havertz", position: "A" }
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
                { key: "martineze", name: "Martinez E", position: "Q", tier: "figura" },
                { key: "james", name: "James", position: "D" },
                { key: "fofanaw", name: "Fofana W", position: "D" },
                { key: "colwill", name: "Colwill", position: "D" },
                { key: "hato", name: "Hato", position: "D" },
                { key: "caicedo", name: "Caicedo", position: "M", tier: "figura" },
                { key: "rogers", name: "Rogers", position: "M" },
                { key: "palmer", name: "Palmer", position: "M", tier: "figura" },
                { key: "neto", name: "Neto", position: "A" },
                { key: "joaopedro", name: "Joao Pedro", position: "A", tier: "figura" },
                { key: "estevao", name: "Estevao", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "penders", name: "Penders", position: "Q" },
                { key: "gusto", name: "Gusto", position: "D" },
                { key: "lavia", name: "Lavia", position: "M" },
                { key: "henderson", name: "Henderson", position: "M" },
                { key: "welbeck", name: "Welbeck", position: "A" }
            ]
        },
        {
            id: "mancity",
            name: "M City",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(200, 70%, 70%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(200, 70%, 70%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "donnarumma", name: "Donnarumma", position: "Q", tier: "figura" },
                { key: "oreilly", name: "O Reilly", position: "D" },
                { key: "dias", name: "Dias", position: "D", tier: "figura" },
                { key: "guehi", name: "Guehi", position: "D", tier: "figura" },
                { key: "gvardiol", name: "Gvardiol", position: "D", tier: "figura" },
                { key: "anderson", name: "Anderson", position: "M" },
                { key: "cherki", name: "Cherki", position: "M", tier: "figura" },
                { key: "foden", name: "Foden", position: "M", tier: "figura" },
                { key: "semenyo", name: "Semenyo", position: "A" },
                { key: "haaland", name: "Haaland", position: "A", tier: "estrella" },
                { key: "doku", name: "Doku", position: "A" }
            ],
            substitutes: [
                { key: "rulli", name: "Rulli", position: "Q" },
                { key: "khusanov", name: "Khusanov", position: "D" },
                { key: "nunes", name: "Nunes", position: "M" },
                { key: "kovacic", name: "Kovacic", position: "M" },
                { key: "ndiaye", name: "Ndiaye", position: "A" }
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
                { key: "kinsky", name: "Kinsky", position: "Q" },
                { key: "porro", name: "Porro", position: "D" },
                { key: "vandeven", name: "Van de Ven", position: "D", tier: "figura" },
                { key: "vanhecke", name: "Van Hecke", position: "D" },
                { key: "robertson", name: "Robertson", position: "D" },
                { key: "tonali", name: "Tonali", position: "M", tier: "figura" },
                { key: "fernandesm", name: "Fernandes M", position: "M" },
                { key: "maddison", name: "Maddison", position: "M" },
                { key: "kudus", name: "Kudus", position: "A" },
                { key: "solanke", name: "Solanke", position: "A" },
                { key: "marmoush", name: "Marmoush", position: "A" }
            ],
            substitutes: [
                { key: "dubravka", name: "Dubravka", position: "Q" },
                { key: "udogie", name: "Udogie", position: "D" },
                { key: "gallagher", name: "Gallagher", position: "M" },
                { key: "bentancur", name: "Bentancur", position: "M" },
                { key: "tel", name: "Tel", position: "A" }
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
                { key: "hornicek", name: "Hornicek", position: "Q" },
                { key: "dedic", name: "Dedic", position: "D" },
                { key: "thiaw", name: "Thiaw", position: "D" },
                { key: "botman", name: "Botman", position: "D" },
                { key: "hall", name: "Hall", position: "D" },
                { key: "miley", name: "Miley", position: "M" },
                { key: "gonzalezn", name: "Gonzalez N", position: "M" },
                { key: "willock", name: "Willock", position: "M" },
                { key: "barnes", name: "Barnes", position: "A" },
                { key: "wissa", name: "Wissa", position: "A", tier: "figura" },
                { key: "elanga", name: "Elanga", position: "A" }
            ],
            substitutes: [
                { key: "pope", name: "Pope", position: "Q" },
                { key: "burn", name: "Burn", position: "D" },
                { key: "joelinton", name: "Joelinton", position: "M" },
                { key: "murphy", name: "Murphy", position: "M" },
                { key: "osula", name: "Osula", position: "A" }
            ]
        },
        {
            id: "astonvilla",
            name: "Aston Villa",
            region: "inglaterra",
            jersey: {
                "home-kit": ["hsl(340, 60%, 32%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(340, 60%, 32%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "suzukiz", name: "Suzuki Z", position: "Q" },
                { key: "cash", name: "Cash", position: "D" },
                { key: "lindelof", name: "Lindelof", position: "D" },
                { key: "torresp", name: "Torres P", position: "D" },
                { key: "maatsen", name: "Maatsen", position: "D" },
                { key: "kamara", name: "Kamara", position: "M", tier: "figura" },
                { key: "mcginn", name: "McGinn", position: "M", tier: "figura" },
                { key: "goretzka", name: "Goretzka", position: "M" },
                { key: "buendia", name: "Buendia", position: "A" },
                { key: "jackson", name: "Jackson", position: "A" },
                { key: "garnacho", name: "Garnacho", position: "A" }
            ],
            substitutes: [
                { key: "bizot", name: "Bizot", position: "Q" },
                { key: "mings", name: "Mings", position: "D" },
                { key: "barkley", name: "Barkley", position: "M" },
                { key: "gomesj", name: "Gomes J", position: "M" },
                { key: "abraham", name: "Abraham", position: "A" }
            ]
        },
        {
            id: "psg",
            name: "Paris SG",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(225, 65%, 22%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(225, 65%, 22%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "safonov", name: "Safonov", position: "Q" },
                { key: "hakimi", name: "Hakimi", position: "D", tier: "figura" },
                { key: "marquinhos", name: "Marquinhos", position: "D", tier: "figura" },
                { key: "pacho", name: "Pacho", position: "D", tier: "figura" },
                { key: "mendes", name: "Mendes", position: "D", tier: "figura" },
                { key: "nevesj", name: "Neves J", position: "M", tier: "figura" },
                { key: "vitinha", name: "Vitinha", position: "M", tier: "estrella" },
                { key: "ruiz", name: "Ruiz", position: "M", tier: "figura" },
                { key: "doue", name: "Doue", position: "A", tier: "figura" },
                { key: "dembele", name: "Dembele", position: "A", tier: "estrella" },
                { key: "kvaratskhelia", name: "Kvaratskhelia", position: "A", tier: "estrella" }
            ],
            substitutes: [
                { key: "chevalier", name: "Chevalier", position: "Q" },
                { key: "zabarnyi", name: "Zabarnyi", position: "D" },
                { key: "zaireemery", name: "Zaire Emery", position: "M" },
                { key: "akliouche", name: "Akliouche", position: "M" },
                { key: "torresfr", name: "Torres Fr", position: "A" }
            ]
        },
        {
            id: "marseille",
            name: "Marseille",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(200, 75%, 55%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "delange", name: "De Lange", position: "Q" },
                { key: "eganriley", name: "Egan Riley", position: "D" },
                { key: "aguerd", name: "Aguerd", position: "D" },
                { key: "cornelius", name: "Cornelius", position: "D" },
                { key: "emerson", name: "Emerson", position: "D" },
                { key: "hojbjerg", name: "Hojbjerg", position: "M" },
                { key: "abdelli", name: "Abdelli", position: "M" },
                { key: "gomesa", name: "Gomes A", position: "M" },
                { key: "weah", name: "Weah", position: "A" },
                { key: "gouiri", name: "Gouiri", position: "A", tier: "figura" },
                { key: "paixao", name: "Paixao", position: "A" }
            ],
            substitutes: [
                { key: "vermot", name: "Vermot", position: "Q" },
                { key: "garciau", name: "Garcia U", position: "D" },
                { key: "kondogbia", name: "Kondogbia", position: "M" },
                { key: "harit", name: "Harit", position: "M" },
                { key: "maupay", name: "Maupay", position: "A" }
            ]
        },
        {
            id: "lyon",
            name: "Lyon",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(225, 65%, 35%)"],
                "away-kit": ["hsl(225, 65%, 35%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "greif", name: "Greif", position: "Q" },
                { key: "athekame", name: "Athekame", position: "D" },
                { key: "niakhate", name: "Niakhate", position: "D" },
                { key: "bacher", name: "Bacher", position: "D" },
                { key: "abner", name: "Abner", position: "D" },
                { key: "morton", name: "Morton", position: "M" },
                { key: "tolisso", name: "Tolisso", position: "M" },
                { key: "sulc", name: "Sulc", position: "M" },
                { key: "nuamah", name: "Nuamah", position: "A" },
                { key: "openda", name: "Openda", position: "A", tier: "figura" },
                { key: "nakamura", name: "Nakamura", position: "A" }
            ],
            substitutes: [
                { key: "descamps", name: "Descamps", position: "Q" },
                { key: "tagliafico", name: "Tagliafico", position: "D" },
                { key: "bidstrup", name: "Bidstrup", position: "M" },
                { key: "tessmann", name: "Tessmann", position: "M" },
                { key: "duranville", name: "Duranville", position: "A" }
            ]
        },
        {
            id: "monaco",
            name: "Monaco",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "hradecky", name: "Hradecky", position: "Q" },
                { key: "vanderson", name: "Vanderson", position: "D" },
                { key: "dier", name: "Dier", position: "D" },
                { key: "sane", name: "Sane", position: "D" },
                { key: "nazinho", name: "Nazinho", position: "D" },
                { key: "zakaria", name: "Zakaria", position: "M", tier: "figura" },
                { key: "camaral", name: "Camara L", position: "M" },
                { key: "golovin", name: "Golovin", position: "M", tier: "figura" },
                { key: "abline", name: "Abline", position: "A" },
                { key: "balogun", name: "Balogun", position: "A" },
                { key: "brunner", name: "Brunner", position: "A" }
            ],
            substitutes: [
                { key: "kohn", name: "Kohn", position: "Q" },
                { key: "salisu", name: "Salisu", position: "D" },
                { key: "coulibaly", name: "Coulibaly", position: "M" },
                { key: "minaminot", name: "Minamino T", position: "M" },
                { key: "fati", name: "Fati", position: "A" }
            ]
        },
        {
            id: "lille",
            name: "Lille",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 75%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 75%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "ozer", name: "Ozer", position: "Q" },
                { key: "santos", name: "Santos", position: "D" },
                { key: "ngoy", name: "Ngoy", position: "D" },
                { key: "alexsandro", name: "Alexsandro", position: "D" },
                { key: "perraud", name: "Perraud", position: "D" },
                { key: "andreb", name: "Andre B", position: "M" },
                { key: "mukau", name: "Mukau", position: "M" },
                { key: "haraldsson", name: "Haraldsson", position: "M", tier: "figura" },
                { key: "bakwa", name: "Bakwa", position: "A" },
                { key: "giroud", name: "Giroud", position: "A" },
                { key: "mbappee", name: "Mbappe E", position: "A" }
            ],
            substitutes: [
                { key: "gill", name: "Gill", position: "Q" },
                { key: "verdonk", name: "Verdonk", position: "D" },
                { key: "bentaleb", name: "Bentaleb", position: "M" },
                { key: "kjaergaard", name: "Kjaergaard", position: "M" },
                { key: "uedaa", name: "Ueda A", position: "A" }
            ]
        },
        {
            id: "nice",
            name: "Nice",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 75%, 40%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 75%, 40%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "dioufy", name: "Diouf Y", position: "Q" },
                { key: "clauss", name: "Clauss", position: "D" },
                { key: "abdelmoneim", name: "Abdelmoneim", position: "D" },
                { key: "mendy", name: "Mendy", position: "D" },
                { key: "nkounkou", name: "Nkounkou", position: "D" },
                { key: "ndayishimiye", name: "Ndayishimiye", position: "M" },
                { key: "witsel", name: "Witsel", position: "M" },
                { key: "diop", name: "Diop", position: "M" },
                { key: "wahi", name: "Wahi", position: "A" },
                { key: "amoura", name: "Amoura", position: "A" },
                { key: "jansson", name: "Jansson", position: "A" }
            ],
            substitutes: [
                { key: "boulhendi", name: "Boulhendi", position: "Q" },
                { key: "seidu", name: "Seidu", position: "D" },
                { key: "boudaoui", name: "Boudaoui", position: "M" },
                { key: "sanson", name: "Sanson", position: "M" },
                { key: "ngoumou", name: "Ngoumou", position: "A" }
            ]
        },
        {
            id: "lens",
            name: "Lens",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(48, 95%, 55%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 12%)", "hsl(48, 95%, 55%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "risser", name: "Risser", position: "Q" },
                { key: "aguilar", name: "Aguilar", position: "D" },
                { key: "todibo", name: "Todibo", position: "D" },
                { key: "ganiou", name: "Ganiou", position: "D" },
                { key: "udol", name: "Udol", position: "D" },
                { key: "haidara", name: "Haidara", position: "M" },
                { key: "bulatovic", name: "Bulatovic", position: "M" },
                { key: "cuisance", name: "Cuisance", position: "M" },
                { key: "thauvin", name: "Thauvin", position: "A", tier: "figura" },
                { key: "edouard", name: "Edouard", position: "A" },
                { key: "sima", name: "Sima", position: "A" }
            ],
            substitutes: [
                { key: "gorgelin", name: "Gorgelin", position: "Q" },
                { key: "baidoo", name: "Baidoo", position: "D" },
                { key: "hazard", name: "Hazard", position: "M" },
                { key: "titraoui", name: "Titraoui", position: "M" },
                { key: "sotoca", name: "Sotoca", position: "A" }
            ]
        },
        {
            id: "rennes",
            name: "Rennes",
            region: "francia",
            jersey: {
                "home-kit": ["hsl(355, 80%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 42%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "samba", name: "Samba", position: "Q" },
                { key: "reynolds", name: "Reynolds", position: "D" },
                { key: "cresswell", name: "Cresswell", position: "D" },
                { key: "rouault", name: "Rouault", position: "D" },
                { key: "merlin", name: "Merlin", position: "D" },
                { key: "rongier", name: "Rongier", position: "M" },
                { key: "camaram", name: "Camara M", position: "M" },
                { key: "szymanski", name: "Szymanski", position: "M" },
                { key: "blas", name: "Blas", position: "A" },
                { key: "lepaul", name: "Lepaul", position: "A" },
                { key: "altamari", name: "Al Tamari", position: "A" }
            ],
            substitutes: [
                { key: "lemaitre", name: "Lemaitre", position: "Q" },
                { key: "nagida", name: "Nagida", position: "D" },
                { key: "thomasson", name: "Thomasson", position: "M" },
                { key: "frankowski", name: "Frankowski", position: "M" },
                { key: "dia", name: "Dia", position: "A" }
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
                { key: "neuer", name: "Neuer", position: "Q", tier: "figura" },
                { key: "stanisic", name: "Stanisic", position: "D" },
                { key: "upamecano", name: "Upamecano", position: "D", tier: "figura" },
                { key: "tah", name: "Tah", position: "D", tier: "figura" },
                { key: "davies", name: "Davies", position: "D", tier: "figura" },
                { key: "kimmich", name: "Kimmich", position: "M", tier: "figura" },
                { key: "pavlovica", name: "Pavlovic A", position: "M", tier: "figura" },
                { key: "musiala", name: "Musiala", position: "M", tier: "estrella" },
                { key: "olise", name: "Olise", position: "A", tier: "estrella" },
                { key: "kane", name: "Kane", position: "A", tier: "estrella" },
                { key: "diazlu", name: "Diaz Lu", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "urbig", name: "Urbig", position: "Q" },
                { key: "kimm", name: "Kim M", position: "D" },
                { key: "laimer", name: "Laimer", position: "M" },
                { key: "karl", name: "Karl", position: "M" },
                { key: "gnabry", name: "Gnabry", position: "A" }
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
                { key: "kobel", name: "Kobel", position: "Q", tier: "figura" },
                { key: "ryerson", name: "Ryerson", position: "D" },
                { key: "anton", name: "Anton", position: "D" },
                { key: "schlotterbeck", name: "Schlotterbeck", position: "D", tier: "figura" },
                { key: "svensson", name: "Svensson", position: "D" },
                { key: "bellinghamjo", name: "Bellingham Jo", position: "M" },
                { key: "nmecha", name: "Nmecha", position: "M" },
                { key: "veerman", name: "Veerman", position: "M" },
                { key: "nwaneri", name: "Nwaneri", position: "A" },
                { key: "guirassy", name: "Guirassy", position: "A", tier: "figura" },
                { key: "beier", name: "Beier", position: "A" }
            ],
            substitutes: [
                { key: "meyer", name: "Meyer", position: "Q" },
                { key: "bensebaini", name: "Bensebaini", position: "D" },
                { key: "sabitzer", name: "Sabitzer", position: "M" },
                { key: "karetsas", name: "Karetsas", position: "M" },
                { key: "silvaf", name: "Silva F", position: "A" }
            ]
        },
        {
            id: "leverkusen",
            name: "Leverkusen",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(355, 85%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 85%, 45%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "flekken", name: "Flekken", position: "Q" },
                { key: "vazquezl", name: "Vazquez L", position: "D" },
                { key: "quansah", name: "Quansah", position: "D" },
                { key: "tapsoba", name: "Tapsoba", position: "D" },
                { key: "gutierrez", name: "Gutierrez", position: "D" },
                { key: "fernandez", name: "Fernandez", position: "M" },
                { key: "garciaa", name: "Garcia A", position: "M", tier: "figura" },
                { key: "tillman", name: "Tillman", position: "M" },
                { key: "maza", name: "Maza", position: "A" },
                { key: "schick", name: "Schick", position: "A", tier: "figura" },
                { key: "diaby", name: "Diaby", position: "A" }
            ],
            substitutes: [
                { key: "blaswich", name: "Blaswich", position: "Q" },
                { key: "medina", name: "Medina", position: "D" },
                { key: "andrich", name: "Andrich", position: "M" },
                { key: "hofmann", name: "Hofmann", position: "M" },
                { key: "kofane", name: "Kofane", position: "A" }
            ]
        },
        {
            id: "leipzig",
            name: "RB Leipzig",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"],
                "away-kit": ["hsl(225, 60%, 22%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "vandevoordt", name: "Vandevoordt", position: "Q" },
                { key: "baku", name: "Baku", position: "D" },
                { key: "orban", name: "Orban", position: "D" },
                { key: "lukeba", name: "Lukeba", position: "D" },
                { key: "raum", name: "Raum", position: "D" },
                { key: "seiwald", name: "Seiwald", position: "M" },
                { key: "elaynaoui", name: "El Aynaoui", position: "M" },
                { key: "banzuzi", name: "Banzuzi", position: "M" },
                { key: "nusa", name: "Nusa", position: "A" },
                { key: "nkunku", name: "Nkunku", position: "A", tier: "figura" },
                { key: "bakayoko", name: "Bakayoko", position: "A" }
            ],
            substitutes: [
                { key: "nyland", name: "Nyland", position: "Q" },
                { key: "henrichs", name: "Henrichs", position: "D" },
                { key: "reitz", name: "Reitz", position: "M" },
                { key: "baumgartner", name: "Baumgartner", position: "M" },
                { key: "romulo", name: "Romulo", position: "A" }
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
                { key: "bredlow", name: "Bredlow", position: "Q" },
                { key: "vagnoman", name: "Vagnoman", position: "D" },
                { key: "jeltsch", name: "Jeltsch", position: "D" },
                { key: "chabot", name: "Chabot", position: "D" },
                { key: "mittelstadt", name: "Mittelstadt", position: "D" },
                { key: "stiller", name: "Stiller", position: "M", tier: "figura" },
                { key: "karazor", name: "Karazor", position: "M" },
                { key: "elkhannouss", name: "El Khannouss", position: "M" },
                { key: "fuhrich", name: "Fuhrich", position: "A" },
                { key: "undav", name: "Undav", position: "A", tier: "figura" },
                { key: "demirovic", name: "Demirovic", position: "A" }
            ],
            substitutes: [
                { key: "seimen", name: "Seimen", position: "Q" },
                { key: "hendriks", name: "Hendriks", position: "D" },
                { key: "promel", name: "Promel", position: "M" },
                { key: "nartey", name: "Nartey", position: "M" },
                { key: "leweling", name: "Leweling", position: "A" }
            ]
        },
        {
            id: "frankfurt",
            name: "E Frankfurt",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 10%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "atubolu", name: "Atubolu", position: "Q" },
                { key: "baum", name: "Baum", position: "D" },
                { key: "koch", name: "Koch", position: "D" },
                { key: "brassier", name: "Brassier", position: "D" },
                { key: "kosugi", name: "Kosugi", position: "D" },
                { key: "onyedika", name: "Onyedika", position: "M" },
                { key: "gotze", name: "Gotze", position: "M" },
                { key: "uzun", name: "Uzun", position: "M" },
                { key: "doan", name: "Doan", position: "A" },
                { key: "burkardt", name: "Burkardt", position: "A", tier: "figura" },
                { key: "knauff", name: "Knauff", position: "A" }
            ],
            substitutes: [
                { key: "grahl", name: "Grahl", position: "Q" },
                { key: "collins", name: "Collins", position: "D" },
                { key: "chaibi", name: "Chaibi", position: "M" },
                { key: "aseko", name: "Aseko", position: "M" },
                { key: "ebnoutalib", name: "Ebnoutalib", position: "A" }
            ]
        },
        {
            id: "gladbach",
            name: "M Gladbach",
            region: "alemania",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(145, 55%, 30%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "nicolas", name: "Nicolas", position: "Q" },
                { key: "scally", name: "Scally", position: "D" },
                { key: "diks", name: "Diks", position: "D" },
                { key: "itakura", name: "Itakura", position: "D" },
                { key: "ullrich", name: "Ullrich", position: "D" },
                { key: "sander", name: "Sander", position: "M" },
                { key: "neuhaus", name: "Neuhaus", position: "M" },
                { key: "stoger", name: "Stoger", position: "M" },
                { key: "honorat", name: "Honorat", position: "A" },
                { key: "kleindienst", name: "Kleindienst", position: "A" },
                { key: "hack", name: "Hack", position: "A" }
            ],
            substitutes: [
                { key: "olschowsky", name: "Olschowsky", position: "Q" },
                { key: "hashioka", name: "Hashioka", position: "D" },
                { key: "bolin", name: "Bolin", position: "M" },
                { key: "mohya", name: "Mohya", position: "M" },
                { key: "machino", name: "Machino", position: "A" }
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
                { key: "hein", name: "Hein", position: "Q" },
                { key: "weiser", name: "Weiser", position: "D" },
                { key: "pieper", name: "Pieper", position: "D" },
                { key: "friedl", name: "Friedl", position: "D" },
                { key: "deman", name: "Deman", position: "D" },
                { key: "stage", name: "Stage", position: "M" },
                { key: "reis", name: "Reis", position: "M" },
                { key: "lynen", name: "Lynen", position: "M" },
                { key: "grull", name: "Grull", position: "A" },
                { key: "fullkrug", name: "Fullkrug", position: "A" },
                { key: "dinkci", name: "Dinkci", position: "A" }
            ],
            substitutes: [
                { key: "kolke", name: "Kolke", position: "Q" },
                { key: "stark", name: "Stark", position: "D" },
                { key: "regeer", name: "Regeer", position: "M" },
                { key: "alvero", name: "Alvero", position: "M" },
                { key: "njinmah", name: "Njinmah", position: "A" }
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
                { key: "vicario", name: "Vicario", position: "Q" },
                { key: "kalulu", name: "Kalulu", position: "D" },
                { key: "bremer", name: "Bremer", position: "D", tier: "figura" },
                { key: "lucumi", name: "Lucumi", position: "D" },
                { key: "cambiaso", name: "Cambiaso", position: "D" },
                { key: "locatelli", name: "Locatelli", position: "M" },
                { key: "douglasluiz", name: "Douglas Luiz", position: "M" },
                { key: "koopmeiners", name: "Koopmeiners", position: "M" },
                { key: "conceicao", name: "Conceicao", position: "A" },
                { key: "kolomuani", name: "Kolo Muani", position: "A" },
                { key: "yildiz", name: "Yildiz", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "grabara", name: "Grabara", position: "Q" },
                { key: "gatti", name: "Gatti", position: "D" },
                { key: "mckennie", name: "McKennie", position: "M" },
                { key: "thuramk", name: "Thuram K", position: "M" },
                { key: "woltemade", name: "Woltemade", position: "A" }
            ]
        },
        {
            id: "inter",
            name: "Inter M",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(215, 75%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(215, 75%, 35%)"]
            },
            strategy: "3-5-2",
            lineup: [
                { key: "martinezj", name: "Martinez J", position: "Q" },
                { key: "akanji", name: "Akanji", position: "D" },
                { key: "bastoni", name: "Bastoni", position: "D", tier: "figura" },
                { key: "bisseck", name: "Bisseck", position: "D" },
                { key: "dioufa", name: "Diouf A", position: "M" },
                { key: "barella", name: "Barella", position: "M", tier: "figura" },
                { key: "calhanoglu", name: "Calhanoglu", position: "M", tier: "figura" },
                { key: "sucicp", name: "Sucic P", position: "M" },
                { key: "dimarco", name: "Dimarco", position: "M", tier: "figura" },
                { key: "martinezla", name: "Martinez La", position: "A", tier: "figura" },
                { key: "thuramm", name: "Thuram M", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "provedel", name: "Provedel", position: "Q" },
                { key: "stones", name: "Stones", position: "D" },
                { key: "mkhitaryan", name: "Mkhitaryan", position: "M" },
                { key: "zielinski", name: "Zielinski", position: "M" },
                { key: "esposito", name: "Esposito", position: "A" }
            ]
        },
        {
            id: "milan",
            name: "AC Milan",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(355, 80%, 42%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 42%)"]
            },
            strategy: "3-5-2",
            lineup: [
                { key: "maignan", name: "Maignan", position: "Q", tier: "figura" },
                { key: "dewinter", name: "De Winter", position: "D" },
                { key: "gila", name: "Gila", position: "D" },
                { key: "pavlovics", name: "Pavlovic S", position: "D" },
                { key: "musah", name: "Musah", position: "M" },
                { key: "jashari", name: "Jashari", position: "M" },
                { key: "modric", name: "Modric", position: "M", tier: "figura" },
                { key: "rabiot", name: "Rabiot", position: "M" },
                { key: "estupinan", name: "Estupinan", position: "M" },
                { key: "pulisic", name: "Pulisic", position: "A", tier: "figura" },
                { key: "ramos", name: "Ramos", position: "A" }
            ],
            substitutes: [
                { key: "terracciano", name: "Terracciano", position: "Q" },
                { key: "tomori", name: "Tomori", position: "D" },
                { key: "loftuscheek", name: "Loftus Cheek", position: "M" },
                { key: "saelemaekers", name: "Saelemaekers", position: "M" },
                { key: "hutchinson", name: "Hutchinson", position: "A" }
            ]
        },
        {
            id: "napoli",
            name: "Napoli",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(200, 75%, 50%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "meret", name: "Meret", position: "Q" },
                { key: "dilorenzo", name: "Di Lorenzo", position: "D" },
                { key: "rrahmani", name: "Rrahmani", position: "D" },
                { key: "buongiorno", name: "Buongiorno", position: "D" },
                { key: "olivera", name: "Olivera", position: "D" },
                { key: "lobotka", name: "Lobotka", position: "M", tier: "figura" },
                { key: "mctominay", name: "McTominay", position: "M", tier: "figura" },
                { key: "debruyne", name: "De Bruyne", position: "M", tier: "figura" },
                { key: "politano", name: "Politano", position: "A" },
                { key: "hojlund", name: "Hojlund", position: "A" },
                { key: "lang", name: "Lang", position: "A" }
            ],
            substitutes: [
                { key: "milinkovic", name: "Milinkovic", position: "Q" },
                { key: "spinazzola", name: "Spinazzola", position: "D" },
                { key: "anguissa", name: "Anguissa", position: "M" },
                { key: "gilmour", name: "Gilmour", position: "M" },
                { key: "neres", name: "Neres", position: "A" }
            ]
        },
        {
            id: "roma",
            name: "AS Roma",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(350, 65%, 32%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(350, 65%, 32%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "svilar", name: "Svilar", position: "Q", tier: "figura" },
                { key: "mancini", name: "Mancini", position: "D" },
                { key: "ndicka", name: "Ndicka", position: "D" },
                { key: "hermoso", name: "Hermoso", position: "D" },
                { key: "molina", name: "Molina", position: "M" },
                { key: "kone", name: "Kone", position: "M" },
                { key: "cristante", name: "Cristante", position: "M" },
                { key: "wesley", name: "Wesley", position: "M" },
                { key: "soule", name: "Soule", position: "A" },
                { key: "malen", name: "Malen", position: "A" },
                { key: "dybala", name: "Dybala", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "gollini", name: "Gollini", position: "Q" },
                { key: "balerdi", name: "Balerdi", position: "D" },
                { key: "deroon", name: "De Roon", position: "M" },
                { key: "pisilli", name: "Pisilli", position: "M" },
                { key: "castros", name: "Castro S", position: "A" }
            ]
        },
        {
            id: "lazio",
            name: "Lazio",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(200, 65%, 70%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(200, 65%, 70%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "mandas", name: "Mandas", position: "Q" },
                { key: "marusic", name: "Marusic", position: "D" },
                { key: "provstgaard", name: "Provstgaard", position: "D" },
                { key: "sutalo", name: "Sutalo", position: "D" },
                { key: "tavares", name: "Tavares", position: "D" },
                { key: "rovella", name: "Rovella", position: "M" },
                { key: "taylor", name: "Taylor", position: "M" },
                { key: "frattesi", name: "Frattesi", position: "M" },
                { key: "isaksen", name: "Isaksen", position: "A" },
                { key: "pinamonti", name: "Pinamonti", position: "A" },
                { key: "zaccagni", name: "Zaccagni", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "motta", name: "Motta", position: "Q" },
                { key: "doekhi", name: "Doekhi", position: "D" },
                { key: "belahyane", name: "Belahyane", position: "M" },
                { key: "delebashiru", name: "Dele Bashiru", position: "M" },
                { key: "gudmundsson", name: "Gudmundsson", position: "A" }
            ]
        },
        {
            id: "atalanta",
            name: "Atalanta",
            region: "italia",
            jersey: {
                "home-kit": ["hsl(215, 70%, 30%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(215, 70%, 30%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "carnesecchi", name: "Carnesecchi", position: "Q" },
                { key: "scalvini", name: "Scalvini", position: "D" },
                { key: "hien", name: "Hien", position: "D" },
                { key: "kolasinac", name: "Kolasinac", position: "D" },
                { key: "bellanova", name: "Bellanova", position: "M" },
                { key: "ederson", name: "Ederson", position: "M" },
                { key: "kessie", name: "Kessie", position: "M" },
                { key: "zalewski", name: "Zalewski", position: "M" },
                { key: "deketelaere", name: "De Ketelaere", position: "A", tier: "figura" },
                { key: "scamacca", name: "Scamacca", position: "A" },
                { key: "raspadori", name: "Raspadori", position: "A" }
            ],
            substitutes: [
                { key: "sportiello", name: "Sportiello", position: "Q" },
                { key: "kossounou", name: "Kossounou", position: "D" },
                { key: "pasalic", name: "Pasalic", position: "M" },
                { key: "samardzic", name: "Samardzic", position: "M" },
                { key: "krstovic", name: "Krstovic", position: "A" }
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
                { key: "degea", name: "De Gea", position: "Q", tier: "figura" },
                { key: "pongracic", name: "Pongracic", position: "D" },
                { key: "dragusin", name: "Dragusin", position: "D" },
                { key: "ranieri", name: "Ranieri", position: "D" },
                { key: "dodo", name: "Dodo", position: "M" },
                { key: "fagioli", name: "Fagioli", position: "M" },
                { key: "ndour", name: "Ndour", position: "M" },
                { key: "goncalves", name: "Goncalves", position: "M" },
                { key: "jimenez", name: "Jimenez", position: "M" },
                { key: "mastantuono", name: "Mastantuono", position: "A" },
                { key: "pellegrinomat", name: "Pellegrino Mat", position: "A" }
            ],
            substitutes: [
                { key: "christensen", name: "Christensen", position: "Q" },
                { key: "viery", name: "Viery", position: "D" },
                { key: "brescianini", name: "Brescianini", position: "M" },
                { key: "atta", name: "Atta", position: "M" },
                { key: "gnonto", name: "Gnonto", position: "A" }
            ]
        },
        {
            id: "realmadrid",
            name: "R Madrid",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(225, 50%, 20%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "courtois", name: "Courtois", position: "Q", tier: "figura" },
                { key: "alexandera", name: "Alexander A", position: "D", tier: "figura" },
                { key: "huijsen", name: "Huijsen", position: "D", tier: "figura" },
                { key: "konate", name: "Konate", position: "D", tier: "figura" },
                { key: "cucurella", name: "Cucurella", position: "D" },
                { key: "valverde", name: "Valverde", position: "M", tier: "figura" },
                { key: "tchouameni", name: "Tchouameni", position: "M", tier: "figura" },
                { key: "bellinghamju", name: "Bellingham Ju", position: "M", tier: "estrella" },
                { key: "guler", name: "Guler", position: "A", tier: "figura" },
                { key: "mbappek", name: "Mbappe K", position: "A", tier: "estrella" },
                { key: "vinicius", name: "Vinicius", position: "A", tier: "estrella" }
            ],
            substitutes: [
                { key: "lunin", name: "Lunin", position: "Q" },
                { key: "rudiger", name: "Rudiger", position: "D" },
                { key: "camavinga", name: "Camavinga", position: "M" },
                { key: "silvab", name: "Silva B", position: "M", tier: "figura" },
                { key: "diomande", name: "Diomande", position: "A" }
            ]
        },
        {
            id: "barcelona",
            name: "Barcelona",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(345, 65%, 30%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(50, 90%, 60%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "garciaj", name: "Garcia J", position: "Q", tier: "figura" },
                { key: "kounde", name: "Kounde", position: "D", tier: "figura" },
                { key: "cubarsi", name: "Cubarsi", position: "D", tier: "figura" },
                { key: "garciae", name: "Garcia E", position: "D" },
                { key: "marting", name: "Martin G", position: "D" },
                { key: "pedri", name: "Pedri", position: "M", tier: "estrella" },
                { key: "rodri", name: "Rodri", position: "M", tier: "figura" },
                { key: "olmo", name: "Olmo", position: "M", tier: "figura" },
                { key: "yamal", name: "Yamal", position: "A", tier: "estrella" },
                { key: "gordon", name: "Gordon", position: "A", tier: "figura" },
                { key: "raphinha", name: "Raphinha", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "szczesny", name: "Szczesny", position: "Q" },
                { key: "cancelo", name: "Cancelo", position: "D" },
                { key: "lopezf", name: "Lopez F", position: "M" },
                { key: "gavi", name: "Gavi", position: "M" },
                { key: "adeyemi", name: "Adeyemi", position: "A" }
            ]
        },
        {
            id: "atletico",
            name: "Atletico M",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(220, 60%, 25%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "oblak", name: "Oblak", position: "Q", tier: "figura" },
                { key: "pubill", name: "Pubill", position: "D" },
                { key: "romeroc", name: "Romero C", position: "D", tier: "figura" },
                { key: "hancko", name: "Hancko", position: "D" },
                { key: "grimaldo", name: "Grimaldo", position: "D" },
                { key: "llorentem", name: "Llorente M", position: "M" },
                { key: "hjulmand", name: "Hjulmand", position: "M" },
                { key: "barriosp", name: "Barrios P", position: "M" },
                { key: "baena", name: "Baena", position: "M" },
                { key: "alvarez", name: "Alvarez", position: "A", tier: "figura" },
                { key: "lookman", name: "Lookman", position: "A" }
            ],
            substitutes: [
                { key: "musso", name: "Musso", position: "Q" },
                { key: "lenormand", name: "Le Normand", position: "D" },
                { key: "koke", name: "Koke", position: "M" },
                { key: "lee", name: "Lee", position: "M" },
                { key: "simeone", name: "Simeone", position: "A" }
            ]
        },
        {
            id: "athletic",
            name: "Athletic C",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(0, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 10%)", "hsl(0, 0%, 96%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "simon", name: "Simon", position: "Q" },
                { key: "areso", name: "Areso", position: "D" },
                { key: "paredesa", name: "Paredes A", position: "D" },
                { key: "laporte", name: "Laporte", position: "D" },
                { key: "berchiche", name: "Berchiche", position: "D" },
                { key: "galarreta", name: "Galarreta", position: "M" },
                { key: "jauregizar", name: "Jauregizar", position: "M" },
                { key: "sancet", name: "Sancet", position: "M", tier: "figura" },
                { key: "williamsi", name: "Williams I", position: "A" },
                { key: "berenguer", name: "Berenguer", position: "A" },
                { key: "williamsn", name: "Williams N", position: "A", tier: "figura" }
            ],
            substitutes: [
                { key: "padilla", name: "Padilla", position: "Q" },
                { key: "vivian", name: "Vivian", position: "D" },
                { key: "navarror", name: "Navarro R", position: "M" },
                { key: "canales", name: "Canales", position: "M" },
                { key: "guruzeta", name: "Guruzeta", position: "A" }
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
                { key: "remiro", name: "Remiro", position: "Q" },
                { key: "aramburu", name: "Aramburu", position: "D" },
                { key: "martinj", name: "Martin J", position: "D" },
                { key: "zubeldia", name: "Zubeldia", position: "D" },
                { key: "gomezs", name: "Gomez S", position: "D" },
                { key: "herrera", name: "Herrera", position: "M" },
                { key: "soler", name: "Soler", position: "M" },
                { key: "sucicl", name: "Sucic L", position: "M" },
                { key: "kubo", name: "Kubo", position: "A", tier: "figura" },
                { key: "oyarzabal", name: "Oyarzabal", position: "A", tier: "figura" },
                { key: "guedes", name: "Guedes", position: "A" }
            ],
            substitutes: [
                { key: "marrero", name: "Marrero", position: "Q" },
                { key: "munoz", name: "Munoz", position: "D" },
                { key: "turrientes", name: "Turrientes", position: "M" },
                { key: "zakharyan", name: "Zakharyan", position: "M" },
                { key: "oskarsson", name: "Oskarsson", position: "A" }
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
                { key: "vlachodimos", name: "Vlachodimos", position: "Q" },
                { key: "iglesias", name: "Iglesias", position: "D" },
                { key: "salas", name: "Salas", position: "D" },
                { key: "castrin", name: "Castrin", position: "D" },
                { key: "suazo", name: "Suazo", position: "D" },
                { key: "agoume", name: "Agoume", position: "M" },
                { key: "fofanay", name: "Fofana Y", position: "M" },
                { key: "vargas", name: "Vargas", position: "M" },
                { key: "correia", name: "Correia", position: "A" },
                { key: "romeroi", name: "Romero I", position: "A" },
                { key: "ejuke", name: "Ejuke", position: "A" }
            ],
            substitutes: [
                { key: "gonzalezf", name: "Gonzalez F", position: "Q" },
                { key: "sangante", name: "Sangante", position: "D" },
                { key: "kochorashvili", name: "Kochorashvili", position: "M" },
                { key: "guridi", name: "Guridi", position: "M" },
                { key: "ure", name: "Ure", position: "A" }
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
                { key: "dimitrievski", name: "Dimitrievski", position: "Q" },
                { key: "maffeo", name: "Maffeo", position: "D" },
                { key: "tarrega", name: "Tarrega", position: "D" },
                { key: "diakhaby", name: "Diakhaby", position: "D" },
                { key: "gaya", name: "Gaya", position: "D" },
                { key: "pepelu", name: "Pepelu", position: "M" },
                { key: "guerra", name: "Guerra", position: "M" },
                { key: "rodriguez", name: "Rodriguez", position: "M" },
                { key: "ugrinic", name: "Ugrinic", position: "M" },
                { key: "danjuma", name: "Danjuma", position: "A" },
                { key: "duro", name: "Duro", position: "A" }
            ],
            substitutes: [
                { key: "riveroc", name: "Rivero C", position: "Q" },
                { key: "vazquezj", name: "Vazquez J", position: "D" },
                { key: "elliott", name: "Elliott", position: "M" },
                { key: "dieng", name: "Dieng", position: "M" },
                { key: "sadiq", name: "Sadiq", position: "A" }
            ]
        },
        {
            id: "betis",
            name: "R Betis",
            region: "espana",
            jersey: {
                "home-kit": ["hsl(145, 65%, 30%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "valles", name: "Valles", position: "Q" },
                { key: "bellerin", name: "Bellerin", position: "D" },
                { key: "natan", name: "Natan", position: "D" },
                { key: "bartra", name: "Bartra", position: "D" },
                { key: "garciaf", name: "Garcia F", position: "D" },
                { key: "roca", name: "Roca", position: "M" },
                { key: "fornals", name: "Fornals", position: "M" },
                { key: "isco", name: "Isco", position: "M", tier: "figura" },
                { key: "antony", name: "Antony", position: "A", tier: "figura" },
                { key: "hernandezj", name: "Hernandez J", position: "A" },
                { key: "ezzalzouli", name: "Ezzalzouli", position: "A" }
            ],
            substitutes: [
                { key: "conde", name: "Conde", position: "Q" },
                { key: "llorented", name: "Llorente D", position: "D" },
                { key: "locelso", name: "Lo Celso", position: "M" },
                { key: "deossa", name: "Deossa", position: "M" },
                { key: "parrott", name: "Parrott", position: "A" }
            ]
        },
        {
            id: "kashima",
            name: "Kashima A",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(350, 75%, 32%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(350, 75%, 32%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "hayakawa", name: "Hayakawa", position: "Q" },
                { key: "uedan", name: "Ueda N", position: "D" },
                { key: "sekigawa", name: "Sekigawa", position: "D" },
                { key: "kimt", name: "Kim T", position: "D" },
                { key: "anzai", name: "Anzai", position: "D" },
                { key: "misao", name: "Misao", position: "M" },
                { key: "bueno", name: "Bueno", position: "M" },
                { key: "matsumuray", name: "Matsumura Y", position: "M" },
                { key: "shibasaki", name: "Shibasaki", position: "M" },
                { key: "suzukiy", name: "Suzuki Y", position: "A", tier: "figura" },
                { key: "pereiral", name: "Pereira L", position: "A" }
            ],
            substitutes: [
                { key: "kajikawa", name: "Kajikawa", position: "Q" },
                { key: "tsukui", name: "Tsukui", position: "D" },
                { key: "hayashih", name: "Hayashi H", position: "M" },
                { key: "higuchi", name: "Higuchi", position: "M" },
                { key: "cavric", name: "Cavric", position: "A" }
            ]
        },
        {
            id: "urawa",
            name: "Urawa Reds",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(355, 85%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 85%, 45%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "nishikawa", name: "Nishikawa", position: "Q" },
                { key: "hayashik", name: "Hayashi K", position: "D" },
                { key: "boza", name: "Boza", position: "D" },
                { key: "miyamoto", name: "Miyamoto", position: "D" },
                { key: "nemoto", name: "Nemoto", position: "D" },
                { key: "savio", name: "Savio", position: "M", tier: "figura" },
                { key: "yasui", name: "Yasui", position: "M" },
                { key: "watanabe", name: "Watanabe", position: "M" },
                { key: "kaneko", name: "Kaneko", position: "M" },
                { key: "minaminoh", name: "Minamino H", position: "A" },
                { key: "komori", name: "Komori", position: "A" }
            ],
            substitutes: [
                { key: "fukui", name: "Fukui", position: "Q" },
                { key: "yamanem", name: "Yamane M", position: "D" },
                { key: "gustafsson", name: "Gustafsson", position: "M" },
                { key: "naganuma", name: "Naganuma", position: "M" },
                { key: "onaiwu", name: "Onaiwu", position: "A" }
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
                { key: "iikura", name: "Iikura", position: "Q" },
                { key: "inoue", name: "Inoue", position: "D" },
                { key: "quinones", name: "Quinones", position: "D" },
                { key: "suwama", name: "Suwama", position: "D" },
                { key: "tsunoda", name: "Tsunoda", position: "D" },
                { key: "yamaner", name: "Yamane R", position: "M" },
                { key: "amano", name: "Amano", position: "M" },
                { key: "matsumurak", name: "Matsumura K", position: "M" },
                { key: "miyaichi", name: "Miyaichi", position: "A" },
                { key: "tanimura", name: "Tanimura", position: "A" },
                { key: "kondo", name: "Kondo", position: "A" }
            ],
            substitutes: [
                { key: "blancor", name: "Blanco R", position: "Q" },
                { key: "fujiis", name: "Fujii S", position: "D" },
                { key: "suzukitoi", name: "Suzuki Toi", position: "M" },
                { key: "kida", name: "Kida", position: "M" },
                { key: "araujoy", name: "Araujo Y", position: "A" }
            ]
        },
        {
            id: "kawasaki",
            name: "Kawasaki F",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(200, 80%, 50%)", "hsl(0, 0%, 10%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(0, 0%, 10%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "brodersen", name: "Brodersen", position: "Q" },
                { key: "yamahara", name: "Yamahara", position: "D" },
                { key: "taniguchi", name: "Taniguchi", position: "D" },
                { key: "romano", name: "Romano", position: "D" },
                { key: "sasakia", name: "Sasaki A", position: "D" },
                { key: "tachibanada", name: "Tachibanada", position: "M" },
                { key: "yamamoto", name: "Yamamoto", position: "M" },
                { key: "wakisaka", name: "Wakisaka", position: "M", tier: "figura" },
                { key: "ito", name: "Ito", position: "A" },
                { key: "lacerda", name: "Lacerda", position: "A" },
                { key: "marcinho", name: "Marcinho", position: "A" }
            ],
            substitutes: [
                { key: "lazar", name: "Lazar", position: "Q" },
                { key: "uremovic", name: "Uremovic", position: "D" },
                { key: "ozeki", name: "Ozeki", position: "M" },
                { key: "kawahara", name: "Kawahara", position: "M" },
                { key: "kobayashi", name: "Kobayashi", position: "A" }
            ]
        },
        {
            id: "gamba",
            name: "Gamba Osaka",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(220, 70%, 35%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(220, 70%, 35%)"]
            },
            strategy: "4-4-2",
            lineup: [
                { key: "ichimori", name: "Ichimori", position: "Q" },
                { key: "handa", name: "Handa", position: "D" },
                { key: "nakatani", name: "Nakatani", position: "D" },
                { key: "fukuoka", name: "Fukuoka", position: "D" },
                { key: "hatsuse", name: "Hatsuse", position: "D" },
                { key: "abe", name: "Abe", position: "M" },
                { key: "mito", name: "Mito", position: "M" },
                { key: "okunuki", name: "Okunuki", position: "M" },
                { key: "meshino", name: "Meshino", position: "M" },
                { key: "jebali", name: "Jebali", position: "A" },
                { key: "usami", name: "Usami", position: "A" }
            ],
            substitutes: [
                { key: "higashiguchi", name: "Higashiguchi", position: "Q" },
                { key: "kishimoto", name: "Kishimoto", position: "D" },
                { key: "suzukitok", name: "Suzuki Tok", position: "M" },
                { key: "kurata", name: "Kurata", position: "M" },
                { key: "yamashita", name: "Yamashita", position: "A" }
            ]
        },
        {
            id: "nagoya",
            name: "Nagoya G",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(355, 80%, 45%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(355, 80%, 45%)"]
            },
            strategy: "3-4-3",
            lineup: [
                { key: "schmidt", name: "Schmidt", position: "Q" },
                { key: "hara", name: "Hara", position: "D" },
                { key: "fujiih", name: "Fujii H", position: "D" },
                { key: "nogami", name: "Nogami", position: "D" },
                { key: "nakayama", name: "Nakayama", position: "M" },
                { key: "inagaki", name: "Inagaki", position: "M" },
                { key: "takamine", name: "Takamine", position: "M" },
                { key: "izumi", name: "Izumi", position: "M" },
                { key: "morishima", name: "Morishima", position: "A" },
                { key: "kimura", name: "Kimura", position: "A" },
                { key: "yamagishi", name: "Yamagishi", position: "A" }
            ],
            substitutes: [
                { key: "pisano", name: "Pisano", position: "Q" },
                { key: "sato", name: "Sato", position: "D" },
                { key: "uchida", name: "Uchida", position: "M" },
                { key: "koda", name: "Koda", position: "M" },
                { key: "nagai", name: "Nagai", position: "A" }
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
                { key: "osakok", name: "Osako K", position: "Q" },
                { key: "arai", name: "Arai", position: "D" },
                { key: "araki", name: "Araki", position: "D" },
                { key: "sasakis", name: "Sasaki S", position: "D" },
                { key: "nakano", name: "Nakano", position: "M" },
                { key: "kawabe", name: "Kawabe", position: "M" },
                { key: "matsumoto", name: "Matsumoto", position: "M" },
                { key: "higashi", name: "Higashi", position: "M" },
                { key: "kato", name: "Kato", position: "A" },
                { key: "haller", name: "Haller", position: "A", tier: "figura" },
                { key: "suzukia", name: "Suzuki A", position: "A" }
            ],
            substitutes: [
                { key: "ouchi", name: "Ouchi", position: "Q" },
                { key: "kimj", name: "Kim J", position: "D" },
                { key: "suga", name: "Suga", position: "M" },
                { key: "kawamura", name: "Kawamura", position: "M" },
                { key: "asano", name: "Asano", position: "A" }
            ]
        },
        {
            id: "vissel",
            name: "Vissel Kobe",
            region: "japon",
            jersey: {
                "home-kit": ["hsl(345, 60%, 30%)", "hsl(0, 0%, 96%)"],
                "away-kit": ["hsl(0, 0%, 96%)", "hsl(345, 60%, 30%)"]
            },
            strategy: "4-3-3",
            lineup: [
                { key: "gonda", name: "Gonda", position: "Q" },
                { key: "sakai", name: "Sakai", position: "D" },
                { key: "thuler", name: "Thuler", position: "D" },
                { key: "yamakawa", name: "Yamakawa", position: "D" },
                { key: "nagato", name: "Nagato", position: "D" },
                { key: "ideguchi", name: "Ideguchi", position: "M" },
                { key: "goke", name: "Goke", position: "M" },
                { key: "ogihara", name: "Ogihara", position: "M" },
                { key: "muto", name: "Muto", position: "A" },
                { key: "osakoy", name: "Osako Y", position: "A", tier: "figura" },
                { key: "komatsu", name: "Komatsu", position: "A" }
            ],
            substitutes: [
                { key: "maekawa", name: "Maekawa", position: "Q" },
                { key: "iino", name: "Iino", position: "D" },
                { key: "iwamoto", name: "Iwamoto", position: "M" },
                { key: "takahashi", name: "Takahashi", position: "M" },
                { key: "erik", name: "Erik", position: "A" }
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

// ---- Energía por rol (criterio completo en ENERGIA.md) ----
// Cada jugador tiene un rol; la energía sale de esta tabla al cargar el juego.
// Sin "tier": los titulares (lineup) son "titular" y los suplentes (substitutes) son "suplente".
// Para cambiar el criterio, se cambia la tabla (o se agrega un ajuste por liga), no los jugadores.
window.energyRules = {
    tiers: {
        estrella: 9, // estrella mundial: pocas en todo el juego
        figura: 8,   // figura de su club (Boca o River tienen 1 o 2; los grandes de Europa, varias)
        titular: 7,  // masa titular: igual en todas las ligas
        suplente: 6, // masa suplente: igual en todas las ligas
        relleno: 5   // solo equipos chicos
    },
    // ajuste opcional por liga (region), se suma a la tabla; ej. japon: -1
    regionOffset: {},
    min: 4,
    max: 9
};

(function applyEnergyRules(rules) {
    window.gameTeams.forEach(function(team) {
        // los equipos especiales (Sega) conservan su energía fija
        if (team.region === "especial") {
            return;
        }
        var offset = rules.regionOffset[team.region] || 0;
        [["lineup", "titular"], ["substitutes", "suplente"]].forEach(function(group) {
            team[group[0]].forEach(function(player) {
                var tier = player.tier || group[1];
                if (!(tier in rules.tiers)) {
                    throw new Error("teams.js: rol de energía desconocido \"" + tier + "\" en " + team.id + "/" + player.key);
                }
                player.tier = tier;
                player.energy = Math.max(rules.min, Math.min(rules.max, rules.tiers[tier] + offset));
            });
        });
    });
})(window.energyRules);
