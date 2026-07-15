const obstacle: number = 9;
const speed: number = 8;

let w: [number, number] = [2, 1];

const learningRate: number = 0.1;

let b: number = -30;

const x: [number, number] = [obstacle, speed];

const z: number = (x[0] * w[0]) + (x[1] * w[1]) + b;

const reality: number = Number(prompt("Os freios foram ativados? (1-Sim, 0-Não"));

const expectation: number = z >= 0 ? 1: 0;

if (expectation === 1) {
    console.log("Os freios foram ativados.");
} else if (expectation === 0) {
    console.log("O carro ia bater, tinha que frear.");
}

const error: number = reality - expectation;


if (error !== 0) {
    console.log("O neurònio errou. Aplicando correção...");

    w[0] = w[0] + (learningRate * error * x[0]);
    w[1] = w[1] + (learningRate * error * x[1]);
    b = b + (learningRate * error);

    console.log(`Correção Aplicada. Pesos=[${w[0].toFixed(4)}, ${w[1].toFixed(4)}], Bias=${b.toFixed(4)}.}`)

} else {
    console.log("O neurônio acertou. Não é necessário corrigir.");
}
