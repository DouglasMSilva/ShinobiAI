interface ITraining {
    x: [number, number, number];
    reality: number;
}

const trainingBase: ITraining[] = [
    { x: [10, 5, 2], reality: 1 },
    { x: [9, 3, 1], reality: 0} ,
    { x: [8, 8, 8], reality: 1 },
    { x: [4, 3, 6], reality: 0 },
];

let w: [number, number, number] = [6, 4, 2];
let b: number = -80;
const learningRate: number = 0.1;

for (let e = 0; e <= 1000; e++) {
    let epochErrors: number = 0;

    for (let i = 0; i < trainingBase.length; i++) {
        const ninja: any = trainingBase[i];

        if (!ninja) {
            break;
        }

        const sumPoints: number = (ninja.x[0] * w[0]) + (ninja.x[1] * w[1]) + (ninja.x[2] * w[2]);

        const z: number = sumPoints + b;

        const expectation: number = z >= 0? 1 : 0;

        const errors: number = ninja.reality - expectation;

        if (errors !== 0) {
            epochErrors++;

            w[0] = w[0] + (learningRate * errors * ninja.x[0]);
            w[1] = w[1] + (learningRate * errors * ninja.x[1]);
            w[2] = w[2] + (learningRate * errors * ninja.x[2]);
            b = b + (learningRate * errors);

        }

    }

    // Critério de parada, quando não houver erro na época iterada
    if (epochErrors === 0) {
        console.log("O neurônio convergiu. Aprendeu tudo.");
        console.log(`Pesos=[${w.map(n => n.toFixed(4))}], Bias = ${b.toFixed(4)}.`)
        break;
    }


}