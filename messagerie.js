let verb = ['Tu achèteras', 'Tu verras', 'Tu voleras', 'Tu porteras', 'Tu admireras', 'Tu trouveras', 'Tu prendras', 'Tu vendras', 'Tu cacheras'];
let nom = ['un chien', 'une maison', 'une voiture', 'un arbre', 'un livre', 'une fleur', 'un ordinateur', 'un stylo', 'une montagne', 'un téléphone'];
let place = ['sur la Tour Eiffel', 'au Grand Canyon', 'au Machu Picchu', 'sur la Grande Muraille', 'aux Pyramides de Gizeh', 'au Taj Mahal', 'au Mont Fuji', ' sur la Statue de la Liberté', 'au Colisée', 'l’Opéra de Sydney'];

function randomReply() {
    let i = Math.floor(Math.random() * 9);
    let j = Math.floor(Math.random() * 9);
    let k = Math.floor(Math.random() * 9);
    console.log(verb[i] + ' ' + nom[j] + ' ' + place[k]);
};
console.log('this is your secret message');
randomReply();