
interface IShinobi {
    x: [number, number, number];
    reality: number;
}


const trainingBase: IShinobi[] = [
    {x: [8, 7, 4], reality: 1},
    {x: [4, 5, 3], reality: 0},
    {x: [2, 3, 1], reality: 1},
    {x: [5, 5, 4], reality: 1}
];



let b: number = -80;
const learningRate: number = 0.1;
let w: [number, number, number] = [6, 4, 2];



for (let e = 0; e <= 1000; e++) {
    let epochErrors = 0;

    for (let i = 0; i < trainingBase.length; i++) {
        const ninja: any = trainingBase[i];

        if (!ninja) break;

        const sumPoints: number = (ninja.x[0] * w[0]) + (ninja.x[1] * w[1]) + (ninja.x[2] * w[2]);

       let msg: string =  ninja.reality === 1 ? "Aprovado" : "Reprovado";
       console.log(msg); 


        const z: number = sumPoints + b;

        const expectation: number = z >= 0 ? 1 : 0;

        
        const errors: number = ninja.reality - expectation;

        if (errors !== 0) {
            epochErrors++;

            w[0] += (learningRate * errors * ninja.x[0]);
            w[1] += (learningRate * errors * ninja.x[1]);
            w[2] += (learningRate * errors * ninja.x[2]);

            b += (learningRate * errors);


            console.log(`Pesos Finais Treinados = [${w.map(n => n.toFixed(4))}], Bias = ${b.toFixed(4)}.`);
        }

    }

    if (epochErrors === 0) {
        console.log("Não precisa de correção.");
        break;
    }
}





