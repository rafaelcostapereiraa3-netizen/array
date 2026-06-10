let frutas =[
    "Maçã",
    "Leite",
    "Pão",
    "Ovos",
    "Café",
    ];
/*
console.log(frutas[3]);
console.log(frutas[2]);

let total = frutas.length;
console.log(total);
console.log(frutas[frutas.length - 1]);

frutas.push("banana");
console.log(frutas)
console.log (total = frutas.length);
console.log(frutas[frutas.length - 1]);

let ultima = frutas.pop();
console.log(frutas)
console.log(total);
console.log(frutas[frutas.length - 1]);
*/

for (let i = 0; i < frutas.length; i++) {
    console.log(frutas[i]);
}

console.log("-------")
let produtos =[
    ["pão", 5.00],
    ["Leite", 4.50],
    ["Café", 15.00]
];
let nome = produtos[0][0];
let preco = produtos [0][1];
console.log(produtos);
console.log(produtos[1][0]);