import * as mysql from 'mysql2/promise';
import { Pool } from 'mysql2/promise';

const pool: Pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'ai_test',
    port: 3306,
    waitForConnections: true,
    connectionLimit: 5
});

const a: [number, number] = [] as any;
const b: [number, number] = [] as any;

for (let i = 0; i < 2; i++) {
    const aNum: number = Number(prompt("Digite os valores do ponto a:"));
    a.push(aNum);

    const bNum: number = Number(prompt("Digite os valores do ponto b:"));
    b.push(bNum);

    console.log(`Valor de a na posição X${i}: ${a[i]}`);
    console.log(`Valor de b na posição X${i}: ${b[i]}`);
    

}

const k: number = (a[0]! * b[0]!) + (a[1]! * b[1]!);

let info: string = "";

const u: number[] = [];
const v: number[] = [];
const result: number[] = [];

const sub: number[] = [];

let uSum: number = 0;
let vSum: number = 0;
let resultSum: number = 0;
let resultDif: number = 0;

let vectorInfo: string = "";

let isSimetric: boolean = true;
let simInfo: string = "";

if (k > 1) {
    info = "Esticou";
} else if (k < 1 && k > 0) {
    info = "Encolheu";
} else if (k === 0) {
    info = "Vetor nulo";
} else if (k < 0) {
    if (k === -1) {
        info = "Mudou de direção e mesmo tamanho";
    } else if (k < -1) {
        info = "Mudou de direção e esticou";
    } else if (k > -1) {
        info = "Mudou de direção e encolheu";
    }
}

let uMode: string = "";
let vMode: string = "";

let equals: boolean = true;

