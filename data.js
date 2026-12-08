// exercícios e treinos. imagens do banco aberto free-exercise-db (domínio público)
// series: máximo de séries do exercício (o app usa 2 nas 2 primeiras semanas)
const EX = {
  supino: {
    nome: "Supino (máquina ou banco)", img: "Machine_Bench_Press", musculo: "Peito", series: 3,
    reps: "10-12", descanso: 60,
    como: "Pode ser na máquina, no banco reto ou inclinado. Ajuste para as pegadas ficarem na altura do meio do peito. Empurre até quase esticar os braços e volte devagar, em 2 a 3 segundos.",
    dicas: ["Costas e ombros encostados no banco o tempo todo", "Pés firmes no chão", "Expire ao empurrar, inspire ao voltar"],
    erros: ["Travar os cotovelos lá em cima", "Tirar o bumbum do banco", "Deixar a carga cair na volta"]
  },
  desenvolvimento: {
    nome: "Desenvolvimento de ombro", img: "Dumbbell_Shoulder_Press", musculo: "Ombros", series: 3,
    reps: "10-12", descanso: 60, ref: 4,
    como: "Sentada com as costas apoiadas, halteres na altura das orelhas. Empurre para cima sem bater um no outro e desça até os cotovelos ficarem em 90 graus.",
    dicas: ["Comece leve, ombro é articulação sensível", "Abdômen firme, sem arquear a lombar", "Punhos retos, alinhados com o antebraço"],
    erros: ["Arquear muito as costas", "Descer demais e forçar o ombro", "Usar impulso das pernas"]
  },
  lateral: {
    nome: "Elevação lateral", img: "Side_Lateral_Raise", musculo: "Ombros", series: 3,
    reps: "12-15", descanso: 45,
    como: "Em pé, halteres ao lado do corpo. Suba os braços para os lados até a altura dos ombros, com os cotovelos levemente dobrados, e desça devagar.",
    dicas: ["Peso bem leve, o movimento é o que importa", "Pense em levar os cotovelos para cima, não as mãos", "Pare na altura do ombro"],
    erros: ["Balançar o tronco pra subir", "Subir acima dos ombros", "Encolher os ombros em direção às orelhas"]
  },
  trBanco: {
    nome: "Tríceps banco", img: "Bench_Dips", musculo: "Tríceps", series: 3,
    reps: "10-12", descanso: 45,
    como: "Mãos apoiadas na beirada do banco, atrás do corpo, pernas à frente. Dobre os cotovelos até uns 90 graus e empurre de volta. Quanto mais perto os pés, mais fácil.",
    dicas: ["Cotovelos apontando para trás, sem abrir", "Bumbum rente ao banco", "Se o ombro incomodar, dobre os joelhos e desça menos"],
    erros: ["Descer fundo demais e forçar o ombro", "Abrir os cotovelos pros lados", "Afastar o bumbum do banco"]
  },
  trTesta: {
    nome: "Tríceps testa", img: "Lying_Triceps_Press", musculo: "Tríceps", series: 2,
    reps: "12", descanso: 45,
    como: "Deitada no banco com a barra W ou halteres acima do peito. Dobre só os cotovelos levando o peso em direção à testa e estique de volta.",
    dicas: ["Cotovelos apontando pro teto e parados", "Carga leve, é um exercício de controle", "Desça devagar, sem bater na cabeça"],
    erros: ["Abrir os cotovelos", "Mover os ombros junto", "Carga pesada demais"]
  },
  abdSolo: {
    nome: "Abdominal no solo", img: "Crunches", musculo: "Abdômen", series: 3,
    reps: "15-20", descanso: 30,
    como: "Deitada, joelhos dobrados e pés no chão, mãos ao lado da cabeça. Suba só os ombros tirando as escápulas do chão, aperte a barriga e volte devagar.",
    dicas: ["Olhar para o teto, queixo longe do peito", "Expire ao subir", "Lombar apoiada no chão"],
    erros: ["Puxar o pescoço com as mãos", "Subir o tronco todo", "Fazer rápido, com impulso"]
  },
  puxada: {
    nome: "Puxada na frente", img: "Wide-Grip_Lat_Pulldown", musculo: "Costas", series: 3,
    reps: "10-12", descanso: 60,
    como: "Sentada, coxas presas sob o apoio. Puxe a barra até a altura do queixo/clavícula, levando os cotovelos para baixo e para trás.",
    dicas: ["Peito aberto, ombros longe das orelhas", "Pense em puxar com os cotovelos, não com as mãos", "Volte devagar até esticar os braços"],
    erros: ["Jogar o tronco muito pra trás", "Puxar a barra atrás da nuca", "Encolher os ombros"]
  },
  remada: {
    nome: "Remada baixa", img: "Seated_Cable_Rows", musculo: "Costas", series: 3,
    reps: "10-12", descanso: 60,
    como: "Sentada com joelhos levemente dobrados e coluna reta. Puxe a pegada até a barriga, juntando as escápulas, e volte devagar.",
    dicas: ["Coluna neutra do começo ao fim", "Aperte as escápulas por 1 segundo", "Ombros baixos, longe das orelhas"],
    erros: ["Balançar o tronco pra frente e pra trás", "Curvar a lombar na volta", "Puxar com o braço em vez das costas"]
  },
  crucifixoInv: {
    nome: "Crucifixo inverso", img: "Reverse_Machine_Flyes", musculo: "Ombro posterior e costas", series: 3,
    reps: "12-15", descanso: 45,
    como: "Sentada de frente para o apoio da máquina (peck deck invertido). Com os cotovelos levemente dobrados, abra os braços para trás até a linha dos ombros e volte devagar.",
    dicas: ["Carga leve", "Peito encostado no apoio", "Pense em abrir os braços, não em puxar com as mãos"],
    erros: ["Usar impulso do corpo", "Encolher os ombros", "Amplitude curta"]
  },
  rosca: {
    nome: "Rosca bíceps com halteres", img: "Dumbbell_Bicep_Curl", musculo: "Bíceps", series: 3,
    reps: "10-12", descanso: 45,
    como: "Em pé, halteres ao lado do corpo, palmas para frente. Dobre os cotovelos subindo os halteres e desça devagar até esticar.",
    dicas: ["Cotovelos colados ao corpo", "Desça em 2 a 3 segundos", "Sem balançar o corpo"],
    erros: ["Usar impulso das costas", "Soltar o peso na descida", "Mexer os cotovelos pra frente"]
  },
  martelo: {
    nome: "Rosca martelo", img: "Hammer_Curls", musculo: "Bíceps e antebraço", series: 2,
    reps: "12", descanso: 45,
    como: "Em pé, halteres com as palmas viradas uma para a outra (pegada de martelo). Suba os halteres dobrando os cotovelos e desça devagar.",
    dicas: ["Cotovelos parados ao lado do corpo", "Punhos retos", "Controle a descida"],
    erros: ["Balançar o corpo", "Girar o punho no meio do movimento", "Carga pesada demais"]
  },
  abdMaq: {
    nome: "Abdominal máquina", img: "Ab_Crunch_Machine", musculo: "Abdômen", series: 3,
    reps: "20-30 segundos", descanso: 30,
    como: "Sentada com as costas apoiadas e pegadas na altura do peito. Feche o tronco para frente contraindo a barriga e volte devagar, sem soltar o peso.",
    dicas: ["Movimento vem da barriga, não dos braços", "Expire ao fechar", "Carga leve a moderada"],
    erros: ["Puxar com os braços", "Soltar o peso na volta", "Fazer rápido demais"]
  },
  agacho: {
    nome: "Agachamento hack", img: "Hack_Squat", musculo: "Pernas e glúteos", series: 3,
    reps: "10-12", descanso: 75,
    como: "Costas e quadril apoiados na máquina, pés na largura dos ombros. Desça até as coxas ficarem perto de paralelas ao chão e suba empurrando com o calcanhar. Se for fazer o agachamento livre, comece só com o peso do corpo ou barra leve.",
    dicas: ["Joelhos acompanham a direção dos pés", "Abdômen firme", "Desça devagar, suba com força"],
    erros: ["Joelhos entrando pra dentro", "Descer só um pouquinho", "Tirar o calcanhar do apoio"]
  },
  legpress: {
    nome: "Leg press", img: "Leg_Press", musculo: "Pernas e glúteos", series: 3,
    reps: "12", descanso: 75,
    como: "Costas e quadril bem apoiados, pés na largura dos ombros. Desça até os joelhos chegarem perto de 90 graus e empurre sem travar.",
    dicas: ["Joelhos acompanham a direção dos pés", "Empurre com o calcanhar", "Pare antes de esticar totalmente o joelho"],
    erros: ["Quadril descolando do banco", "Joelhos entrando pra dentro", "Travar os joelhos lá em cima"]
  },
  stiff: {
    nome: "Stiff com halteres", img: "Stiff-Legged_Dumbbell_Deadlift", musculo: "Posterior e glúteos", series: 3,
    reps: "10-12", descanso: 60,
    como: "Em pé, halteres à frente das coxas, joelhos levemente dobrados. Leve o quadril para trás descendo os halteres rente às pernas, com a coluna reta, e volte apertando o glúteo.",
    dicas: ["Coluna reta o tempo todo, peito aberto", "O movimento é o quadril indo pra trás", "Desça até sentir alongar atrás da coxa"],
    erros: ["Curvar as costas", "Afastar o peso do corpo", "Descer além do que a coluna segura reta"]
  },
  extensora: {
    nome: "Cadeira extensora", img: "Leg_Extensions", musculo: "Quadríceps", series: 3,
    reps: "12-15", descanso: 45,
    como: "Ajuste o encosto pra o joelho ficar alinhado ao eixo da máquina. Estique as pernas, segure 1 segundo e desça devagar.",
    dicas: ["Carga moderada, joelho agradece", "Controle a descida", "Costas coladas no encosto"],
    erros: ["Chutar o peso", "Tirar o bumbum do banco", "Descer rápido"]
  },
  abducao: {
    nome: "Abdução de quadril", img: "Thigh_Abductor", musculo: "Glúteo lateral", series: 3,
    reps: "12-15", descanso: 45,
    como: "Sentada na máquina com as costas apoiadas e as pernas contra as almofadas. Abra as pernas, segure 1 segundo e feche devagar.",
    dicas: ["Costas coladas no encosto", "Controle na volta, sem deixar o peso bater", "Pode inclinar um pouco o tronco à frente para focar o glúteo"],
    erros: ["Usar impulso", "Fechar rápido", "Carga alta que tira o quadril do banco"]
  },
  panturrilha: {
    nome: "Elevação de panturrilha em pé", img: "Standing_Calf_Raises", musculo: "Panturrilha", series: 3,
    reps: "15-20", descanso: 30,
    como: "Ponta dos pés no apoio da máquina. Suba o máximo que conseguir, segure 1 segundo e desça alongando bem.",
    dicas: ["Amplitude completa vale mais que carga", "Joelhos quase esticados, sem travar", "Movimento lento"],
    erros: ["Quicar no movimento", "Amplitude curta", "Dobrar os joelhos"]
  },
  prancha: {
    nome: "Prancha", img: "Plank", musculo: "Abdômen", series: 3,
    reps: "20-30 segundos", descanso: 30,
    como: "Apoiada nos antebraços e pontas dos pés, corpo em linha reta da cabeça aos calcanhares. Aperte barriga e glúteo e respire normalmente. Se estiver difícil, apoie os joelhos.",
    dicas: ["Cotovelos embaixo dos ombros", "Olhar para o chão, pescoço relaxado", "Pare quando o quadril começar a cair"],
    erros: ["Quadril caído ou muito alto", "Prender a respiração", "Ombros encolhidos"]
  }
};

