// Catálogo de exercícios para montar treinos: grupo, músculos (nomes que o mapa
// do corpo conhece, ver REGION_NAMES em body-map.js), dica, foto
// (free-exercise-db) e tipo de registro:
//   load  carga × repetições (padrão)
//   reps  só repetições (peso do corpo)
//   time  tempo em segundos (pranchas, alongamentos)
// ATENÇÃO: o nome é a chave do histórico (historico:<nome>). Nunca renomeie um
// exercício que já existe — crie outro.

export const MEDIA_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';

// Grupos, na ordem em que aparecem no catálogo e nos filtros.
export const CATALOG_GROUPS = ['Peito', 'Costas', 'Ombros', 'Braços', 'Pernas', 'Glúteo', 'Core', 'Peso do corpo', 'Mobilidade'];

const e = (cat, prim, sec, img, tip, type = 'load') => ({ cat, prim, sec, img, tip, type });

export const CATALOG = {
  // ---------- Peito ----------
  'Supino Máquina': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Leverage_Chest_Press', 'Mantenha o peito estufado e os ombros firmes para trás.'),
  'Crucifixo Reto Articulado': e('Peito', 'Peito', ['Ombro Anterior'], 'Butterfly', 'Sinta o peito alongar ao máximo sem dobrar muito os cotovelos.'),
  'Supino Reto com Barra': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Barbell_Bench_Press_-_Medium_Grip', 'Escápulas juntas e pés firmes; desça a barra até o meio do peito.'),
  'Supino Inclinado com Barra': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Barbell_Incline_Bench_Press_-_Medium_Grip', 'Banco a uns 30°; desça a barra na parte de cima do peito.'),
  'Supino Reto com Halteres': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Dumbbell_Bench_Press', 'Desça os halteres ao lado do peito, cotovelos a uns 45° do tronco.'),
  'Supino Inclinado com Halteres': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Incline_Dumbbell_Press', 'Banco a uns 30°; suba os halteres sem bater um no outro.'),
  'Supino Inclinado Máquina': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Leverage_Incline_Chest_Press', 'Ajuste o banco para a pegada ficar na altura do peito.'),
  'Supino Declinado': e('Peito', 'Peito', ['Tríceps', 'Ombro Anterior'], 'Decline_Barbell_Bench_Press', 'Pés presos no apoio; desça a barra na parte de baixo do peito.'),
  'Crucifixo com Halteres': e('Peito', 'Peito', ['Ombro Anterior'], 'Dumbbell_Flyes', 'Cotovelos levemente dobrados e fixos; abra até sentir o peito alongar.'),
  'Crossover na Polia': e('Peito', 'Peito', ['Ombro Anterior'], 'Cable_Crossover', 'Um pé à frente, tronco levemente inclinado; junte as mãos à frente do corpo.'),
  'Mergulho nas Paralelas': e('Peito', 'Peito', ['Tríceps', 'Ombro Anterior'], 'Dips_-_Chest_Version', 'Incline o tronco à frente e desça até os ombros ficarem na altura dos cotovelos.', 'reps'),

  // ---------- Costas ----------
  'Puxada Alta Aberta Frente': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Wide-Grip_Lat_Pulldown', 'Não mexa as escápulas durante a puxada! Puxe com os cotovelos até a frente do peito.'),
  'Remada Baixa com Triângulo': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Seated_Cable_Rows', 'Tronco levemente inclinado, puxe no umbigo.'),
  'Puxada Fechada': e('Costas', 'Costas', ['Bíceps'], 'Close-Grip_Front_Lat_Pulldown', 'Pegada fechada; puxe até a parte de cima do peito, sem jogar o tronco para trás.'),
  'Pulldown com Braço Reto': e('Costas', 'Costas', ['Tríceps'], 'Straight-Arm_Pulldown', 'Braços quase esticados; desça a barra até a coxa usando as costas.'),
  'Barra Fixa': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Pullups', 'Pegada aberta; suba até o queixo passar da barra, sem balançar.', 'reps'),
  'Barra Fixa Supinada': e('Costas', 'Costas', ['Bíceps'], 'Chin-Up', 'Palmas para você; suba até o queixo passar da barra.', 'reps'),
  'Remada Curvada com Barra': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior', 'Lombar'], 'Bent_Over_Barbell_Row', 'Tronco inclinado e coluna reta; puxe a barra até a barriga.'),
  'Remada Unilateral com Halter': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'One-Arm_Dumbbell_Row', 'Mão e joelho no banco; puxe o halter em direção ao quadril.'),
  'Remada Cavalinho': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'T-Bar_Row_with_Handle', 'Peito para fora, coluna reta; puxe até a barra encostar no peito.'),
  'Remada Máquina': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Leverage_Iso_Row', 'Peito colado no apoio; puxe com os cotovelos, juntando as escápulas.'),
  'Levantamento Terra': e('Costas', 'Lombar', ['Glúteo', 'Posterior de Coxa', 'Costas', 'Trapézio'], 'Barbell_Deadlift', 'Barra rente às pernas e coluna reta; empurre o chão com os pés.'),
  'Hiperextensão Lombar': e('Costas', 'Lombar', ['Glúteo', 'Posterior de Coxa'], 'Hyperextensions_Back_Extensions', 'Suba até o corpo ficar reto, sem arquear demais.', 'reps'),
  'Encolhimento com Halteres': e('Costas', 'Trapézio', [], 'Dumbbell_Shrug', 'Suba os ombros em direção às orelhas e segure 1s, sem girar.'),

  // ---------- Ombros ----------
  'Elevação Lateral (Máquina/Polia)': e('Ombros', 'Ombro Lateral', ['Trapézio'], 'Side_Lateral_Raise', 'Empurre o peso para os lados, não para cima.'),
  'Desenvolvimento Articulado Aberto': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Standing_Military_Press', 'Não estique totalmente os cotovelos no topo para manter a tensão.'),
  'Desenvolvimento com Halteres': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Dumbbell_Shoulder_Press', 'Sentado com apoio nas costas; suba os halteres sem bater um no outro.'),
  'Desenvolvimento com Barra': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Barbell_Shoulder_Press', 'Desça a barra até a altura do queixo, abdômen firme.'),
  'Desenvolvimento Arnold': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Arnold_Dumbbell_Press', 'Comece com as palmas para você e gire enquanto sobe.'),
  'Elevação Lateral com Halteres': e('Ombros', 'Ombro Lateral', ['Trapézio'], 'Side_Lateral_Raise', 'Suba até a altura dos ombros, cotovelos levemente dobrados.'),
  'Elevação Frontal': e('Ombros', 'Ombro Anterior', ['Ombro Lateral'], 'Front_Dumbbell_Raise', 'Suba o halter à frente até a altura dos olhos, sem balançar.'),
  'Crucifixo Inverso (Máquina)': e('Ombros', 'Ombro Posterior', ['Trapézio', 'Costas'], 'Reverse_Machine_Flyes', 'Peito no apoio; abra os braços para trás juntando as escápulas.'),
  'Face Pull': e('Ombros', 'Ombro Posterior', ['Trapézio'], 'Face_Pull', 'Corda na altura do rosto; puxe abrindo as mãos para os lados das orelhas.'),
  'Remada Alta': e('Ombros', 'Ombro Lateral', ['Trapézio'], 'Upright_Barbell_Row', 'Pegada na largura dos ombros; suba a barra até o peito com os cotovelos à frente.'),

  // ---------- Braços ----------
  'Rosca Bíceps (Máquina/Polia Baixa)': e('Braços', 'Bíceps', ['Antebraço'], 'Standing_Biceps_Cable_Curl', 'Cotovelos fixos, evite balançar o tronco para ajudar o movimento.'),
  'Tríceps Pulley Barra Reta': e('Braços', 'Tríceps', [], 'Triceps_Pushdown', 'Mantenha os cotovelos colados ao tronco.'),
  'Rosca Direta com Barra': e('Braços', 'Bíceps', ['Antebraço'], 'Barbell_Curl', 'Cotovelos colados no corpo; suba sem jogar o tronco para trás.'),
  'Rosca Alternada com Halteres': e('Braços', 'Bíceps', ['Antebraço'], 'Dumbbell_Alternate_Bicep_Curl', 'Um braço de cada vez, girando a palma para cima enquanto sobe.'),
  'Rosca Martelo': e('Braços', 'Bíceps', ['Antebraço'], 'Hammer_Curls', 'Palmas uma de frente para a outra o tempo todo.'),
  'Rosca Scott': e('Braços', 'Bíceps', ['Antebraço'], 'Preacher_Curl', 'Braço apoiado no banco; desça até quase esticar, sem soltar no fim.'),
  'Rosca Concentrada': e('Braços', 'Bíceps', [], 'Concentration_Curls', 'Cotovelo apoiado na parte de dentro da coxa; suba devagar.'),
  'Rosca na Máquina': e('Braços', 'Bíceps', ['Antebraço'], 'Machine_Bicep_Curl', 'Cotovelos alinhados com o eixo da máquina.'),
  'Tríceps Corda': e('Braços', 'Tríceps', [], 'Triceps_Pushdown_-_Rope_Attachment', 'Cotovelos fixos; abra a corda para os lados no fim do movimento.'),
  'Tríceps Testa': e('Braços', 'Tríceps', [], 'EZ-Bar_Skullcrusher', 'Deitado, desça a barra em direção à testa mexendo só os cotovelos.'),
  'Tríceps Francês': e('Braços', 'Tríceps', [], 'Standing_Dumbbell_Triceps_Extension', 'Halter atrás da cabeça; estique os braços sem abrir os cotovelos.'),
  'Tríceps no Banco': e('Braços', 'Tríceps', ['Peito', 'Ombro Anterior'], 'Bench_Dips', 'Mãos no banco atrás de você; desça dobrando os cotovelos para trás.', 'reps'),
  'Rosca de Punho': e('Braços', 'Antebraço', [], 'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench', 'Antebraço apoiado no banco; suba a barra só com o punho.'),

  // ---------- Pernas ----------
  'Leg Press Horizontal Articulado': e('Pernas', 'Quadríceps', ['Glúteo', 'Adutores'], 'Leg_Press', 'Máxima amplitude, não trave os joelhos no topo.'),
  'Agachamento Hack': e('Pernas', 'Quadríceps', ['Glúteo', 'Adutores'], 'Hack_Squat', 'Desça o máximo sem descolar o calcanhar da base.'),
  'Cadeira Extensora': e('Pernas', 'Quadríceps', [], 'Leg_Extensions', 'Pausa de 1s no topo com a perna esticada.'),
  'Cadeira Extensora Unilateral': e('Pernas', 'Quadríceps', [], 'Single-Leg_Leg_Extension', 'Uma perna por vez, pausa de 1s com a perna esticada. Registre as repetições de uma perna (faça as duas).'),
  'Cadeira Flexora': e('Pernas', 'Posterior de Coxa', ['Panturrilha'], 'Seated_Leg_Curl', 'Puxe apertando a perna contra o assento.'),
  'Mesa Flexora': e('Pernas', 'Posterior de Coxa', ['Panturrilha'], 'Lying_Leg_Curls', 'Quadril colado na mesa durante o movimento.'),
  'Flexora em Pé': e('Pernas', 'Posterior de Coxa', ['Panturrilha'], 'Standing_Leg_Curl', 'Uma perna por vez; quadril parado. Registre as repetições de uma perna.'),
  'Cadeira Adutora': e('Pernas', 'Adutores', [], 'Thigh_Adductor', 'Aperte bem no final do movimento.'),
  'Agachamento Livre': e('Pernas', 'Quadríceps', ['Glúteo', 'Adutores', 'Lombar'], 'Barbell_Full_Squat', 'Barra apoiada no trapézio; desça com o peito aberto até a coxa passar da paralela.'),
  'Agachamento no Smith': e('Pernas', 'Quadríceps', ['Glúteo', 'Adutores'], 'Smith_Machine_Squat', 'Pés um pouco à frente da barra; desça sem tirar o calcanhar do chão.'),
  'Agachamento Goblet': e('Pernas', 'Quadríceps', ['Glúteo'], 'Goblet_Squat', 'Halter junto ao peito, cotovelos por dentro dos joelhos; desça com o tronco em pé.'),
  'Agachamento Búlgaro': e('Pernas', 'Quadríceps', ['Glúteo', 'Adutores'], 'Split_Squat_with_Dumbbells', 'Pé de trás no banco; desça reto. Registre as repetições de uma perna (faça as duas).'),
  'Afundo com Halteres': e('Pernas', 'Quadríceps', ['Glúteo'], 'Dumbbell_Lunges', 'Passo largo, tronco em pé; o joelho de trás quase encosta no chão.'),
  'Subida no Banco': e('Pernas', 'Quadríceps', ['Glúteo'], 'Dumbbell_Step_Ups', 'Halteres nas mãos, pé inteiro no banco; suba empurrando pelo calcanhar da perna de cima, sem impulso da de baixo. Registre as repetições de uma perna (faça as duas).'),
  'Stiff com Halteres': e('Pernas', 'Posterior de Coxa', ['Glúteo', 'Lombar'], 'Stiff-Legged_Dumbbell_Deadlift', 'Joelhos quase esticados, desça os halteres rente às pernas jogando o quadril para trás, coluna reta.'),
  'Stiff com Barra': e('Pernas', 'Posterior de Coxa', ['Glúteo', 'Lombar'], 'Stiff-Legged_Barbell_Deadlift', 'Joelhos quase esticados; desça a barra rente às pernas, coluna reta.'),
  'Levantamento Terra Romeno': e('Pernas', 'Posterior de Coxa', ['Glúteo', 'Lombar'], 'Romanian_Deadlift', 'Joelhos levemente dobrados; jogue o quadril para trás até sentir o posterior.'),
  'Panturrilha Sentado': e('Pernas', 'Panturrilha', [], 'Seated_Calf_Raise', 'Alongue tudo embaixo e pause 1s no topo.'),
  'Panturrilha em Pé': e('Pernas', 'Panturrilha', [], 'Standing_Calf_Raises', 'Desça o calcanhar o máximo e suba na ponta dos pés.'),
  'Panturrilha no Leg Press': e('Pernas', 'Panturrilha', [], 'Calf_Press_On_The_Leg_Press_Machine', 'Só a ponta dos pés na plataforma; empurre com os tornozelos.'),

  // ---------- Glúteo ----------
  'Cadeira Abdutora': e('Glúteo', 'Glúteo Médio', ['Glúteo Máximo', 'Lateral do Quadril'], 'Thigh_Abductor', 'Incline o tronco levemente à frente para focar no glúteo máximo.'),
  'Elevação Pélvica': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Barbell_Hip_Thrust', 'Costas apoiadas no banco, barra (com proteção) no quadril; suba até o tronco ficar reto e aperte o glúteo 1s no topo.'),
  'Glúteo na Polia (Coice)': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Glute_Kickback', 'Tornozeleira na polia baixa; leve a perna para trás sem arquear a lombar.'),
  'Ponte de Glúteo': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Barbell_Glute_Bridge', 'Deitado no chão, pés perto do quadril; suba apertando o glúteo.'),

  // ---------- Core ----------
  'Abdominal Máquina': e('Core', 'Abdômen', [], 'Ab_Crunch_Machine', 'Enrole o tronco, não dobre apenas o quadril.'),
  'Abdominal na Polia': e('Core', 'Abdômen', [], 'Cable_Crunch', 'De joelhos, corda atrás da cabeça; enrole o tronco em direção ao chão.'),
  'Abdominal Supra': e('Core', 'Abdômen', [], 'Crunches', 'Tire só as escápulas do chão; não puxe o pescoço.', 'reps'),
  'Abdominal Bicicleta': e('Core', 'Abdômen', ['Oblíquos'], 'Air_Bike', 'Leve o cotovelo em direção ao joelho oposto, alternando. Conte os dois lados.', 'reps'),
  'Elevação de Pernas na Barra': e('Core', 'Abdômen', ['Oblíquos'], 'Hanging_Leg_Raise', 'Pendurado, suba as pernas sem balançar o corpo.', 'reps'),
  'Russian Twist': e('Core', 'Oblíquos', ['Abdômen'], 'Russian_Twist', 'Tronco inclinado para trás; gire de um lado para o outro. Conte os dois lados.', 'reps'),
  'Roda Abdominal': e('Core', 'Abdômen', ['Lombar'], 'Ab_Roller', 'De joelhos; vá à frente só até onde conseguir manter a lombar reta.', 'reps'),
  'Prancha Frontal': e('Core', 'Abdômen', ['Oblíquos', 'Lombar'], 'Plank', 'Cotovelos embaixo dos ombros, corpo em linha reta; não deixe o quadril cair.', 'time'),
  'Prancha Lateral': e('Core', 'Oblíquos', ['Abdômen'], 'Side_Bridge', 'Apoio no cotovelo e na lateral do pé, quadril alto. Registre o tempo de um lado (faça os dois).', 'time'),

  // ---------- Versão 3.3: acervo maior (máquinas e variações comuns nas academias) ----------
  // Peito
  'Voador (Peck Deck)': e('Peito', 'Peito', ['Ombro Anterior'], 'Butterfly', 'Cotovelos na altura dos ombros; feche à frente sem bater os braços.'),
  'Supino Reto no Smith': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Smith_Machine_Bench_Press', 'Banco centralizado para a barra descer no meio do peito.'),
  'Supino Inclinado no Smith': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Smith_Machine_Incline_Bench_Press', 'Banco a uns 30°; a barra desce na parte de cima do peito.'),
  'Supino Declinado no Smith': e('Peito', 'Peito', ['Tríceps', 'Ombro Anterior'], 'Smith_Machine_Decline_Press', 'Pés presos no apoio; desça na parte de baixo do peito.'),
  'Supino Declinado Máquina': e('Peito', 'Peito', ['Tríceps', 'Ombro Anterior'], 'Leverage_Decline_Chest_Press', 'Ajuste o banco para a pegada ficar na linha do peito baixo.'),
  'Supino Declinado com Halteres': e('Peito', 'Peito', ['Tríceps', 'Ombro Anterior'], 'Decline_Dumbbell_Bench_Press', 'Pés presos; desça os halteres ao lado do peito baixo.'),
  'Supino com Halteres Pegada Neutra': e('Peito', 'Peito', ['Tríceps', 'Ombro Anterior'], 'Dumbbell_Bench_Press_with_Neutral_Grip', 'Palmas uma de frente para a outra; cotovelos perto do corpo.'),
  'Supino na Polia em Pé': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Standing_Cable_Chest_Press', 'Um pé à frente; empurre as alças à frente do peito.'),
  'Supino Inclinado na Polia': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Incline_Cable_Chest_Press', 'Banco inclinado entre as polias; suba as alças sobre o peito.'),
  'Crucifixo Inclinado com Halteres': e('Peito', 'Peito', ['Ombro Anterior'], 'Incline_Dumbbell_Flyes', 'Banco a uns 30°; cotovelos levemente dobrados e fixos.'),
  'Crucifixo Declinado com Halteres': e('Peito', 'Peito', ['Ombro Anterior'], 'Decline_Dumbbell_Flyes', 'Abra até sentir o peito baixo alongar.'),
  'Crucifixo na Polia (Banco Reto)': e('Peito', 'Peito', ['Ombro Anterior'], 'Flat_Bench_Cable_Flyes', 'Banco entre as polias baixas; feche as mãos sobre o peito.'),
  'Crucifixo Inclinado na Polia': e('Peito', 'Peito', ['Ombro Anterior'], 'Incline_Cable_Flye', 'Banco inclinado entre as polias; feche sobre a parte de cima do peito.'),
  'Crossover Polia Baixa': e('Peito', 'Peito', ['Ombro Anterior'], 'Low_Cable_Crossover', 'Polias embaixo; suba as mãos até a altura do peito.'),
  'Crossover Unilateral': e('Peito', 'Peito', ['Ombro Anterior'], 'Single-Arm_Cable_Crossover', 'Um braço de cada vez, cruzando à frente do corpo.'),
  'Pullover com Halter': e('Peito', 'Peito', ['Costas', 'Tríceps'], 'Straight-Arm_Dumbbell_Pullover', 'Braços quase esticados; leve o halter atrás da cabeça e volte.'),

  // Costas
  'Super Lat Pulldown': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Wide-Grip_Lat_Pulldown', 'Puxada articulada com anilhas; puxe os cotovelos para baixo e para trás, peito para fora.'),
  'Puxada Supinada': e('Costas', 'Costas', ['Bíceps'], 'Underhand_Cable_Pulldowns', 'Palmas para você; puxe até a parte de cima do peito.'),
  'Puxada com Triângulo': e('Costas', 'Costas', ['Bíceps'], 'V-Bar_Pulldown', 'Triângulo na polia alta; puxe até o peito sem jogar o tronco.'),
  'Puxada Unilateral na Polia': e('Costas', 'Costas', ['Bíceps'], 'One_Arm_Lat_Pulldown', 'Um braço de cada vez; puxe o cotovelo em direção ao quadril.'),
  'Puxada por Trás da Nuca': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Wide-Grip_Pulldown_Behind_The_Neck', 'Só se o ombro estiver confortável; desça até a nuca, sem forçar.'),
  'Pulldown com Corda': e('Costas', 'Costas', ['Tríceps'], 'Rope_Straight-Arm_Pulldown', 'Braços quase esticados; leve a corda até as coxas.'),
  'Barra Fixa no Graviton': e('Costas', 'Costas', ['Bíceps'], 'Pullups', 'Barra assistida: a carga é o contrapeso, quanto maior, mais fácil.'),
  'Remada Unilateral na Polia': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Seated_One-arm_Cable_Pulley_Rows', 'Sentado; puxe a alça até a cintura, girando pouco o tronco.'),
  'Remada Baixa Articulada (Low Row)': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Leverage_Iso_Row', 'Peito no apoio; puxe os cotovelos para trás.'),
  'Remada Articulada Alta (High Row)': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Leverage_High_Row', 'Puxe de cima para baixo e para trás, em direção ao peito.'),
  'Remada Curvada Supinada': e('Costas', 'Costas', ['Bíceps', 'Lombar'], 'Reverse_Grip_Bent-Over_Rows', 'Palmas para cima; coluna reta e barra até a barriga.'),
  'Remada Curvada com Halteres': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior', 'Lombar'], 'Bent_Over_Two-Dumbbell_Row', 'Tronco inclinado e coluna reta; puxe os dois halteres juntos.'),
  'Remada no Smith': e('Costas', 'Costas', ['Bíceps', 'Lombar'], 'Smith_Machine_Bent_Over_Row', 'Tronco inclinado; puxe a barra até a barriga.'),
  'Remada Cavalinho Apoiada': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Lying_T-Bar_Row', 'Peito no apoio, sem usar a lombar.'),
  'Remada no Banco Inclinado': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Dumbbell_Incline_Row', 'Peito apoiado no banco inclinado; puxe os halteres.'),
  'Remada Invertida': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'Inverted_Row', 'Corpo reto embaixo da barra; puxe o peito até ela.', 'reps'),
  'Encolhimento com Barra': e('Costas', 'Trapézio', [], 'Barbell_Shrug', 'Suba os ombros em direção às orelhas, sem girar.'),
  'Encolhimento na Máquina': e('Costas', 'Trapézio', [], 'Leverage_Shrug', 'Suba os ombros e segure um instante em cima.'),
  'Encolhimento no Smith': e('Costas', 'Trapézio', [], 'Smith_Machine_Behind_the_Back_Shrug', 'Barra atrás do corpo; suba os ombros.'),
  'Encolhimento na Polia': e('Costas', 'Trapézio', [], 'Cable_Shrugs', 'Alça ou barra na polia baixa; suba os ombros.'),

  // Ombros
  'Desenvolvimento Máquina': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Machine_Shoulder_Military_Press', 'Costas apoiadas; suba sem travar os cotovelos.'),
  'Desenvolvimento no Smith': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Smith_Machine_Overhead_Shoulder_Press', 'Banco com encosto reto; desça a barra até o queixo.'),
  'Desenvolvimento na Polia': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Seated_Cable_Shoulder_Press', 'Sentado entre as polias; empurre as alças para cima.'),
  'Desenvolvimento Militar em Pé': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Standing_Military_Press', 'Abdômen firme; suba a barra sem arquear a lombar.'),
  'Elevação Lateral Unilateral na Polia': e('Ombros', 'Ombro Lateral', [], 'Standing_Low-Pulley_Deltoid_Raise', 'Polia baixa do lado oposto; suba o braço até a linha do ombro.'),
  'Elevação Lateral Sentado': e('Ombros', 'Ombro Lateral', [], 'Seated_Side_Lateral_Raise', 'Sentado evita o embalo; suba até a linha dos ombros.'),
  'Elevação Frontal na Polia': e('Ombros', 'Ombro Anterior', [], 'Front_Cable_Raise', 'De costas para a polia baixa; suba até a altura dos olhos.'),
  'Elevação Frontal com Anilha': e('Ombros', 'Ombro Anterior', [], 'Front_Plate_Raise', 'Segure a anilha pelas laterais; suba até a altura dos olhos.'),
  'Elevação Frontal com Barra': e('Ombros', 'Ombro Anterior', [], 'Standing_Front_Barbell_Raise_Over_Head', 'Braços quase esticados; suba a barra até a altura dos olhos.'),
  'Crucifixo Inverso com Halteres': e('Ombros', 'Ombro Posterior', ['Costas'], 'Seated_Bent-Over_Rear_Delt_Raise', 'Tronco inclinado; abra os braços até a linha dos ombros.'),
  'Crucifixo Inverso na Polia': e('Ombros', 'Ombro Posterior', ['Costas'], 'Cable_Rear_Delt_Fly', 'Cabos cruzados na altura dos ombros; abra os braços para trás.'),
  'Remada Alta na Polia': e('Ombros', 'Ombro Lateral', ['Trapézio'], 'Upright_Cable_Row', 'Puxe a barra até o peito, cotovelos acima das mãos.'),
  'Remada Alta no Smith': e('Ombros', 'Ombro Lateral', ['Trapézio'], 'Smith_Machine_Upright_Row', 'Pegada na largura dos ombros; suba até o peito.'),
  'Rotação Externa na Polia': e('Ombros', 'Ombro Posterior', [], 'External_Rotation_with_Cable', 'Cotovelo colado ao corpo; gire o antebraço para fora.'),
  'Rotação Interna na Polia': e('Ombros', 'Ombro Anterior', [], 'Cable_Internal_Rotation', 'Cotovelo colado ao corpo; gire o antebraço para dentro.'),

  // Braços
  'Rosca Direta com Barra W': e('Braços', 'Bíceps', ['Antebraço'], 'EZ-Bar_Curl', 'Cotovelos parados ao lado do corpo; suba sem balançar.'),
  'Rosca Direta na Polia': e('Braços', 'Bíceps', ['Antebraço'], 'Standing_Biceps_Cable_Curl', 'Barra na polia baixa; cotovelos parados.'),
  'Rosca Unilateral na Polia': e('Braços', 'Bíceps', [], 'Standing_One-Arm_Cable_Curl', 'Um braço de cada vez, cotovelo parado.'),
  'Rosca na Polia Alta': e('Braços', 'Bíceps', [], 'High_Cable_Curls', 'Braços abertos na altura dos ombros; traga as mãos até a cabeça.'),
  'Rosca Martelo na Corda': e('Braços', 'Bíceps', ['Antebraço'], 'Cable_Hammer_Curls_-_Rope_Attachment', 'Corda na polia baixa, palmas uma de frente para a outra.'),
  'Rosca Inclinada com Halteres': e('Braços', 'Bíceps', [], 'Incline_Dumbbell_Curl', 'Banco inclinado, braços pendurados atrás do corpo.'),
  'Rosca Scott com Halter': e('Braços', 'Bíceps', [], 'One_Arm_Dumbbell_Preacher_Curl', 'Braço apoiado no banco Scott; desça devagar até quase esticar.'),
  'Rosca Scott na Máquina': e('Braços', 'Bíceps', [], 'Machine_Preacher_Curls', 'Axila encostada no apoio; suba sem tirar os braços.'),
  'Rosca Scott na Polia': e('Braços', 'Bíceps', [], 'Cable_Preacher_Curl', 'Banco Scott de frente para a polia baixa.'),
  'Rosca Spider': e('Braços', 'Bíceps', [], 'Spider_Curl', 'Peito no banco inclinado, braços pendurados na frente.'),
  'Rosca Inversa': e('Braços', 'Antebraço', ['Bíceps'], 'Reverse_Barbell_Curl', 'Palmas para baixo; suba a barra sem mexer os cotovelos.'),
  'Rosca Zottman': e('Braços', 'Bíceps', ['Antebraço'], 'Zottman_Curl', 'Sobe com a palma para cima, gira e desce com a palma para baixo.'),
  'Rosca de Punho Inversa': e('Braços', 'Antebraço', [], 'Palms-Down_Wrist_Curl_Over_A_Bench', 'Antebraço no banco, palma para baixo; suba só o punho.'),
  'Rolo de Punho': e('Braços', 'Antebraço', [], 'Wrist_Roller', 'Enrole a corda girando os punhos, braços à frente.'),
  'Tríceps Pulley Barra V': e('Braços', 'Tríceps', [], 'Triceps_Pushdown_-_V-Bar_Attachment', 'Cotovelos colados ao corpo; estique até o fim.'),
  'Tríceps Pulley Pegada Invertida': e('Braços', 'Tríceps', [], 'Reverse_Grip_Triceps_Pushdown', 'Palmas para cima; cotovelos parados ao lado do corpo.'),
  'Tríceps Unilateral na Polia': e('Braços', 'Tríceps', [], 'Cable_One_Arm_Tricep_Extension', 'Um braço de cada vez; cotovelo parado.'),
  'Tríceps Francês na Polia (Corda)': e('Braços', 'Tríceps', [], 'Cable_Rope_Overhead_Triceps_Extension', 'De costas para a polia; estique a corda acima da cabeça.'),
  'Tríceps Coice com Halter': e('Braços', 'Tríceps', [], 'Tricep_Dumbbell_Kickback', 'Tronco inclinado, braço colado ao corpo; estique para trás.'),
  'Tríceps Máquina': e('Braços', 'Tríceps', [], 'Machine_Triceps_Extension', 'Cotovelos no apoio; estique até o fim.'),
  'Tríceps Testa com Halteres': e('Braços', 'Tríceps', [], 'Lying_Dumbbell_Tricep_Extension', 'Deitado; desça os halteres ao lado da cabeça.'),
  'Supino Fechado': e('Braços', 'Tríceps', ['Peito', 'Ombro Anterior'], 'Close-Grip_Barbell_Bench_Press', 'Mãos na largura dos ombros, cotovelos perto do corpo.'),
  'Tríceps Press (Máquina)': e('Braços', 'Tríceps', ['Peito'], 'Dip_Machine', 'Sentado, costas apoiadas; empurre as alças para baixo até esticar os braços.'),
  'Mergulho na Máquina': e('Braços', 'Tríceps', ['Peito'], 'Dip_Machine', 'Tronco reto; empurre até esticar os braços.'),

  // Pernas
  'Leg Press 45°': e('Pernas', 'Quadríceps', ['Glúteo', 'Posterior de Coxa'], 'Leg_Press', 'Lombar colada no encosto; não estique totalmente os joelhos.'),
  'Leg Press Unilateral': e('Pernas', 'Quadríceps', ['Glúteo'], 'Leg_Press', 'Uma perna de cada vez, pé no meio da plataforma.'),
  'Leg Press Pés Juntos': e('Pernas', 'Quadríceps', [], 'Narrow_Stance_Leg_Press', 'Pés juntos e baixos na plataforma para focar o quadríceps.'),
  'Leg Press Vertical': e('Pernas', 'Quadríceps', ['Glúteo'], 'Smith_Machine_Leg_Press', 'Deitado embaixo da plataforma; desça até os joelhos dobrarem uns 90°.'),
  'Cadeira Flexora Unilateral': e('Pernas', 'Posterior de Coxa', [], 'Seated_Leg_Curl', 'Uma perna de cada vez; quadril firme no banco.'),
  'Mesa Flexora Unilateral': e('Pernas', 'Posterior de Coxa', [], 'Lying_Leg_Curls', 'Uma perna de cada vez; quadril colado na mesa.'),
  'Stiff no Smith': e('Pernas', 'Posterior de Coxa', ['Glúteo', 'Lombar'], 'Smith_Machine_Stiff-Legged_Deadlift', 'Joelhos levemente dobrados; desça com a coluna reta.'),
  'Good Morning': e('Pernas', 'Posterior de Coxa', ['Lombar', 'Glúteo'], 'Good_Morning', 'Barra nas costas; incline o tronco à frente com a coluna reta.'),
  'Afundo no Smith': e('Pernas', 'Quadríceps', ['Glúteo'], 'Smith_Single-Leg_Split_Squat', 'Passo largo; desça o joelho de trás em direção ao chão.'),
  'Afundo com Barra': e('Pernas', 'Quadríceps', ['Glúteo'], 'Barbell_Lunge', 'Barra nas costas; passo à frente e desça.'),
  'Passada com Halteres': e('Pernas', 'Quadríceps', ['Glúteo'], 'Dumbbell_Lunges', 'Ande dando passos largos, alternando as pernas.'),
  'Recuo com Halteres': e('Pernas', 'Quadríceps', ['Glúteo'], 'Dumbbell_Rear_Lunge', 'Passo para trás e desça; volte empurrando com a perna da frente.'),
  'Adução na Polia': e('Pernas', 'Adutores', [], 'Cable_Hip_Adduction', 'Tornozeleira na polia; leve a perna para dentro do corpo.'),
  'Panturrilha no Smith': e('Pernas', 'Panturrilha', [], 'Smith_Machine_Calf_Raise', 'Pontas dos pés num step; suba e desça até alongar.'),
  'Panturrilha Unilateral com Halter': e('Pernas', 'Panturrilha', [], 'Standing_Dumbbell_Calf_Raise', 'Um pé no step, halter na mão do mesmo lado.'),
  'Panturrilha Burrinho': e('Pernas', 'Panturrilha', [], 'Donkey_Calf_Raises', 'Tronco inclinado à frente; suba e desça na ponta dos pés.'),

  // Glúteo
  'Elevação Pélvica na Máquina': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Barbell_Hip_Thrust', 'Costas no apoio; suba o quadril até alinhar com o tronco.'),
  'Elevação Pélvica no Smith': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Smith_Machine_Hip_Raise', 'Barra do Smith no quadril; suba e segure um instante.'),
  'Ponte de Glúteo com Barra': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Barbell_Glute_Bridge', 'Deitado no chão, barra no quadril; suba o quadril.'),
  'Ponte de Glúteo Unilateral': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Single_Leg_Glute_Bridge', 'Uma perna esticada no ar; suba o quadril com a outra.', 'reps'),
  'Glúteo Quatro Apoios': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'Glute_Kickback', 'Ajoelhado com as mãos no chão; chute a perna para trás e para cima.'),
  'Glúteo na Máquina (Coice)': e('Glúteo', 'Glúteo', ['Posterior de Coxa'], 'One-Legged_Cable_Kickback', 'Peito no apoio; empurre a plataforma para trás com o pé.'),
  'Abdução na Polia': e('Glúteo', 'Glúteo Médio', [], 'Side_Leg_Raises', 'Tornozeleira na polia; leve a perna para fora do corpo.'),
  'Hiperextensão Reversa': e('Glúteo', 'Glúteo', ['Posterior de Coxa', 'Lombar'], 'Reverse_Hyperextension', 'Tronco no banco; suba as pernas até a linha do corpo.'),

  // Core
  'Abdominal Infra no Banco': e('Core', 'Abdômen', [], 'Flat_Bench_Lying_Leg_Raise', 'Deitado no banco; suba as pernas sem tirar a lombar do apoio.', 'reps'),
  'Abdominal Infra nas Paralelas': e('Core', 'Abdômen', [], 'Knee_Hip_Raise_On_Parallel_Bars', 'Apoiado nas paralelas; suba os joelhos em direção ao peito.', 'reps'),
  'Abdominal Remador': e('Core', 'Abdômen', [], 'Seated_Flat_Bench_Leg_Pull-In', 'Sentado; traga joelhos e tronco um em direção ao outro.', 'reps'),
  'Abdominal Declinado': e('Core', 'Abdômen', [], 'Decline_Crunch', 'Pés presos no banco declinado; suba só até tirar as escápulas.', 'reps'),
  'Abdominal Oblíquo': e('Core', 'Oblíquos', ['Abdômen'], 'Oblique_Crunches_-_On_The_Floor', 'Leve o ombro em direção ao joelho do lado oposto.', 'reps'),
  'Abdominal Reverso': e('Core', 'Abdômen', [], 'Reverse_Crunch', 'Deitado; tire o quadril do chão levando os joelhos ao peito.', 'reps'),
  'Abdominal com Peso': e('Core', 'Abdômen', [], 'Weighted_Crunches', 'Anilha no peito; suba só até tirar as escápulas do chão.'),
  'Flexão Lateral com Halter': e('Core', 'Oblíquos', [], 'Dumbbell_Side_Bend', 'Em pé, halter numa mão; incline o tronco para o lado e volte.'),
  'Pallof Press': e('Core', 'Oblíquos', ['Abdômen'], 'Pallof_Press', 'De lado para a polia; empurre a alça à frente sem deixar o tronco girar.'),
  'Lenhador na Polia': e('Core', 'Oblíquos', ['Abdômen'], 'Standing_Cable_Wood_Chop', 'Gire o tronco puxando a alça na diagonal, de cima para baixo.'),

  // ---------- Versão 3.4: uma mão só (um braço por vez, sem precisar da outra mão) ----------
  'Supino Unilateral com Halter': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'One_Arm_Dumbbell_Bench_Press', 'Deitado no banco, halter numa mão; firme o abdômen para o corpo não girar.'),
  'Supino Unilateral no Chão': e('Peito', 'Peito', ['Tríceps'], 'One_Arm_Floor_Press', 'Deitado no chão, joelhos dobrados; o cotovelo encosta no chão e sobe de novo.'),
  'Crucifixo Unilateral com Halter': e('Peito', 'Peito', ['Ombro Anterior'], 'One-Arm_Flat_Bench_Dumbbell_Flye', 'Deitado, braço quase esticado; abra até sentir o peito alongar e feche.'),
  'Supino Máquina Unilateral': e('Peito', 'Peito', ['Ombro Anterior', 'Tríceps'], 'Leverage_Chest_Press', 'Na máquina articulada (braços independentes), empurre com um braço só.'),
  'Flexão com Um Braço': e('Peito', 'Peito', ['Tríceps', 'Abdômen'], 'Single-Arm_Push-Up', 'Pernas bem abertas para equilibrar; comece com a mão num banco alto.', 'reps'),
  'Remada Unilateral com Kettlebell': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'One-Arm_Kettlebell_Row', 'Tronco inclinado, peito apoiado ou joelho no banco; puxe até a cintura.'),
  'Remada Unilateral no Landmine': e('Costas', 'Costas', ['Bíceps', 'Ombro Posterior'], 'One-Arm_Long_Bar_Row', 'Barra presa no canto; de lado para ela, puxe a ponta até o quadril.'),
  'Remada Unilateral Ajoelhado na Polia Alta': e('Costas', 'Costas', ['Bíceps'], 'Kneeling_Single-Arm_High_Pulley_Row', 'Ajoelhado de frente para a polia alta; puxe o cotovelo para baixo e para trás.'),
  'Encolhimento Unilateral com Halter': e('Costas', 'Trapézio', [], 'Dumbbell_Shrug', 'Halter numa mão, braço esticado; suba o ombro e segure 1s.'),
  'Desenvolvimento Unilateral com Halter': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Dumbbell_One-Arm_Shoulder_Press', 'Sentado com encosto ou em pé; empurre para cima sem inclinar o tronco.'),
  'Desenvolvimento Unilateral na Polia': e('Ombros', 'Ombro Anterior', ['Ombro Lateral', 'Tríceps'], 'Alternating_Cable_Shoulder_Press', 'Polia baixa; empurre a alça para cima, por cima do ombro.'),
  'Elevação Lateral Unilateral com Halter': e('Ombros', 'Ombro Lateral', [], 'One-Arm_Side_Laterals', 'Suba o braço pelo lado até a linha do ombro; desça devagar.'),
  'Crucifixo Inverso Unilateral com Halter': e('Ombros', 'Ombro Posterior', ['Costas'], 'Dumbbell_Lying_One-Arm_Rear_Lateral_Raise', 'Deitado de lado no banco; abra o braço para trás e para cima.'),
  'Remada Alta Unilateral com Halter': e('Ombros', 'Ombro Lateral', ['Trapézio'], 'Dumbbell_One-Arm_Upright_Row', 'Puxe o halter rente ao corpo até a altura do peito; cotovelo vai na frente.'),
  'Rosca Unilateral com Halter': e('Braços', 'Bíceps', ['Antebraço'], 'Dumbbell_Alternate_Bicep_Curl', 'Em pé ou sentado; gire a palma para cima enquanto sobe.'),
  'Rosca Martelo Unilateral': e('Braços', 'Bíceps', ['Antebraço'], 'Alternate_Hammer_Curl', 'Palma virada para o corpo o tempo todo.'),
  'Rosca Inclinada Unilateral': e('Braços', 'Bíceps', [], 'Alternate_Incline_Dumbbell_Curl', 'Banco inclinado, braço solto atrás do corpo; ótima para a cabeça longa.'),
  'Tríceps Francês Unilateral com Halter': e('Braços', 'Tríceps', [], 'Standing_One-Arm_Dumbbell_Triceps_Extension', 'Halter atrás da cabeça, cotovelo apontando para cima; estique o braço.'),
  'Tríceps Unilateral na Polia Baixa': e('Braços', 'Tríceps', [], 'Standing_Low-Pulley_One-Arm_Triceps_Extension', 'De costas para a polia baixa; estique o braço por cima da cabeça.'),
  'Rosca de Punho Unilateral': e('Braços', 'Antebraço', [], 'Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl', 'Antebraço apoiado na coxa, palma para cima; mexa só o punho.'),
  'Rosca de Punho Inversa Unilateral': e('Braços', 'Antebraço', [], 'Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl', 'Antebraço apoiado na coxa, palma para baixo; mexa só o punho.'),
  'Terra com Halter ao Lado': e('Glúteo', 'Glúteo', ['Quadríceps', 'Oblíquos', 'Lombar'], 'One-Arm_Side_Deadlift', 'Halter numa mão, ao lado do corpo; desça e suba com o tronco reto, sem tombar.'),
  'Kettlebell Swing Unilateral': e('Glúteo', 'Glúteo', ['Posterior de Coxa', 'Lombar'], 'One-Arm_Kettlebell_Swings', 'A força vem do quadril (empurre o quadril para a frente), não do braço.'),
  'Caminhada do Fazendeiro Unilateral': e('Core', 'Oblíquos', ['Trapézio', 'Antebraço'], 'Farmers_Walk', 'Halter pesado numa mão; ande sem deixar o corpo tombar para o lado.', 'time'),
  'Flexão Lateral na Polia Alta': e('Core', 'Oblíquos', [], 'One-Arm_High-Pulley_Cable_Side_Bends', 'De lado para a polia alta; incline o tronco puxando a alça para baixo.')
};

