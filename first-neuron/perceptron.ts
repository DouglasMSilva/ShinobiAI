// O Chaves disse que para ser homem, deve-se ter 3(três) características: 
// Ser Feio, Forte e Formal

// Input de Dados (Entradas/Features)

// O quanto se considera em cada característica
const feio: number = Number(prompt("Em uma escala de 1 a 10, o quanto se acha feio?"));
const forte: number = Number(prompt("Em uma escala de 1 a 10, o quanto se acha forte?"));
const formal: number = Number(prompt("Em uma escala de 1 a 10, o quanto se acha formal?"));

// Os Pesos, o que se leva em consideração para ser homem, o quanto de cada característica ele deve ter
let w: [number, number, number] = [7, 6, 6];

// O armazenamento dos features:
const input: [number, number, number] = [feio, forte, formal];

// Taxa de aprendizado: armanzenada em uma variável chamada learningRate, que geralmente
// é inicializada com 0.1 ou 0.01

const learningRate: number = 0.1;


// Bias (b) é um número de corte importante para o cálculo posterior
// É o valor de corte esperado, como por exemplo a nota de corte de um concurso
let b: number = -95;



// Agora, será feito o somatório que será armazenado em uma variável z, a combinação linear
// Que nada mais é do que o produto escalar entre os valores de entrada e os pesos esperados + o viés(b)

const z: number = (input[0] * w[0]) + (input[1] * w[1]) + (input[2] * w[2]) + b;


// Variável gabarito: nada mais é do que o resultado esperado.
// No caso em questão, o resultado/retorno para linguagem de máquina,
// assumimos que precisa ser em base binária, isto é, aceitando apenas 0 ou 1.

const gabarito: number = Number(prompt("Entre 0 e 1, qual é o gabarito esperado?"));

// Função de Ativação: Nada mais é que o teste de validação. Qual foi o palpite que ela deu
// Será armazenada em uma variável apuracao o resultado de z com apenas retornos binários: 0 e 1
// Se der um (1), a função é ativada, mas caso dê zero(0), permanece inativa

const apuracao: number = z >= 0 ? 1 : 0;


// Cálculo do erro: 
// O erro é calculado comparando o gabarito esperado com o palpite da apuração,
// a fim de identificar alguma diferença ou discrepância, para assim se retornar um erro

let erro: number = gabarito - apuracao;


// Só há três possíveis casos de retorno: -1, 0 e +1
// quando = -1: FALSO POSITIVO(ALARME FALSO), O erro foi superestimado
// Ás vezes é uma alucinação do tipo de bloquear algo que não é ameaçador

// quando = +1: FALSO NEGATIVO(ALARME MUDO), o erro foi subestimado e passou batido.
// Alucinação do tipo deixar um erro passar. Deve-se aumentar o peso das características.

// quando = 0: NÃO HOUVE ERRO!

if (erro !== 0) {
    console.log(`O neurônio errou. O erro foi de ${erro}, mas não te falta muito para ser homem. Aplicando correção...`);
    

    w[0] = w[0] + (learningRate * erro * input[0]);
    w[1] = w[1] + (learningRate * erro * input[1]);
    w[2] = w[2] + (learningRate * erro * input[2]);
    b = b + (learningRate * erro);

    console.log(`W=[${w[0].toFixed(4)}, ${w[1].toFixed(4)}, ${w[2].toFixed(4)}], Bias=${b.toFixed(4)}`);


    console.log("Agora não erra mais.");

} else {
    console.log("O neurônio acertou. Que homem!");
}