const TREINOS = {
  push: { nome: "Push", sub: "peito, ombro e tríceps", cor: "#2f5bff", ex: ["supino", "desenvolvimento", "lateral", "trBanco", "trTesta", "abdSolo"] },
  pull: { nome: "Pull", sub: "costas e bíceps", cor: "#00a37a", ex: ["puxada", "remada", "crucifixoInv", "rosca", "martelo", "abdMaq"] },
  legs: { nome: "Legs", sub: "pernas e glúteo", cor: "#ff6a3d", ex: ["agacho", "legpress", "stiff", "extensora", "abducao", "panturrilha", "prancha"] }
};

const DICAS = [
  { t: "Antes de começar", p: "5 minutos de bike leve ou caminhada na esteira, depois 1 série bem leve do primeiro exercício. Aquece e protege as articulações." },
  { t: "Como escolher a carga", p: "Termine a série sentindo que dava pra fazer mais 2 repetições com boa postura. Se a última repetição vira bagunça, está pesado. Se parece fácil, suba um pouco na próxima vez." },
  { t: "Quando subir o peso", p: "Quando completar todas as séries no topo das repetições (ex: 3x12) com boa técnica, aumente a carga na próxima semana, o menor salto que a máquina permitir." },
  { t: "Dor boa e dor ruim", p: "Queimação no músculo e cansaço são normais. Dor aguda, pontada ou dor na articulação (ombro, joelho, lombar): pare o exercício e troque por outro ou peça ajuda a um instrutor da academia." },
  { t: "Bike", p: "Prefira o ritmo em que você consegue falar frases curtas. 10 minutos no fim do treino já conta. Com o tempo, vá alternando 1 min mais forte e 2 min leve." },
  { t: "Hidratação e sono", p: "Leve uma garrafinha e beba durante o treino. Dormir bem ajuda a recuperar e a controlar a fome." },
  { t: "Constância", p: "Três treinos curtos por semana feitos com regularidade valem mais que uma semana perfeita e três sem ir. Se perder um dia, siga com o próximo da fila, sem compensar." },
  { t: "Antes de retomar", p: "Se você tem alguma condição de saúde, dor ou tomou medicação que afete o exercício, vale conversar com seu médico antes. O app não substitui acompanhamento profissional." }
];