// Músculo principal -> grupo do catálogo (exercícios criados pelo usuário).
export const MUSCLE_CATEGORIES = {
  'Peito': 'Peito',
  'Costas': 'Costas',
  'Lombar': 'Costas',
  'Trapézio': 'Costas',
  'Ombro Anterior': 'Ombros',
  'Ombro Lateral': 'Ombros',
  'Ombro Posterior': 'Ombros',
  'Bíceps': 'Braços',
  'Tríceps': 'Braços',
  'Antebraço': 'Braços',
  'Quadríceps': 'Pernas',
  'Posterior de Coxa': 'Pernas',
  'Adutores': 'Pernas',
  'Panturrilha': 'Pernas',
  'Glúteo': 'Glúteo',
  'Glúteo Médio': 'Glúteo',
  'Abdômen': 'Core',
  'Oblíquos': 'Core'
};

// Músculos mais específicos que o mapa mostra separados, mas que no volume
// semanal somam no grupo principal.
export const VOLUME_GROUP = {
  'Glúteo Médio': 'Glúteo',
  'Glúteo Máximo': 'Glúteo',
  'Reto Femoral': 'Quadríceps',
  'Oblíquos': 'Abdômen'
};

export const EXERCISE_TYPES = {
  load: 'Carga e repetições',
  reps: 'Só repetições',
  time: 'Tempo (segundos)'
};

