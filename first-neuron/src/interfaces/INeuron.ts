export interface INeuron {
    id?: number;
    bias: number;
    learning_rate: number;
}

export interface ISinapticWeight {
    id?: number;
    neuron_id: number;
    name: 'ninjutsu' | 'taijutsu' | 'genjutsu'; // Strict typing para os atributos
    weight: number;
}

export interface IShinobiTrainData {
    ninjutsu: number;
    taijutsu: number;
    genjutsu: number;
    reality: number; // 1 para Aprovado, 0 para Reprovado
}