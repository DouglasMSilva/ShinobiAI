export interface IShinobi {
    id?: number;
    name: string;
    email: string;
    password: string;
    birth_date: string;
    village: string;
    main_element: string;


    // Atributos da IA (Notas de Quizes escalonadas)
    ninjutsu?: number; // Usamos number aqui, que aceite decimais (FLOAT)
    taijutsu?: number;
    genjutsu?: number;

    reality?: number; // O gabarito binário (0 ou 1)

    level?: string;
    created_at?: Date;
    updated_at?: Date;
}