// Partes de cada grupo e os exercícios que mais trabalham cada uma, do mais
// indicado para o menos (catálogo › grupo › parte). Os nomes precisam existir no
// CATALOG (teste em data.test.mjs). Agachamentos ficaram de fora de propósito.
const part = (id, name, tip, ex) => ({ id, name, tip, ex });
export const MUSCLE_PARTS = {
  'Peito': [
    part('peito-cima', 'Peito de cima', 'Parte perto da clavícula. Banco inclinado a 30–45°, ou mãos subindo de baixo para cima.', ['Supino Inclinado Máquina', 'Supino Inclinado com Halteres', 'Supino Inclinado com Barra', 'Supino Inclinado no Smith', 'Crucifixo Inclinado com Halteres', 'Crucifixo Inclinado na Polia', 'Supino Inclinado na Polia', 'Crossover Polia Baixa']),
    part('peito-meio', 'Peito do meio', 'A maior parte do peito. Supinos e crucifixos no banco reto ou na altura do peito.', ['Supino Máquina', 'Supino Reto com Halteres', 'Supino Reto com Barra', 'Supino Reto no Smith', 'Crucifixo Reto Articulado', 'Voador (Peck Deck)', 'Crucifixo com Halteres', 'Crucifixo na Polia (Banco Reto)', 'Supino na Polia em Pé', 'Supino com Halteres Pegada Neutra']),
    part('peito-baixo', 'Peito de baixo', 'Parte de baixo do peito. Empurrar ou fechar os braços de cima para baixo.', ['Mergulho nas Paralelas', 'Supino Declinado Máquina', 'Supino Declinado', 'Supino Declinado com Halteres', 'Supino Declinado no Smith', 'Crossover na Polia', 'Crucifixo Declinado com Halteres'])
  ],
  'Costas': [
    part('costas-largura', 'Largura (dorsal)', 'Deixa as costas em "V". Puxadas de cima para baixo, levando os cotovelos para baixo e para perto do corpo.', ['Barra Fixa', 'Puxada Alta Aberta Frente', 'Super Lat Pulldown', 'Puxada Unilateral na Polia', 'Puxada Supinada', 'Barra Fixa no Graviton', 'Puxada Fechada', 'Puxada com Triângulo', 'Pulldown com Braço Reto', 'Pulldown com Corda']),
    part('costas-espessura', 'Espessura (meio)', 'Músculos entre as escápulas (trapézio médio e romboides). Remadas, juntando as escápulas no fim do movimento.', ['Remada Baixa com Triângulo', 'Remada Baixa Articulada (Low Row)', 'Remada Cavalinho', 'Remada Cavalinho Apoiada', 'Remada Curvada com Barra', 'Remada Máquina', 'Remada no Banco Inclinado', 'Remada Unilateral com Halter', 'Remada Unilateral na Polia', 'Remada Articulada Alta (High Row)', 'Remada Curvada com Halteres']),
    part('costas-trapezio', 'Trapézio de cima', 'O "pescoço" de trapézio. Subir os ombros em direção às orelhas.', ['Encolhimento com Halteres', 'Encolhimento com Barra', 'Encolhimento na Máquina', 'Encolhimento no Smith', 'Encolhimento na Polia', 'Remada Alta']),
    part('costas-lombar', 'Lombar', 'Músculos ao lado da coluna, na parte de baixo das costas. Movimentos de estender o tronco.', ['Hiperextensão Lombar', 'Levantamento Terra', 'Levantamento Terra Romeno', 'Good Morning', 'Stiff com Barra'])
  ],
  'Ombros': [
    part('ombro-frente', 'Ombro da frente', 'Já trabalha bastante em todo supino; desenvolvimentos e elevação frontal focam nele.', ['Desenvolvimento Articulado Aberto', 'Desenvolvimento Máquina', 'Desenvolvimento com Halteres', 'Desenvolvimento com Barra', 'Desenvolvimento no Smith', 'Desenvolvimento Militar em Pé', 'Desenvolvimento Arnold', 'Elevação Frontal', 'Elevação Frontal na Polia', 'Elevação Frontal com Anilha']),
    part('ombro-lateral', 'Ombro lateral', 'Deixa o ombro mais largo (a "cebola"). Levar o braço para o lado, até a linha do ombro.', ['Elevação Lateral (Máquina/Polia)', 'Elevação Lateral Unilateral na Polia', 'Elevação Lateral com Halteres', 'Elevação Lateral Sentado', 'Remada Alta na Polia', 'Remada Alta', 'Remada Alta no Smith']),
    part('ombro-posterior', 'Ombro de trás', 'Parte de trás do ombro; equilibra o peito e ajuda a postura. Abrir os braços para trás.', ['Crucifixo Inverso (Máquina)', 'Crucifixo Inverso na Polia', 'Face Pull', 'Crucifixo Inverso com Halteres', 'Rotação Externa na Polia'])
  ],
  'Braços': [
    part('biceps-longa', 'Bíceps: cabeça longa', 'Parte de fora do bíceps, que forma o "pico". Trabalha mais com o braço atrás do corpo.', ['Rosca Inclinada com Halteres', 'Rosca Alternada com Halteres', 'Rosca Direta na Polia', 'Rosca Direta com Barra', 'Rosca Direta com Barra W', 'Rosca Unilateral na Polia']),
    part('biceps-curta', 'Bíceps: cabeça curta', 'Parte de dentro do bíceps. Trabalha mais com o braço à frente do corpo, apoiado.', ['Rosca Scott', 'Rosca Scott na Máquina', 'Rosca Scott com Halter', 'Rosca Scott na Polia', 'Rosca Spider', 'Rosca Concentrada', 'Rosca na Máquina', 'Rosca na Polia Alta']),
    part('braquial', 'Braquial e antebraço', 'Músculos por baixo e ao lado do bíceps; deixam o braço mais largo. Pegada neutra (martelo) ou com a palma para baixo.', ['Rosca Martelo', 'Rosca Martelo na Corda', 'Rosca Inversa', 'Rosca Zottman', 'Rosca Bíceps (Máquina/Polia Baixa)']),
    part('triceps-longa', 'Tríceps: cabeça longa', 'A maior parte do tríceps, na parte de trás e de dentro do braço. Trabalha mais com o braço acima da cabeça.', ['Tríceps Francês na Polia (Corda)', 'Tríceps Francês', 'Tríceps Testa', 'Tríceps Testa com Halteres']),
    part('triceps-lateral', 'Tríceps: lateral e medial', 'A "ferradura" vista de lado. Braço ao lado do corpo, empurrando para baixo.', ['Tríceps Pulley Barra Reta', 'Tríceps Corda', 'Tríceps Pulley Barra V', 'Tríceps Press (Máquina)', 'Tríceps Máquina', 'Supino Fechado', 'Mergulho na Máquina', 'Tríceps Unilateral na Polia', 'Tríceps Pulley Pegada Invertida', 'Tríceps Coice com Halter', 'Tríceps no Banco']),
    part('antebraco', 'Antebraço', 'Pegada e punho. Flexões e extensões só do punho.', ['Rosca de Punho', 'Rosca de Punho Inversa', 'Rolo de Punho', 'Rosca Inversa'])
  ],
  'Pernas': [
    part('quadriceps', 'Quadríceps (frente da coxa)', 'Estender o joelho com carga. A cadeira extensora isola; o leg press trabalha junto com o glúteo.', ['Leg Press Horizontal Articulado', 'Leg Press 45°', 'Cadeira Extensora', 'Leg Press Pés Juntos', 'Cadeira Extensora Unilateral', 'Leg Press Vertical', 'Leg Press Unilateral', 'Afundo com Halteres', 'Passada com Halteres', 'Afundo no Smith', 'Subida no Banco']),
    part('posterior', 'Posterior de coxa', 'Flexoras dobram o joelho; stiff trabalha o músculo alongado. O ideal é ter um de cada.', ['Mesa Flexora', 'Cadeira Flexora', 'Stiff com Halteres', 'Levantamento Terra Romeno', 'Cadeira Flexora Unilateral', 'Mesa Flexora Unilateral', 'Flexora em Pé', 'Stiff com Barra', 'Stiff no Smith', 'Good Morning']),
    part('adutores', 'Adutores (parte de dentro)', 'Fechar as pernas contra resistência.', ['Cadeira Adutora', 'Adução na Polia']),
    part('panturrilha', 'Panturrilha', 'Em pé trabalha mais o gastrocnêmio (a "batata"); sentado, o sóleo, que fica por baixo.', ['Panturrilha em Pé', 'Panturrilha no Leg Press', 'Panturrilha no Smith', 'Panturrilha Burrinho', 'Panturrilha Unilateral com Halter', 'Panturrilha Sentado'])
  ],
  'Glúteo': [
    part('gluteo-maximo', 'Glúteo máximo', 'O glúteo grande, que dá volume. Estender o quadril (empurrar o quadril para cima ou a perna para trás).', ['Elevação Pélvica', 'Elevação Pélvica na Máquina', 'Elevação Pélvica no Smith', 'Ponte de Glúteo com Barra', 'Glúteo na Polia (Coice)', 'Glúteo na Máquina (Coice)', 'Hiperextensão Reversa', 'Glúteo Quatro Apoios', 'Ponte de Glúteo', 'Ponte de Glúteo Unilateral']),
    part('gluteo-medio', 'Glúteo médio (lateral)', 'Parte de cima e de lado do glúteo. Abrir a perna para fora.', ['Cadeira Abdutora', 'Abdução na Polia'])
  ],
  'Core': [
    part('abdomen-cima', 'Abdômen (parte de cima)', 'O abdômen é um músculo só; enrolar o tronco para a frente dá ênfase na parte de cima.', ['Abdominal Máquina', 'Abdominal na Polia', 'Abdominal com Peso', 'Abdominal Declinado', 'Abdominal Supra']),
    part('abdomen-baixo', 'Abdômen (parte de baixo)', 'Levar as pernas e o quadril em direção ao tronco dá ênfase na parte de baixo.', ['Elevação de Pernas na Barra', 'Abdominal Infra nas Paralelas', 'Abdominal Reverso', 'Abdominal Infra no Banco', 'Abdominal Remador']),
    part('obliquos', 'Oblíquos (lateral)', 'Laterais da cintura. Girar e inclinar o tronco, ou resistir ao giro.', ['Lenhador na Polia', 'Abdominal Oblíquo', 'Pallof Press', 'Russian Twist', 'Abdominal Bicicleta', 'Prancha Lateral', 'Flexão Lateral com Halter'])
  ]
};

