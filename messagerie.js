let verb = ['Tu mangeras', 'Tu iras', 'Tu verras', 'Tu seras', 'Tu auras', 'Tu feras', 'Tu liras', 'Tu prendras', 'Tu viendras', 'Tu écriras'];
let nom = ['avec un chien', 'dans une maison', 'une voiture', 'un arbre', 'un livre', 'une fleur', 'devant un ordinateur', 'une chaise', 'une montagne', 'une table'];
let place = ['sur la Tour Eiffel', 'au Grand Canyon', 'au Machu Picchu', 'sur la Grande Muraille', 'aux Pyramides de Gizeh', 'au Taj Mahal', 'au Mont Fuji', ' sur la Statue de la Liberté', 'au Colisée', 'l’Opéra de Sydney'];

function randomReply() {
    let i = Math.floor(Math.random() * 9);
    let j = Math.floor(Math.random() * 9);
    let k = Math.floor(Math.random() * 9);
    console.log(verb[i] + ' ' + nom[j] + ' ' + place[k]);
};
console.log('this is your secret message');
randomReply();