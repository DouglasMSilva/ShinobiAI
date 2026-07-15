import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Importação do CSS Module (Os estilos viram propriedades do objeto 'styles')
import styles from './Home.module.css';

interface IUser {
    name: string;
    email: string;
}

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

export default function Home() {
    const navigation = useNavigate(); 
    
    // ESTADOS GLOBAIS DO COMPONENTE
    const [user, setUser] = useState<IUser | null>(null);
    const [currentType, setCurrentType] = useState<"ninjutsu" | "taijutsu" | "genjutsu">("ninjutsu");
    const [questions, setQuestions] = useState<IQuestion[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
    const [score, setScore] = useState<number>(0);
    const [loading, setLoading] = useState<boolean>(true);

    /**
     * PIPELINE 1: Porteiro de Autenticação
     * Roda uma única vez quando a tela monta. Se não achar o token de usuário,
     * barra o acesso e expulsa o usuário para a página de Login.
     */
    useEffect(() => {
        async function loadUser() {
            const storaged = localStorage.getItem("@user");
            if (!storaged) {
                navigation("/login", { replace: true });
                return;
            }

            const parsed = JSON.parse(storaged);
            setUser({
                name: parsed.name,
                email: parsed.email
            });
            setLoading(false); // Libera a renderização da tela
        }
        
        loadUser();
    }, [navigation]);
/**
     * PIPELINE 2: Buscador do Quiz Dinâmico (CORRIGIDO)
     * Zera o score e o ponteiro estritamente após receber os dados com sucesso.
     */
    useEffect(() => {
        if (!user) return; 

        async function loadQuiz() {
            try {
                const response = await fetch(`http://localhost:3000/api/questions?type=${currentType}`);
                const data = await response.json();

                setQuestions(data);
                setCurrentQuestionIndex(0); // Reseta o ponteiro de forma segura aqui
                setScore(0);                // Zera os acertos após o sucesso da requisição
            } catch (error) {
                console.log("Erro ao carregar quiz:", error);
            }
        }
        loadQuiz();
    // Escuta apenas a mudança de categoria (currentType). Removemos o 'user' daqui para evitar cascata.
    }, [currentType]); 

    /**
     * PIPELINE 3: Sincronização de Dados Extras (CORRIGIDO)
     * Removemos a escuta do 'user' para aniquilar o loop infinito de re-renderizações.
     */
    useEffect(() => {
        const storaged = localStorage.getItem("@user");
        if (!storaged) return;

        async function loadShinobi() {
            try {
                const response = await fetch(`http://localhost:3000/api/shinobis/`);
                if (!response.ok) {
                    return; // Fail silent ou log para não travar o app do usuário
                }
                const data = await response.json();
                setUser({
                    name: data.name,
                    email: data.email
                });
            } catch (error) {
                console.log("Erro ao sincronizar dados do Shinobi:", error);
            }
        }

        loadShinobi();
    }, []); // Matriz de dependências vazia = Roda estritamente UMA vez ao montar o componente

    /**
     * PROCESSADOR DO TREINO DA IA
     * Pega o aproveitamento em floats e dispara um POST via JSON para 
     * calibrar os pesos da rede neural no backend.
     */
    const finishQuiz = async (finalScore: number) => {
        try {
            // Transforma o placar em taxa decimal de acerto (Ex: 8 acertos de 10 = 0.8)
            const aproveitamento = finalScore / questions.length;

            // Prepara a carga útil baseada na categoria selecionada em tela
            const inputsTreino = {
                ninjutsu: currentType === 'ninjutsu' ? aproveitamento : 0.0,
                taijutsu: currentType === 'taijutsu' ? aproveitamento : 0.0,
                genjutsu: currentType === 'genjutsu' ? aproveitamento : 0.0,
                target: aproveitamento >= 0.7 ? 1 : 0 // Critério de aprovação (70%)
            };

            await fetch(`http://localhost:3000/api/questions/train_ai`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(inputsTreino)
            });

            alert(`Treino de ${currentType.toUpperCase()} enviado com sucesso para a IA.`);
        } catch (error) {
            console.error("Erro ao enviar treino para a IA:", error);
        }
    };

    /**
     * GERENCIADOR DE CLIQUES INTERATIVOS
     * Analisa o clique atual, incrementa a pontuação via estado funcional seguro e
     * empurra o usuário para a próxima pergunta ou encerra o fluxo chamando a IA.
     */
    const handleAnswer = (selected: string) => {
        const currentQuestion = questions[currentQuestionIndex];
        const isCorrect = selected === currentQuestion?.correct_option;
        
        if (isCorrect) {
            setScore(prev => prev + 1); // Garante a atualização síncrona na memória do React
        }
        
        // Se ainda não é a última pergunta, avança o índice
        if (currentQuestionIndex + 1 < questions.length) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            // Chegamos ao fim! Calculamos o veredito exato na hora usando uma variável local estável
            const finalScore = score + (isCorrect ? 1 : 0);
            alert(`Treino de ${currentType.toUpperCase()} finalizado. Acertos: ${finalScore}/${questions.length}.`);
            
            // ATUALIZAÇÃO CRÍTICA: Invoca a integração de rede neural passando os dados finais
            finishQuiz(finalScore); 
        }
    };

    // Renderização defensiva contra telas piscando enquanto lê o Storage
    if (loading) {
        return <div className={styles.loadingContainer}>Lendo pergaminhos de acesso...</div>;
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className={styles.container}>
            
            {/* Bloco do Cabeçalho */}
            <header className={styles.header}>
                <h2>Painel do Treinamento Shinobi</h2>
                <p>Bem-vindo, <strong>{user?.name}</strong>!</p>
            </header>

            {/* Menu Superior de Categorias */}
            <nav className={styles.tabContainer}>
                {(["ninjutsu", "taijutsu", "genjutsu"] as const).map((type) => (
                    <button
                        key={type}
                        onClick={() => setCurrentType(type)}
                        // Interpolação de String para aplicar a classe 'tabActive' condicionalmente
                        className={`${styles.tabButton} ${currentType === type ? styles.tabActive : ''}`}
                    >
                        {type.toUpperCase()}
                    </button>
                ))}
            </nav>

            {/* Esteira de Exibição do Simulado */}
            <main className={styles.quizBox}>
                {questions.length > 0 && currentQuestion ? (
                    <div>
                        <div className={styles.quizProgress}>
                            <span>Questão {currentQuestionIndex + 1} de {questions.length}</span>
                            <span>Acertos atuais: {score}</span>
                        </div>

                        <p className={styles.questionText}>{currentQuestion.question}</p>

                        {/* Botões do Formulário Dinâmico totalmente limpos de CSS inline */}
                        <div className={styles.optionsContainer}>
                            <button onClick={() => handleAnswer("A")} className={styles.optionButton}>
                                <strong>A)</strong> {currentQuestion.option_a}
                            </button>
                            <button onClick={() => handleAnswer("B")} className={styles.optionButton}>
                                <strong>B)</strong> {currentQuestion.option_b}
                            </button>
                            <button onClick={() => handleAnswer("C")} className={styles.optionButton}>
                                <strong>C)</strong> {currentQuestion.option_c}
                            </button>
                            <button onClick={() => handleAnswer("D")} className={styles.optionButton}>
                                <strong>D)</strong> {currentQuestion.option_d}
                            </button>
                        </div>
                    </div>
                ) : (
                    <p style={{ textAlign: "center" }}>Nenhuma questão cadastrada para {currentType.toUpperCase()}.</p>
                )}
            </main>
        </div>
    );
}