// Agachamentos não aparecem no catálogo (só para quem já tem no treino). Ficam
// no CATALOG para o histórico antigo continuar com foto e músculos.
export const HIDDEN_IN_CATALOG = new Set(['Agachamento Hack', 'Agachamento Livre', 'Agachamento no Smith', 'Agachamento Goblet', 'Agachamento Búlgaro']);

// Exercícios de parte superior para quem treina com uma mão: um braço por vez.
// Aparecem no catálogo em "Uma mão".
export const ONE_HAND = {
  id: 'uma-mao',
  name: 'Uma mão',
  tip: 'Parte superior, um braço por vez. Firme o abdômen para o corpo não girar; nas máquinas, use as que têm braços independentes.',
  ex: [
    'Supino Unilateral com Halter', 'Supino Máquina Unilateral', 'Supino Unilateral no Chão', 'Crucifixo Unilateral com Halter', 'Crossover Unilateral', 'Flexão com Um Braço',
    'Puxada Unilateral na Polia', 'Remada Unilateral com Halter', 'Remada Unilateral na Polia', 'Remada Unilateral Ajoelhado na Polia Alta', 'Remada Unilateral no Landmine', 'Remada Unilateral com Kettlebell', 'Encolhimento Unilateral com Halter',
    'Desenvolvimento Unilateral com Halter', 'Desenvolvimento Unilateral na Polia', 'Elevação Lateral Unilateral com Halter', 'Elevação Lateral Unilateral na Polia', 'Crucifixo Inverso Unilateral com Halter', 'Remada Alta Unilateral com Halter',
    'Rosca Unilateral com Halter', 'Rosca Martelo Unilateral', 'Rosca Inclinada Unilateral', 'Rosca Concentrada', 'Rosca Scott com Halter', 'Rosca Unilateral na Polia',
    'Tríceps Unilateral na Polia', 'Tríceps Francês Unilateral com Halter', 'Tríceps Unilateral na Polia Baixa', 'Tríceps Coice com Halter', 'Rosca de Punho Unilateral', 'Rosca de Punho Inversa Unilateral'
  ]
};

