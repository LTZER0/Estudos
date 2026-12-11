import PromptSync  from "prompt-sync";
const prompt = PromptSync();

// SUPER FUTEBAL

// Decidir a forca dos times
function decidirforca() {
    const ForcaAleatoria = Math.floor(Math.random() * 3)
    return ForcaAleatoria
}

// Objetos dos Times

function decidirtimes() {
    const Barcelona = {
        Nome: "Barcelona",
        Pais: "Espanha",
        Forca: 0,
        Jogadores: ["Lamine Yamal", "Rafinha", "Pedri"],
        Patrocinadores: ["Midea", "Nike", "Spotify"],
        Estadio: "Camp Nou",
        Pontos: 0
    }

    const RealMadrid = {
        Nome: "Real Madrid",
        Pais: "Espanha",
        Forca: 0,
        Jogadores: ["Vinicius Junior", "Mbappe", "Bellingham"],
        Patrocinadores: ["Emirates", "Adidas", "HP"],
        Estadio: "Santiago Bernabeu",
        Pontos: 0
    }

    const Arsenal = {
        Nome: "Arsenal",
        Pais: "Inglaterra",
        Forca: 0,
        Jogadores: ["Rice", "Kai Havertz", "Bruno Guimaraes"],
        Patrocinadores: ["Adidas", "Emirates", "Deel"],
        Estadio: "Emirates Stadium",
        Pontos: 0
    }

    const Psg = {
        Nome: "PSG",
        Pais: "Franca",
        Forca: 0,
        Jogadores: ["Ousmane Dembélé", "Khvicha Kvaratskhelia", "Vitinha"],
        Patrocinadores: ["Qatar Airways", "Nike ", "BEYOND"],
        Estadio: "Parc des Princes",
        Pontos: 0
    }

    const ManchesterCity = {
        Nome: "Manchester City",
        Pais: "Inglaterra",
        Forca: 0,
        Jogadores: ["Halaand", "Foden", "Enzo Fernandez"],
        Patrocinadores: ["Etihad Airways", "Puma", "OKX"],
        Estadio: "Etihad Stadium",
        Pontos: 0
    }

    const Bayern = {
        Nome: "Bayern",
        Pais: "Alemanha",
        Forca: 0,
        Jogadores: ["Harry Kane", "Musiala", "Olise"],
        Patrocinadores: ["Adidas", "Deutsche Telekom", "Allianz"],
        Estadio: "Allianz Arena",
        Pontos: 0
    }

    const RealBetis = {
        Nome: "Real Betis",
        Pais: "Espanha",
        Forca: 0,
        Jogadores: ["Isco", "Antony", "Giovani"],
        Patrocinadores: ["Gree Electric", "Hummel ", "Maurice Lacroix"],
        Estadio: "Benito Villamarín",
        Pontos: 0
    }

    const Flamengo = {
        Nome: "Flamengo",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Lucas Paquetá", "Pedro", "Arrascaeta"],
        Patrocinadores: ["Betano", "Adidas", "Shopee"],
        Estadio: "Maracanã",
        Pontos: 0
    }

    const Corinthians = {
        Nome: "Corinthians",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Memphis Depay", "Yuri Alberto", "Rodrigo Garro"],
        Patrocinadores: ["Shopee", "Nike", "Banco BMG"],
        Estadio: "Neo Química Arena",
        Pontos: 0
    }

    const Palmeiras = {
        Nome: "Palmeiras",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Vitor Roque", "Jhon Arias", "Andreas Pereira"],
        Patrocinadores: ["CloudWalk ", "Puma", "Cimed"],
        Estadio: "Nubank Parque",
        Pontos: 0
    }

    const SaoPaulo = {
        Nome: "Sao Paulo",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Lucas Moura", "Calleri ", "Luciano"],
        Patrocinadores: ["Superbet", "Elgin", "Ademicon"],
        Estadio: "MorumBIS",
        Pontos: 0
    }

    const Cruzeiro = {
        Nome: "Cruzeiro",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Matheus Pereira", "Gerson ", "• Kaio Jorge"],
        Patrocinadores: ["Betnacional", "Adidas ", "OMO"],
        Estadio: "Mineirão",
        Pontos: 0
    }

    const Lyon = {
        Nome: "Lyon",
        Pais: "Franca",
        Forca: 0,
        Jogadores: ["Corentin Tolisso", "Loïs Openda", "• Nicolás Tagliafico"],
        Patrocinadores: ["Emirates", "Adidas", "Groupama"],
        Estadio: "Groupama Stadium",
        Pontos: 0
    }

    const Botafogo = {
        Nome: "Botafogo",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Hakim Ziyech", "Danilo", "Alex Telles"],
        Patrocinadores: ["Vbet", "Mizuno", "Solutions Benefícios"],
        Estadio: "Engenhão",
        Pontos: 0
    }

    const Vasco = {
        Nome: "Vasco",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Léo Jardim", "Facundo Colidio", "Alan Lescano"],
        Patrocinadores: ["Sportingbet", "Nike", "Banco BMG"],
        Estadio: "São Januário",
        Pontos: 0
    }

    const VilaNova = {
        Nome: "Vila Nova",
        Pais: "Brasil",
        Forca: 0,
        Jogadores: ["Helton Leite", "Janderson", "Everton Galdino"],
        Patrocinadores: ["BYD", "Volt Sport", "Unimed"],
        Estadio: "OBA",
        Pontos: 0
    }

    const times = [
        Barcelona, 
        RealMadrid, 
        Arsenal, 
        Psg, 
        ManchesterCity, 
        Bayern, 
        RealBetis, 
        Flamengo, 
        Corinthians, 
        Palmeiras,
        SaoPaulo,
        Cruzeiro,
        Lyon,
        Botafogo,
        Vasco,
        VilaNova
    ]

    return times
}

const times = decidirtimes()

// Criar Placar

function mostrarplacar() {
    times.sort((a, b) => b.Pontos - a.Pontos)

    console.log("\n--- CLASSIFICACAO ---");
    
    for (let i = 0; i < times.length; i++) {
        const pos = String(i + 1).padStart(2, "0")
        console.log(`${pos}º | ${times[i].Nome.padEnd(16)} - ${times[i].Pontos} pts`)
    }
}

// CAMPEAO

function campeao() {
    console.log(`${times[0].Nome} CAMPEAO com ${times[0].Pontos} Pontos`)
}

// Partidas

function jogarpartida() {

    let numerojogo = 1;
    
    for (let i = 0; i < times.length; i++) {
        for (let j = i + 1; j < times.length; j++) {
            let casa;
            let fora;

            if ((i + j) % 2 === 0) {
                casa = times[i];
                fora = times[j]
            } 
            else {
                casa = times[j];
                fora = times[i];
            }

            casa.Forca = decidirforca()
            fora.Forca = decidirforca()

            if (casa.Forca > fora.Forca) {
                casa.Pontos += 3
            } else if (casa.Forca === fora.Forca){
                casa.Pontos++
                fora.Pontos++
            } else {
                fora.Pontos += 3
            }

            const num = String(numerojogo).padStart(3, "0")
            console.log(`${num} | ${casa.Nome.padStart(16)} ${casa.Forca} x ${fora.Forca} ${fora.Nome.padEnd(16)} | ${casa.Estadio}`)

            if (numerojogo % 8 === 0) {
                prompt("\n APRETE [ENTER] PARA CONTINUAR")
            }

            numerojogo++
        }
    }
}

// Partida
jogarpartida()

// Placar
mostrarplacar()

// Campeao
campeao()