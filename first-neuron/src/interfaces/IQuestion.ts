export interface IQuestion {
    id: number;
    type_question: "ninjutsu" | "taijutsu" | "genjutsu";
    question: string;
    option_a: string;
    option_b: string;
    option_c: string;
    option_d: string;
    correct_option: string;
}