async function vectors(): Promise<void> {
    try {
        // Envia o escalar para a tabela pai 'scalar'
        const [scalarResult] = await (pool as any).execute(
            'INSERT INTO scalar (value, info) VALUES (?, ?)', [k, info]
        );

        const scalarId = (scalarResult as any).insertId;
        console.log(`Escalar salvo com sucesso. ID no banco ${scalarId}`);

        // O laço 'for' focado apenas em coletar e calcular
        for (let i = 0; i < 3; i++) {
            const n1: number = Number(prompt("Digite os números para o primeiro vetor:"));
            const e1: number = n1 * k;

            u.push(e1);
            uSum += e1;

            console.log(`Número do primeiro vetor na posição X${i}: ${u[i]}, ${info}`);

            const n2: number = Number(prompt("Digite os números para o segundo vetor:"));
            const e2: number = n2 * k;

            v.push(e2);
            vSum += e2;

            console.log(`Número do segundo vetor na posição X${i}: ${v[i]}, ${info}`);

            const sum = e1 + e2;
            result.push(sum);
            resultSum += sum;

            const dif = e2 - e1;
            sub.push(dif);
            resultDif += dif;
            

            console.log(`Valor da soma dos vetores na posição X${i}: ${u[i]} + ${v[i]} = ${result[i]}`);
            console.log(`Valor da diferença dos vetores na posição X${i}: ${v[i]} - ${u[i]} = ${sub[i]}`)

            if (u[i] !== v[i]) {
                equals = false;
            }


            if (u[i]! !== -v[i]!) {
                isSimetric = false;
            }




        } // <--- CHAVE DO FOR INSERIDA AQUI COM SUCESSO!

        // Agora a verificação roda de forma limpa, após o loop terminar
        if (equals === true) {
            vectorInfo = "Vetores iguais.";
        } else {
            vectorInfo = "Vetores não são iguais.";
        }

        if (isSimetric === true) {
            simInfo = "Vetores simétricos.";
        } else if (isSimetric === false) {
            simInfo = "Vetores não são simétricos.";
        }
        console.log(vectorInfo);
        console.log(simInfo);


        if (u[0] === u[1] ) {
            uMode = `A moda de u é ${u[0]}`;
        } else if (u[1] === u[2]) {
            uMode = `A moda de u é ${u[1]}`;
        } else if (u[2] === u[0]) {
            uMode = `A moda de u é ${u[2]}`;
        } else {
            uMode = "O vetor u é amodal";
        }

        console.log(uMode);
        
        if (v[0] === v[1]) {
            vMode = `A moda de v é ${v[0]}`;
        } else if (v[1] === v[2]) {
            vMode = `A moda de v é ${v[1]}`;
        } else if (v[2] === v[0]) {
            vMode = `A moda de v é ${v[2]}`;
        } else {
            vMode = "O vetor v é amodal";
        }

        console.log(vMode);

        // Salvamentos sequenciais no banco usando o scalarId correto
        const [uVector] = await (pool as any).execute(
            'INSERT INTO vector (x0, x1, x2, scalar_id) VALUES (?, ?, ?, ?)', [u[0], u[1], u[2], scalarId]
        );
        console.log(`Primeiro vetor salvo com sucesso: ${uVector}`);

        const [vVector] = await (pool as any).execute(
            'INSERT INTO vector (x0, x1, x2, scalar_id) VALUES (?, ?, ?, ?)', [v[0], v[1], v[2], scalarId]
        );
        console.log(`Segundo vetor salvo com sucesso: ${vVector}`);

        const [resultVector] = await (pool as any).execute(
            'INSERT INTO vector (x0, x1, x2, scalar_id) VALUES (?, ?, ?, ?)', [result[0], result[1], result[2], scalarId] 
        );
        console.log(`Resultado: ${resultVector}`);

        const [difVector] = await (pool as any).execute(
            'INSERT INTO vector (x0, x1, x2, scalar_id) VALUES (?, ?, ?, ?)', [sub[0], sub[1], sub[2], scalarId]
        );

        console.log(`Resultado: ${difVector}`);

        // Cálculos de Média
        const uMean: number = uSum / u.length;
        const vMean: number = vSum / v.length;
        const resultMean: number = resultSum / result.length;

        console.log(`Média do primeiro vetor(u): ${uMean}`);
        console.log(`Média do segundo vetor(v): ${vMean}`);
        console.log(`Média do resultado da soma dos vetores (u + v): ${resultMean}`);

        // --- CÁLCULO DA MEDIANA DOS VETORES (Dentro do Try) ---
        // Mediana do vetor u
        const uSorted: number[] = [...u].sort((a, b) => a - b);
        const uMid: number = Math.floor(uSorted.length / 2);

        const uMedian: number = uSorted.length % 2 === 0
            ? (uSorted[uMid - 1]! + uSorted[uMid]!) / 2
            : uSorted[uMid]!;
        console.log(`Mediana do primeiro vetor: ${uMedian}`);

        // Mediana do vetor v
        const vSorted: number[] = [...v].sort((a, b) => a - b);
        const vMid: number = Math.floor(vSorted.length / 2);

        const vMedian: number = vSorted.length % 2 === 0
            ? (vSorted[vMid - 1]! + vSorted[vMid]!) / 2 
            : vSorted[vMid]! 
        console.log(`Mediana do segundo vetor: ${vMedian}`);

        // Mediana do vetor result
        const resultSorted: number[] = [...result].sort((a, b) => a - b);
        const resultMid: number = Math.floor(resultSorted.length / 2);

        const resultMedian: number = resultSorted.length % 2 === 0
            ? (resultSorted[resultMid - 1]! + resultSorted[resultMid]!) / 2
            : resultSorted[resultMid]!;
        console.log(`Mediana do vetor resultante da soma dos vetores: ${resultMedian}`);



        const [meanVector] = await (pool as any).execute(
            'INSERT INTO mean (u_mean, v_mean, result_mean, scalar_id) VALUES (?, ?, ?, ?)', [uMean, vMean, resultMean, scalarId]
        );

        console.log(meanVector);


        const [medianVector] = await (pool as any).execute(
            'INSERT INTO median (u_median, v_median, result_median, scalar_id) VALUES (?, ?, ?, ?)', [uMedian, vMedian, resultMedian, scalarId]
        );

        console.log(medianVector);

    } catch (error) {
        console.error("Erro ao salvar no banco:", error);
    }
} // <--- FECHAMENTO CORRETO DA FUNÇÃO VECTORSUM


vectors(); // <--- CHAMADA GLOBAL LIMPA