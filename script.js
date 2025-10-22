// Dados das 15 Questões sobre Devil May Cry
const questions = [
    { question: "Qual foi o ano de lançamento do primeiro jogo da série, 'Devil May Cry' (PS2)?", options: ["2000", "2002", "2001", "1999"], answer: "2001" },
    { question: "Qual é o nome do irmão gêmeo de Dante e seu principal rival na série?", options: ["Nero", "Sparda", "Vergil", "Urizen"], answer: "Vergil" },
    { question: "Qual é o nome da espada que Dante usa como sua arma primária, e que o atravessa no início de 'Devil May Cry 3'?", options: ["Force Edge", "Yamato", "Rebellion", "Alastor"], answer: "Rebellion" },
    { question: "Além de Dante, qual personagem é jogável e atua como uma das protagonistas em 'Devil May Cry 2'?", options: ["Trish", "Lady", "Lucia", "Matier"], answer: "Lucia" },
    { question: "Qual é o nome da Ordem Religiosa que Nero e Credo servem no jogo 'Devil May Cry 4'?", options: ["A Ordem do Santuário", "A Ordem da Espada", "Os Filhos de Sparda", "A Ordem Negra"], answer: "A Ordem da Espada" },
    { question: "Em que data foi lançado o último título da saga principal, 'Devil May Cry 5'?", options: ["8 de Setembro de 2018", "15 de Janeiro de 2019", "8 de Março de 2019", "12 de Novembro de 2020"], answer: "8 de Março de 2019" },
    { question: "Qual demônio é o principal antagonista de 'Devil May Cry 1' e o grande rival do pai de Dante, Sparda?", options: ["Mundus", "Arkham", "Arius", "Saviour"], answer: "Mundus" },
    { question: "Qual é o nome das duas pistolas gêmeas e inseparáveis de Dante?", options: ["Pain e Pleasure", "Needle e Thread", "Ebony e Ivory", "Salt e Pepper"], answer: "Ebony e Ivory" },
    { question: "Qual arma de DMC 3 é, na verdade, uma guitarra elétrica demoníaca que dispara raios?", options: ["Agni & Rudra", "Beowulf", "Cerberus", "Nevan"], answer: "Nevan" },
    { question: "Qual arma primária de Nero em DMC 4 era uma katana herdada, capaz de abrir portais?", options: ["Red Queen", "Yamato", "Blue Rose", "Zangetsu"], answer: "Yamato" },
    { question: "Qual é o nome do lendário Demônio Cavaleiro que se rebelou contra os demônios para salvar a humanidade?", options: ["Argosax", "Urizen", "Mundus", "Sparda"], answer: "Sparda" },
    { question: "No reboot de 2013 ('DmC: Devil May Cry'), qual o nome da parceira médium que auxilia Dante e Vergil?", options: ["Nico", "Patty", "Kat", "Gloria"], answer: "Kat" },
    { question: "No 'Devil May Cry 5', qual o nome do misterioso personagem com o poder de invocar três demônios para lutar por ele?", options: ["Nero", "Griffon", "Urizen", "V"], answer: "V" },
    { question: "Qual Estilo de Luta (Style) de Dante em 'Devil May Cry 3' foca puramente em habilidades defensivas e aparar ataques?", options: ["Swordmaster", "Gunslinger", "Trickster", "Royal Guard"], answer: "Royal Guard" },
    { question: "No primeiro jogo, Trish se revela como um demônio que é uma duplicata de qual personagem?", options: ["Eva (Mãe de Dante)", "Lucia", "Lady", "Sparda"], answer: "Eva (Mãe de Dante)" }
];

// Variáveis de Estado
let currentQuestionIndex = 0;
let score = 0;
let userName = "";
let selectedAnswer = null;
let performanceChart = null; 