// Apelidos para a busca do catálogo: nome da academia, nome em inglês ou o
// nome da máquina. Se o nome do exercício tem a palavra da esquerda, a busca
// também acha pelas da direita (ex.: "hip thrust" acha Elevação Pélvica).
const SEARCH_ALIASES = [
  ['polia', 'cabo cross crossover pulley'],
  ['crossover', 'cross polia cabo'],
  ['pulley', 'polia cabo'],
  ['puxada', 'pulldown puxador pulley'],
  ['pulldown', 'puxada puxador'],
  ['remada', 'row'],
  ['supino', 'press chest press'],
  ['crucifixo', 'fly voador peck deck'],
  ['voador', 'crucifixo fly peck deck'],
  ['desenvolvimento', 'shoulder press militar'],
  ['elevacao lateral', 'lateral raise'],
  ['elevacao frontal', 'front raise'],
  ['crucifixo inverso', 'reverse fly posterior'],
  ['rosca', 'curl'],
  ['triceps', 'tricep'],
  ['frances', 'overhead'],
  ['testa', 'skull crusher'],
  ['leg press', 'legpress'],
  ['extensora', 'quadriceps'],
  ['flexora', 'posterior leg curl'],
  ['panturrilha', 'gemeos calf'],
  ['elevacao pelvica', 'hip thrust'],
  ['ponte', 'glute bridge'],
  ['stiff', 'rdl terra romeno'],
  ['abdominal', 'abdomen abs'],
  ['abdutora', 'abducao gluteo medio'],
  ['adutora', 'aducao'],
  ['encolhimento', 'shrug trapezio'],
  ['barra fixa', 'pull up chin up'],
  ['articulad', 'hammer maquina'],
  ['maquina', 'aparelho'],
  ['unilateral', 'um braco uma mao'],
  ['mergulho', 'paralelas dips'],
  ['face pull', 'puxada para o rosto']
];
const plain = text => String(text).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
export function searchAliases(name) {
  const key = plain(name);
  return SEARCH_ALIASES.filter(([word]) => key.includes(word)).map(([, extra]) => extra).join(' ');
}
