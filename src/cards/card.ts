// Interface que define o formato de uma carta, toda carta do jogo deve ter essas propriedades
export interface Card {
    id: string;
    description: string;
    img: string;
}

// Lista de cartas únicas (sem repetição) 
const uniqueCards: Card[] = [
    { img: "01.png", description: "Card 1", id: "card1" },
    { img: "02.png", description: "Card 2", id: "card2" },
    { img: "03.png", description: "Card 3", id: "card3" },
    { img: "04.png", description: "Card 4", id: "card4" },
    { img: "05.png", description: "Card 5", id: "card5" },
    { img: "06.png", description: "Card 6", id: "card6" },
    { img: "07.png", description: "Card 7", id: "card7" },
    { img: "08.png", description: "Card 8", id: "card8" },
]

// Função que gera um número aleatório.
function shuffleNumber(min: number, max: number): number {
    const random = Math.random() * (max - min + 1) + min;
    return parseInt(random.toString());
}

// Criar pares duplicados
const cardsOriginals: Card[] = [];

// Aqui duplicamos as cartas
uniqueCards.forEach((card) => {
    // {...card} cria uma CÓPIA do objeto, sendo um novo objeto
    cardsOriginals.push({... card});
    // adiciona o par da mesma carta
    cardsOriginals.push({... card});
});

// Embaralhar cartas que será exportado
const cards: Card[] = [];

// Tamanho total das cartas (já com pares)
const len = cardsOriginals.length;

// Enquanto o array final não estiver completo...
while (cards.length < len) {
    let shuffled = shuffleNumber(0, cardsOriginals.length - 1)
    const item = cardsOriginals.splice(shuffled, 1)
    cards.push(item[0]);
}

export { cardsOriginals, cards };