// Referências aos elementos do DOM
const startScreen = document.getElementById('start-screen');
const quizArea = document.getElementById('quiz-area');
const resultsScreen = document.getElementById('results-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextButton = document.getElementById('next-button');
const usernameInput = document.getElementById('username');
const questionCounter = document.getElementById('question-counter');

// 1. Inicia o Quiz
function startGame() {
    userName = usernameInput.value.trim();
    if (userName === "") {
        alert("Por favor, digite seu nome para começar.");
        return;
    }

    startScreen.classList.remove('active');
    quizArea.classList.add('active');
    loadQuestion();
}

// 2. Carrega a Questão Atual
function loadQuestion() {
    selectedAnswer = null;
    nextButton.disabled = true;
    optionsContainer.innerHTML = ''; 

    if (currentQuestionIndex < questions.length) {
        const currentQuestion = questions[currentQuestionIndex];
        questionCounter.textContent = `Questão ${currentQuestionIndex + 1} / ${questions.length}`;
        questionText.textContent = currentQuestion.question;

        currentQuestion.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.onclick = () => selectAnswer(button, option, currentQuestion.answer);
            optionsContainer.appendChild(button);
        });

    } else {
        showResults();
    }
}

// 3. Lógica ao Selecionar uma Resposta
function selectAnswer(button, selectedOption, correctAnswer) {
    if (selectedAnswer !== null) return;

    selectedAnswer = selectedOption; 

    Array.from(optionsContainer.children).forEach(btn => {
        btn.disabled = true;
        btn.classList.remove('selected'); 
    });

    button.classList.add('selected');

    if (selectedOption === correctAnswer) {
        score++;
        button.classList.add('correct');
    } else {
        button.classList.add('incorrect');
        Array.from(optionsContainer.children).forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    nextButton.disabled = false;
}

// 4. Avança para a Próxima Questão
nextButton.onclick = () => {
    currentQuestionIndex++;
    loadQuestion();
};

// 5. Exibe os Resultados Finais
function showResults() {
    quizArea.classList.remove('active');
    resultsScreen.classList.add('active');

    const totalQuestions = questions.length;
    const correctAnswers = score;
    const incorrectAnswers = totalQuestions - score;
    const percentage = ((correctAnswers / totalQuestions) * 100).toFixed(2); 

    document.getElementById('result-user-name').textContent = `Usuário: ${userName}`;
    document.getElementById('correct-count').textContent = correctAnswers;
    document.getElementById('incorrect-count').textContent = incorrectAnswers;
    document.getElementById('percentage').textContent = `${percentage}%`;

    const performanceMessageElement = document.getElementById('performance-message');
    let message = "";
    let className = "";

    if (percentage >= 80) {
        message = "Excelente! Você é um Caçador de Demônios S-Rank!";
        className = "excellent";
    } else if (percentage >= 50 && percentage < 80) {
        message = "Bom desempenho! Estilo B-Rank.";
        className = "good";
    } else {
        message = "Precisa melhorar. Treine mais no Palácio Sangrento!";
        className = "poor";
    }

    performanceMessageElement.textContent = message;
    performanceMessageElement.className = ''; 
    performanceMessageElement.classList.add(className); 

    generateChart(correctAnswers, incorrectAnswers);
}

// 6. Geração do Gráfico de Desempenho (Chart.js)
function generateChart(correct, incorrect) {
    const ctx = document.getElementById('performanceChart').getContext('2d');

    if (performanceChart) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(ctx, {
        type: 'pie', 
        data: {
            labels: ['Acertos', 'Erros'],
            datasets: [{
                data: [correct, incorrect],
                backgroundColor: [
                    'rgba(40, 167, 69, 0.8)', 
                    'rgba(220, 53, 69, 0.8)' 
                ],
                borderColor: [
                    'rgba(40, 167, 69, 1)',
                    'rgba(220, 53, 69, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top', labels: { color: '#eee' } },
                title: { display: true, text: 'Proporção de Acertos e Erros', color: '#eee' }
            }
        }
    });
}