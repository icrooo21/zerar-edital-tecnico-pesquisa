/* ============================================================
   ZERAR O EDITAL — Assistente de Trânsito (DETRAN/MA)
   Base: Edital 02/2026 · cargo 37 · prova 11/04/2027.
   Os Conhecimentos Gerais valem também para o CNU (04/04/2027).
   Um conteúdo por matéria por semana · 20 semanas.
   ============================================================ */

window.PLAN_DATA = {
  meta: {
    app: "zerar-edital",
    version: 1,
    concurso: "Concurso Público — DETRAN/MA e órgãos parceiros",
    cargo: "Assistente de Trânsito — DETRAN/MA",
    codigo: "37",
    banca: "A confirmar no edital",
    prova: "2027-04-11",
    provaCNU: "2027-04-04",
    inicio: "2026-11-23",
    fim: "2027-04-09",
    totalSemanas: 20,
    notaMinima: "A confirmar",
    estrutura: "Conhecimentos Gerais + Específicos em 4 blocos: Direito, Legislação de Trânsito, Atendimento e Administração Pública",
    editalUrl: ""
  },

  subjects: [
    {
      id: "mat",
      nome: "Matemática e Raciocínio Lógico",
      curto: "Matemática",
      dia: "seg",
      diaNome: "Segunda",
      area: "Conhecimentos Gerais",
      cor: "#a46b2a",
      descricao: "Proporção, porcentagem, estatística básica e raciocínio lógico."
    },
    {
      id: "ghm",
      nome: "Geografia e História do Maranhão",
      curto: "Maranhão",
      dia: "ter",
      diaNome: "Terça",
      area: "Conhecimentos Gerais",
      cor: "#a0523b",
      descricao: "Território, população, economia, história e cultura maranhense."
    },
    {
      id: "por",
      nome: "Língua Portuguesa",
      curto: "Português",
      dia: "qua",
      diaNome: "Quarta",
      area: "Conhecimentos Gerais",
      cor: "#3d6384",
      descricao: "Interpretação, gramática, pontuação e redação oficial."
    },
    {
      id: "inf",
      nome: "Noções de Informática",
      curto: "Informática",
      dia: "qui",
      diaNome: "Quinta",
      area: "Conhecimentos Gerais",
      cor: "#635a86",
      descricao: "Windows, Office, internet, segurança, IA, LGPD e governo digital."
    },
    {
      id: "esp",
      nome: "Conhecimentos Específicos · Trânsito",
      curto: "Trânsito",
      dia: "sex",
      diaNome: "Sexta",
      area: "Conhecimentos Específicos · DETRAN",
      cor: "#2f6b52",
      descricao: "Direito, legislação de trânsito, atendimento ao público e administração pública."
    }
  ],

  weeks: [
    /* ---------------------------------------------------------
       SEMANA 01
       --------------------------------------------------------- */
    {
      n: 1,
      start: "2026-11-23",
      sessions: {
        seg: {
          subject: "mat",
          title: "Razão e proporção",
          objective: "Traduzir a relação entre grandezas em razões e proporções e resolver problemas de escala, velocidade e densidade.",
          edital: ["Razões e proporções", "Números e grandezas proporcionais"],
          focus: [
            "Razão como quociente entre duas grandezas",
            "Proporção e propriedade fundamental dos meios e extremos",
            "Grandezas diretamente proporcionais e problemas com escala"
          ],
          questions: 20,
          note: "Você já estudou este conteúdo na segunda-feira. Use as questões para fechar o tópico."
        },
        ter: {
          subject: "ghm",
          title: "Formação territorial, limites e regionalização",
          objective: "Localizar o Maranhão no Brasil e entender como seu território foi ocupado e dividido.",
          edital: ["Formação territorial e ocupação do espaço maranhense", "Localização, limites, divisão político-administrativa e regionalização"],
          focus: [
            "Limites estaduais e posição do Maranhão no Nordeste e na Amazônia Legal",
            "Mesorregiões e regionalizações do estado",
            "Ocupação histórica do território: do litoral ao interior"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Compreensão e interpretação de textos",
          objective: "Identificar tese, argumentos e inferências sem confundir o que o texto diz com o que você acha.",
          edital: ["Compreensão e interpretação de textos de gêneros variados"],
          focus: [
            "Ideia central, tema e tese",
            "Inferência autorizada pelo texto × extrapolação",
            "Propósito, público-alvo e tom do texto"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Hardware, software e dispositivos",
          objective: "Diferenciar hardware e software e reconhecer dispositivos de entrada, saída e armazenamento.",
          edital: ["Conceitos básicos de hardware e software", "Dispositivos de entrada, saída e armazenamento"],
          focus: [
            "CPU, memória RAM, armazenamento e placa-mãe",
            "Periféricos de entrada, saída e entrada/saída",
            "Unidades de medida e tipos de armazenamento"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Direito Constitucional: princípios e direitos",
          objective: "Dominar os princípios fundamentais da CF/88 e os direitos e garantias mais cobrados.",
          edital: ["Noções de Direito Constitucional e Administrativo"],
          focus: [
            "Princípios fundamentais da República (art. 1º)",
            "Direitos e garantias individuais (art. 5º)",
            "Direitos sociais, nacionais e deveres (arts. 6º a 12)"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 02
       --------------------------------------------------------- */
    {
      n: 2,
      start: "2026-11-30",
      sessions: {
        seg: {
          subject: "mat",
          title: "Divisão proporcional e regra de três",
          objective: "Dividir valores em partes proporcionais e montar regra de três simples sem errar a relação entre as grandezas.",
          edital: ["Divisão em partes proporcionais", "Regra de três simples"],
          focus: [
            "Partes diretamente e inversamente proporcionais",
            "Constante de proporcionalidade",
            "Regra de três simples: montagem e conferência da unidade"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Relevo, clima, solos e biomas",
          objective: "Relacionar relevo, clima, solos e vegetação às paisagens maranhenses.",
          edital: ["Aspectos físicos e naturais: relevo, clima, solos, vegetação, biomas e domínios de transição"],
          focus: [
            "Planaltos, baixadas e a depressão do Meio Norte",
            "Clima tropical e influência da Zona de Convergência Intertropical",
            "Cerrado, Amazônia, Caatinga e áreas de transição"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Denotação, conotação e sinonímia",
          objective: "Distinguir sentido literal e figurado e escolher sinônimos e antônimos adequados ao contexto.",
          edital: ["Denotação e conotação", "Sinonímia e antonímia"],
          focus: [
            "Sentido denotativo e conotativo",
            "Sinônimos, antônimos e contexto de uso",
            "Palavras que mudam de sentido conforme a frase"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Windows e gerenciamento de arquivos",
          objective: "Operar o ambiente Windows e organizar arquivos, pastas e permissões.",
          edital: ["Sistemas operacionais (ambiente Windows)", "Gerenciamento de arquivos e pastas"],
          focus: [
            "Área de trabalho, barra de tarefas e configurações",
            "Explorer, extensões e atalhos",
            "Copiar, mover, renomear, excluir e restaurar"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Direito Constitucional: Estado e Administração",
          objective: "Relacionar a organização do Estado aos princípios da Administração Pública (art. 37).",
          edital: ["Noções de Direito Constitucional e Administrativo"],
          focus: [
            "Separação de poderes e competências da União, Estados e Municípios",
            "Art. 37: legalidade, impessoalidade, moralidade, publicidade e eficiência",
            "Controle do Executivo pelo Legislativo e pelo Judiciário"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 03
       --------------------------------------------------------- */
    {
      n: 3,
      start: "2026-12-07",
      sessions: {
        seg: {
          subject: "mat",
          title: "Porcentagem, acréscimos e descontos",
          objective: "Resolver porcentagem, aumentos e descontos, inclusive variações sucessivas.",
          edital: ["Porcentagem", "Problemas com cálculos de porcentagem, acréscimos e descontos"],
          focus: [
            "Porcentagem como fração e como decimal",
            "Fator de multiplicação para aumento e desconto",
            "Variações sucessivas e variação percentual"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Hidrografia, litoral e ecossistemas costeiros",
          objective: "Conhecer as bacias hidrográficas, o litoral e os ecossistemas costeiros do Maranhão.",
          edital: ["Hidrografia e principais bacias hidrográficas", "Litoral maranhense, ecossistemas costeiros e recursos naturais"],
          focus: [
            "Bacias do Parnaíba, Itapecuru, Mearim, Pindaré e Gurupi",
            "Golfão Maranhense e ilhas",
            "Manguezais, restingas e recursos pesqueiros"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Ortografia e acentuação",
          objective: "Aplicar as regras de ortografia e acentuação gráfica nas questões de prova.",
          edital: ["Ortografia e acentuação"],
          focus: [
            "Regras de acentuação: oxítonas, paroxítonas e proparoxítonas",
            "Hífen e casos especiais",
            "Grafias frequentes e parônimos"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Softwares utilitários e nuvem",
          objective: "Reconhecer utilitários e serviços de armazenamento e compartilhamento em nuvem.",
          edital: ["Softwares utilitários", "Armazenamento e compartilhamento de arquivos em rede e na nuvem"],
          focus: [
            "Compactadores, leitores e ferramentas de sistema",
            "OneDrive, Google Drive e Dropbox",
            "Compartilhamento, permissões e backup"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Direito Administrativo: atos e procedimentos",
          objective: "Reconhecer os atos administrativos, seus elementos e os poderes da Administração.",
          edital: ["Noções de Direito Constitucional e Administrativo"],
          focus: [
            "Atos administrativos: elementos e presunção de legitimidade",
            "Poderes administrativos: polícia, autoridade e delegação",
            "Processo administrativo: fases, recursos e prazos"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 04
       --------------------------------------------------------- */
    {
      n: 4,
      start: "2026-12-14",
      sessions: {
        seg: {
          subject: "mat",
          title: "Números inteiros e racionais",
          objective: "Operar com inteiros e racionais e resolver expressões numéricas respeitando a ordem das operações.",
          edital: ["Números inteiros e racionais: operações", "Expressões numéricas"],
          focus: [
            "Regra de sinais na adição, subtração, multiplicação e divisão",
            "Frações, decimais e potenciação",
            "Ordem das operações e uso de parênteses"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "População, urbanização e rede urbana",
          objective: "Interpretar a distribuição da população e a rede urbana maranhense.",
          edital: ["População, dinâmica demográfica, migrações, urbanização e rede urbana"],
          focus: [
            "Densidade demográfica e distribuição pelo território",
            "Migrações e urbanização",
            "São Luís, Imperatriz e as cidades médias"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Crase",
          objective: "Decidir quando a crase é obrigatória, facultativa ou proibida.",
          edital: ["Emprego do sinal indicativo de crase"],
          focus: [
            "Crase antes de substantivo feminino",
            "Casos especiais: nomes de lugares, pronomes e expressões",
            "Teste prático: trocar por 'para a'"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Word: edição e formatação de textos",
          objective: "Formatar textos, tabelas e estilos no Word e no Google Docs.",
          edital: ["Ferramentas de produtividade: edição de textos (Microsoft Office e Google Workspace)"],
          focus: [
            "Formatação de fonte, parágrafo e página",
            "Estilos, sumário e revisão",
            "Tabelas, imagens e exportação em PDF"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Responsabilidade do servidor e improbidade",
          objective: "Entender deveres, proibições e a responsabilização do agente público.",
          edital: ["Noções de Direito Constitucional e Administrativo"],
          focus: [
            "Deveres e proibições do servidor (art. 37, §§)",
            "Improbidade administrativa e sanções",
            "Ações de improbidade e responsabilização civil"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 05
       --------------------------------------------------------- */
    {
      n: 5,
      start: "2026-12-21",
      sessions: {
        seg: {
          subject: "mat",
          title: "Múltiplos, divisores, MDC e MMC",
          objective: "Usar divisibilidade, MDC e MMC para resolver problemas de repartição, tempo e agrupamento.",
          edital: ["Múltiplos e divisores de números naturais", "Problemas com MDC e MMC"],
          focus: [
            "Critérios de divisibilidade",
            "Decomposição em fatores primos",
            "MDC e MMC em problemas de encontros e repartições"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Economia I: agropecuária, extrativismo e mineração",
          objective: "Entender as bases econômicas do Maranhão e as principais cadeias produtivas.",
          edital: ["Aspectos econômicos: agricultura, pecuária, extrativismo, indústria, mineração"],
          focus: [
            "Soja, arroz, milho e agricultura familiar",
            "Pecuária e extrativismo vegetal",
            "Mineração de Carajás e indústria de alumínio"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Pontuação",
          objective: "Usar vírgula, ponto e vírgula, dois-pontos e travessão conforme a estrutura do período.",
          edital: ["Pontuação"],
          focus: [
            "Vírgula em enumeração, aposto e vocativo",
            "Vírgula entre orações",
            "Pontuação e mudança de sentido"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Excel: planilhas e fórmulas",
          objective: "Usar fórmulas, referências e gráficos básicos em planilhas.",
          edital: ["Ferramentas de produtividade: planilhas (Microsoft Office e Google Workspace)"],
          focus: [
            "Células, linhas, colunas e intervalos",
            "Referências relativas, absolutas e mistas",
            "SOMA, MÉDIA, MÁXIMO, MÍNIMO, SE e CONT.SE"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "LGPD e proteção de dados",
          objective: "Aplicar a LGPD no atendimento e na rotina do órgão público.",
          edital: ["Noções de Direito Constitucional e Administrativo"],
          focus: [
            "Bases legais e princípios da LGPD",
            "Direitos do titular e dados sensíveis",
            "Segurança da informação e vazamento de dados"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 06
       --------------------------------------------------------- */
    {
      n: 6,
      start: "2026-12-28",
      sessions: {
        seg: {
          subject: "mat",
          title: "Frações e operações",
          objective: "Somar, subtrair, multiplicar e dividir frações, inclusive em problemas com partes de um todo.",
          edital: ["Frações e operações com frações"],
          focus: [
            "Frações equivalentes e simplificação",
            "Operações com denominadores iguais e diferentes",
            "Fração de uma quantidade e comparação de frações"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Economia II: logística, portos e turismo",
          objective: "Relacionar infraestrutura, logística e turismo à economia maranhense.",
          edital: ["Comércio, serviços, turismo, infraestrutura, portos e ferrovias"],
          focus: [
            "Porto de Itaqui e Ferrovia Carajás",
            "Rodovias e integração regional",
            "Turismo, comércio e serviços"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Pronomes",
          objective: "Empregar pronomes pessoais, demonstrativos, relativos e possessivos com correção.",
          edital: ["Pronomes"],
          focus: [
            "Pronomes pessoais e colocação pronominal",
            "Pronomes demonstrativos e possessivos",
            "Pronomes relativos e referência textual"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "PowerPoint e Google Workspace",
          objective: "Criar e editar apresentações e colaborar nas ferramentas do Google Workspace.",
          edital: ["Ferramentas de produtividade: apresentações (Microsoft Office e Google Workspace)"],
          focus: [
            "Slides, layouts e transições",
            "Apresentação e compartilhamento",
            "Docs, Sheets e Slides colaborativos"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "CTB: sistema e agentes de trânsito",
          objective: "Mapear o Sistema Nacional de Trânsito e os órgãos responsáveis.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Sistema Nacional de Trânsito e competências",
            "CONTRAN, SENATRAN e CETRAN: atribuições",
            "Papéis do agente, do condutor e do proprietário"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 07
       --------------------------------------------------------- */
    {
      n: 7,
      start: "2027-01-04",
      sessions: {
        seg: {
          subject: "mat",
          title: "Relações lógicas arbitrárias",
          objective: "Montar tabelas lógicas e deduzir conclusões a partir de relações dadas.",
          edital: ["Estrutura lógica de relações arbitrárias entre pessoas, lugares, objetos ou eventos", "Deduzir novas informações e avaliar condições"],
          focus: [
            "Leitura do enunciado e extração das pistas",
            "Tabela de possibilidades e eliminação",
            "Conclusão necessária × conclusão possível"
          ],
          questions: 15
        },
        ter: {
          subject: "ghm",
          title: "Meio ambiente e povos tradicionais",
          objective: "Relacionar conservação, conflitos ambientais e direitos de povos e comunidades tradicionais.",
          edital: ["Questões ambientais, conservação da biodiversidade e desenvolvimento sustentável", "Povos indígenas, comunidades quilombolas e populações tradicionais"],
          focus: [
            "Desmatamento e unidades de conservação",
            "Terras indígenas, quilombolas e populações tradicionais",
            "Desenvolvimento sustentável e conflitos socioambientais"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Concordância nominal e verbal",
          objective: "Fazer verbo e nome concordarem com o sujeito e o núcleo corretos.",
          edital: ["Concordância nominal e concordância verbal"],
          focus: [
            "Sujeito composto, partícula 'se' e expressões partitivas",
            "Concordância com 'haver' e 'existir'",
            "Concordância nominal: adjetivo, numeral e pronome"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Gmail e Outlook",
          objective: "Usar e-mail com organização, anexos, cópia oculta e busca eficiente.",
          edital: ["Correio eletrônico (Gmail e Outlook)"],
          focus: [
            "Caixa de entrada, marcadores e pastas",
            "Anexos, Cco e assinatura",
            "Filtros, busca e agenda"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Infrações: gravidade e pontuação",
          objective: "Classificar infrações por gravidade e calcular pontos e multas conforme o CTB.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Leves, médias, graves e gravíssimas",
            "Pontuação da CNH e acúmulo de pontos",
            "Valores de multa e agravantes"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 08
       --------------------------------------------------------- */
    {
      n: 8,
      start: "2027-01-11",
      sessions: {
        seg: {
          subject: "mat",
          title: "Raciocínio verbal e formação de conceitos",
          objective: "Reconhecer padrões verbais e classificar elementos por critérios explícitos.",
          edital: ["Raciocínio verbal, formação de conceitos e discriminação de elementos"],
          focus: [
            "Analogias e relações de sentido",
            "Categorias, atributos e inclusão/exclusão",
            "Palavras que mudam o sentido do enunciado"
          ],
          questions: 15
        },
        ter: {
          subject: "ghm",
          title: "Maranhão contemporâneo",
          objective: "Ler o Maranhão de hoje a partir de indicadores e debates atuais.",
          edital: ["Aspectos políticos, sociais, econômicos, ambientais e culturais do Maranhão na atualidade"],
          focus: [
            "Desigualdades regionais e indicadores sociais",
            "Emprego, renda e pobreza",
            "Cultura, política e debates ambientais"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Flexão nominal e verbal + vozes",
          objective: "Reconhecer flexões e transformar vozes verbais sem alterar o sentido.",
          edital: ["Flexão nominal e flexão verbal", "Vozes do verbo"],
          focus: [
            "Gênero, número e grau do substantivo e do adjetivo",
            "Tempos e modos verbais",
            "Voz ativa, passiva e reflexiva"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Reuniões virtuais",
          objective: "Conhecer recursos de Teams, Zoom e Google Meet.",
          edital: ["Ferramentas de reuniões virtuais (Microsoft Teams, Zoom e Google Meet)"],
          focus: [
            "Criar sala, convidar e agendar",
            "Compartilhar tela, chat e gravação",
            "Permissões e segurança da reunião"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Penalidades e medidas administrativas",
          objective: "Distinguir multa, suspensão, cassação e recolhimento da CNH.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Suspensão do direito de dirigir e prazos",
            "Cassação da CNH e recolhimento do documento",
            "Medidas administrativas: remoção e recolhimento de veículos"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 09
       --------------------------------------------------------- */
    {
      n: 9,
      start: "2027-01-18",
      sessions: {
        seg: {
          subject: "mat",
          title: "Raciocínio sequencial",
          objective: "Identificar a regra de construção de sequências numéricas e de figuras.",
          edital: ["Raciocínio sequencial"],
          focus: [
            "Diferenças, razões e alternâncias",
            "Sequências numéricas e figuras",
            "Generalização e próximo termo"
          ],
          questions: 15
        },
        ter: {
          subject: "ghm",
          title: "Povos originários, colonização e França Equinocial",
          objective: "Entender a presença indígena, a tentativa francesa e a ocupação portuguesa no Maranhão.",
          edital: ["Povos originários e colonização", "França Equinocial e ocupação portuguesa"],
          focus: [
            "Povos indígenas do território maranhense",
            "França Equinocial e a fundação de São Luís (1612)",
            "Retomada portuguesa e consequências"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Correlação de tempos e modos",
          objective: "Manter a coerência temporal entre as orações de um período.",
          edital: ["Correlação de tempos e modos verbais"],
          focus: [
            "Presente, pretérito e futuro",
            "Subjuntivo e condicionais",
            "Sequência lógica entre orações"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Redes: internet e intranet",
          objective: "Diferenciar internet, intranet e os conceitos básicos de redes.",
          edital: ["Redes de computadores: conceitos básicos de internet e intranet"],
          focus: [
            "LAN, WAN e protocolos",
            "IP, DNS e HTTP",
            "Internet, intranet e extranet"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Veículos, licenciamento e documentação",
          objective: "Cobrir licenciamento, transferência e obrigações do proprietário.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Licenciamento anual e CRLV",
            "Transferência, compra e venda de veículos",
            "Documentos e equipamentos obrigatórios"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 10
       --------------------------------------------------------- */
    {
      n: 10,
      start: "2027-01-25",
      sessions: {
        seg: {
          subject: "mat",
          title: "Orientação espacial e temporal",
          objective: "Resolver problemas de posição, deslocamento, calendário e ordem de eventos.",
          edital: ["Orientação espacial e temporal"],
          focus: [
            "Mapas simples, direções e deslocamentos",
            "Antes, depois e simultaneidade",
            "Calendário, prazos e contagem de dias"
          ],
          questions: 15
        },
        ter: {
          subject: "ghm",
          title: "São Luís colonial e escravidão",
          objective: "Relacionar a formação de São Luís à economia colonial e à escravidão indígena e africana.",
          edital: ["Fundação e formação de São Luís", "Economia e sociedade colonial", "Escravidão indígena e africana"],
          focus: [
            "Fundação e crescimento de São Luís",
            "Sociedade colonial e elites",
            "Escravidão indígena e africana; resistência"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Regência nominal e verbal",
          objective: "Usar preposições e complementos conforme a regência.",
          edital: ["Regência nominal e regência verbal"],
          focus: [
            "Verbos de regência dupla",
            "Nomes e preposições",
            "Mudança de sentido pela regência"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Navegadores e busca avançada",
          objective: "Usar navegadores, atalhos e operadores de busca.",
          edital: ["Navegadores de internet (Microsoft Edge, Mozilla Firefox e Google Chrome)", "Pesquisa e busca avançada na internet"],
          focus: [
            "Abas, favoritos, histórico e downloads",
            "Operadores de busca e filtros",
            "Segurança ao navegar"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Direção segura: álcool, drogas e fadiga",
          objective: "Relacionar fatores de risco às regras de tolerância zero e à direção defensiva.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Tolerância zero para álcool e drogas",
            "Fadiga, uso do celular e velocidade",
            "Direção defensiva: distância e antecipação"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 11
       --------------------------------------------------------- */
    {
      n: 11,
      start: "2027-02-01",
      sessions: {
        seg: {
          subject: "mat",
          title: "Dedução e validade de argumentos",
          objective: "Distinguir conclusão válida de conclusão apenas plausível.",
          edital: ["Compreensão do processo lógico que, a partir de hipóteses, conduz a conclusões determinadas"],
          focus: [
            "Premissas e conclusão",
            "Silogismos e contraexemplos",
            "Negação de proposições"
          ],
          questions: 15
        },
        ter: {
          subject: "ghm",
          title: "Algodão, Independência e província",
          objective: "Entender o ciclo do algodão e a adesão do Maranhão à Independência.",
          edital: ["Produção algodoeira e transformações econômicas", "Independência e formação da província"],
          focus: [
            "Ciclo do algodão e elites locais",
            "Adesão do Maranhão à Independência (1823)",
            "Formação da província e transformações"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Morfossintaxe",
          objective: "Relacionar classes de palavras e funções sintáticas.",
          edital: ["Morfossintaxe"],
          focus: [
            "Sujeito, predicado, objeto e adjunto",
            "Classes de palavras e funções",
            "Análise de períodos"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Segurança: ameaças digitais",
          objective: "Reconhecer golpes e ameaças comuns no ambiente digital.",
          edital: ["Ameaças digitais, vírus, malware, phishing e engenharia social"],
          focus: [
            "Vírus, malware e ransomware",
            "Phishing e engenharia social",
            "Sinais de golpe e boas práticas"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Sinalização e projeto viário",
          objective: "Interpretar sinalização vertical, horizontal e dispositivos de segurança.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Placas de advertência, regulamentação e indicação",
            "Sinalização horizontal e semáforos",
            "Faixas de pedestres, cruzamentos e obras"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 12
       --------------------------------------------------------- */
    {
      n: 12,
      start: "2027-02-08",
      sessions: {
        seg: {
          subject: "mat",
          title: "Estatística: média, mediana e moda",
          objective: "Calcular e interpretar as medidas de tendência central em listas e tabelas.",
          edital: ["Medidas de tendência central: moda, mediana, média aritmética simples e ponderada"],
          focus: [
            "Média simples e ponderada",
            "Mediana com número par e ímpar de dados",
            "Moda e escolha da medida mais adequada"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Balaiada",
          objective: "Explicar a Balaiada em contexto, causas, personagens e consequências.",
          edital: ["Balaiada: contexto, causas, principais personagens, desenvolvimento e consequências"],
          focus: [
            "Crise social e econômica no Maranhão",
            "Cabanos, Balaio e lideranças",
            "Repressão e consequências"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Formação de palavras",
          objective: "Reconhecer radicais, afixos e processos de formação de palavras.",
          edital: ["Elementos estruturais e processos de formação de palavras"],
          focus: [
            "Derivação e composição",
            "Prefixos, sufixos e parassíntese",
            "Família lexical e sentido"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Segurança: proteção e backup",
          objective: "Aplicar mecanismos de proteção, senhas fortes e backup.",
          edital: ["Antivírus, firewall, senhas seguras, autenticação multifator e procedimentos de backup"],
          focus: [
            "Antivírus e firewall",
            "Senhas fortes e autenticação multifator",
            "Backup 3-2-1 e restauração"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Educação para o trânsito e segurança viária",
          objective: "Entender campanhas, projetos educativos e a cultura de segurança no trânsito.",
          edital: ["Legislação e Educação para o Trânsito"],
          focus: [
            "Educação para o trânsito: objetivos e públicos",
            "Campanhas e projetos do CTB e da CONTRAN",
            "Comportamento de pedestres, ciclistas e motociclistas"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 13
       --------------------------------------------------------- */
    {
      n: 13,
      start: "2027-02-15",
      sessions: {
        seg: {
          subject: "mat",
          title: "Estatística: dispersão",
          objective: "Calcular e interpretar amplitude, desvio médio, variância e desvio padrão.",
          edital: ["Medidas de dispersão: desvio médio, amplitude, variância, desvio padrão"],
          focus: [
            "Amplitude e desvio médio",
            "Variância populacional e amostral",
            "Desvio padrão e interpretação"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Primeira República e século XX",
          objective: "Acompanhar as transformações políticas e econômicas do Maranhão republicano.",
          edital: ["Maranhão na Primeira República", "Transformações econômicas, políticas e sociais no século XX"],
          focus: [
            "Oligarquias e política republicana",
            "Economia e sociedade",
            "Industrialização e urbanização"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Coordenação, subordinação e conectivos",
          objective: "Classificar orações e escolher o conectivo que preserva o sentido.",
          edital: ["Coordenação e subordinação", "Conectivos"],
          focus: [
            "Orações coordenadas",
            "Orações subordinadas",
            "Conjunções e valor semântico"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "IA generativa",
          objective: "Entender usos e limites da IA generativa no trabalho administrativo.",
          edital: ["Inteligência artificial generativa e aplicações (Copilot e Gemini)", "Uso responsável e proteção de informações"],
          focus: [
            "O que é IA generativa e como usar prompts",
            "Copilot e Gemini na produtividade",
            "Verificação, privacidade e uso responsável"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Atendimento ao público: princípios e técnicas",
          objective: "Aplicar acolhimento, escuta ativa e resolução de solicitações.",
          edital: ["Atendimento ao Público e Comunicação Institucional"],
          focus: [
            "Acolhimento, empatia e clareza na informação",
            "Escuta ativa e lidando com o usuário irritado",
            "Registro e encaminhamento de demandas"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 14
       --------------------------------------------------------- */
    {
      n: 14,
      start: "2027-02-22",
      sessions: {
        seg: {
          subject: "mat",
          title: "Gráficos e tabelas",
          objective: "Extrair dados e conclusões de tabelas, histogramas, gráficos de setores e infográficos.",
          edital: ["Leitura e interpretação de gráficos (histogramas, setores, infográficos) e tabelas"],
          focus: [
            "Escalas, eixos e unidades",
            "Histogramas e gráficos de setores",
            "Armadilhas de leitura e comparação"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Grandes projetos e infraestrutura",
          objective: "Entender os grandes projetos e seus impactos no território maranhense.",
          edital: ["Industrialização, urbanização, grandes projetos, mineração e infraestrutura"],
          focus: [
            "Carajás, Alumar e Porto de Itaqui",
            "Ferrovias, rodovias e integração",
            "Impactos sociais e ambientais"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Figuras de linguagem e intertextualidade",
          objective: "Identificar figuras de linguagem e relações entre textos.",
          edital: ["Figuras de linguagem", "Intertextualidade"],
          focus: [
            "Metáfora, metonímia, ironia e hipérbole",
            "Intertextualidade e paródia",
            "Efeitos de sentido"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "LGPD",
          objective: "Conhecer conceitos e obrigações básicas da Lei Geral de Proteção de Dados.",
          edital: ["Lei Geral de Proteção de Dados Pessoais (LGPD)"],
          focus: [
            "Dados pessoais e dados sensíveis",
            "Bases legais e princípios",
            "Direitos do titular e ANPD"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Comunicação institucional e canais oficiais",
          objective: "Escrever respostas oficiais e usar canais institucionais com correção.",
          edital: ["Atendimento ao Público e Comunicação Institucional"],
          focus: [
            "Redação oficial aplicada a respostas e ofícios",
            "Redes sociais e canais digitais do órgão",
            "Comunicação de crises e imparcialidade"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 15
       --------------------------------------------------------- */
    {
      n: 15,
      start: "2027-03-01",
      sessions: {
        seg: {
          subject: "mat",
          title: "Problemas integrados",
          objective: "Resolver problemas que combinam proporção, porcentagem, estatística e lógica.",
          edital: ["Revisão integrada dos tópicos de Matemática e Raciocínio Lógico"],
          focus: [
            "Identificar o tema da questão",
            "Escolher o caminho mais curto",
            "Conferir unidades e ordem de grandeza"
          ],
          questions: 25
        },
        ter: {
          subject: "ghm",
          title: "Redemocratização e Maranhão contemporâneo",
          objective: "Relacionar redemocratização, política e sociedade no Maranhão recente.",
          edital: ["Maranhão contemporâneo e processo de redemocratização"],
          focus: [
            "Transição democrática",
            "Constituição estadual e política",
            "Movimentos sociais e eleições"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Discurso e contexto histórico",
          objective: "Transformar discursos e situar o texto no contexto histórico.",
          edital: ["Discurso direto, indireto e indireto livre", "Relação do texto com seu contexto histórico"],
          focus: [
            "Discurso direto, indireto e indireto livre",
            "Verbos de elocução",
            "Contexto histórico e anacronismo"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Governo digital e interoperabilidade",
          objective: "Entender documentos eletrônicos, assinaturas e interoperabilidade na Administração Pública.",
          edital: ["Transformação digital: governo digital, processos e documentos eletrônicos", "Assinaturas eletrônicas e interoperabilidade entre sistemas"],
          focus: [
            "Processo eletrônico e documento digital",
            "Assinatura eletrônica e assinatura digital",
            "gov.br, transparência e interoperabilidade"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Conflitos, reclamações e ouvidoria",
          objective: "Conduzir reclamações e recursos com ética e registro adequado.",
          edital: ["Atendimento ao Público e Comunicação Institucional"],
          focus: [
            "Classificação de reclamações e elogios",
            "Ouvidoria, SAC e encaminhamentos",
            "Ética do atendente e confidencialidade"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 16
       --------------------------------------------------------- */
    {
      n: 16,
      start: "2027-03-08",
      sessions: {
        seg: {
          subject: "mat",
          title: "Simulado de Matemática e RL",
          objective: "Medir o desempenho em 20 questões no ritmo da prova.",
          edital: ["Simulado de Matemática e Raciocínio Lógico"],
          focus: [
            "20 questões em 40 minutos",
            "Correção imediata",
            "Registro dos erros por tema"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Cultura, patrimônio e manifestações",
          objective: "Reconhecer as manifestações culturais e o patrimônio maranhense.",
          edital: ["Cultura, patrimônio histórico e manifestações culturais", "Bumba meu boi, Tambor de Crioula, Tambor de Mina, reggae", "Literatura, personalidades e patrimônio material e imaterial"],
          focus: [
            "Bumba meu boi, Tambor de Crioula e Tambor de Mina",
            "Reggae e manifestações populares",
            "Literatura, personalidades e patrimônio"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Redação oficial e reescrita",
          objective: "Reescrever frases e períodos sem alterar o sentido e aplicar a redação oficial.",
          edital: ["Redação Oficial", "Confronto e reconhecimento de frases corretas e incorretas", "Organização, reorganização, equivalência e transformação de estruturas"],
          focus: [
            "Clareza, concisão e impessoalidade",
            "Reescrita e equivalência de sentido",
            "Padrão ofício e transformação de estruturas"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Simulado de Informática",
          objective: "Medir o desempenho em 20 questões no ritmo da prova.",
          edital: ["Simulado de Noções de Informática"],
          focus: [
            "20 questões em 40 minutos",
            "Correção imediata",
            "Registro dos erros por tema"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Administração Pública: organização e transparência",
          objective: "Reconhecer a estrutura da administração e os instrumentos de transparência.",
          edital: ["Noções de Administração Pública e Gestão de Documentos"],
          focus: [
            "Administração direta e indireta",
            "LAI: acesso à informação e prazos",
            "Planejamento, orçamento e avaliação de serviços"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 17
       --------------------------------------------------------- */
    {
      n: 17,
      start: "2027-03-15",
      sessions: {
        seg: {
          subject: "mat",
          title: "Revisão dirigida: erros em Matemática",
          objective: "Refazer as questões erradas e fechar lacunas de Matemática e RL.",
          edital: ["Revisão dos tópicos com maior erro"],
          focus: [
            "Revisar os 3 temas com menor acerto",
            "Refazer 10 questões erradas",
            "Explicar a resolução em voz alta"
          ],
          questions: 15
        },
        ter: {
          subject: "ghm",
          title: "Revisão de Geografia do Maranhão",
          objective: "Fixar mapas, clima, economia e população do estado.",
          edital: ["Revisão de Geografia do Maranhão"],
          focus: [
            "Mapa mental do território",
            "Clima, biomas e bacias",
            "Economia e população"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Revisão de interpretação e gramática",
          objective: "Refazer questões erradas e fechar lacunas de Português.",
          edital: ["Revisão dos tópicos com maior erro"],
          focus: [
            "Interpretação de textos",
            "Pontuação e concordância",
            "Refazer 15 questões erradas"
          ],
          questions: 15
        },
        qui: {
          subject: "inf",
          title: "Revisão dirigida: erros em Informática",
          objective: "Refazer as questões erradas e fechar lacunas de Informática.",
          edital: ["Revisão dos tópicos com maior erro"],
          focus: [
            "Excel, segurança e LGPD",
            "Refazer 15 questões erradas",
            "Revisar atalhos e conceitos"
          ],
          questions: 15
        },
        sex: {
          subject: "esp",
          title: "Gestão de documentos, arquivo e protocolo",
          objective: "Classificar, protocolar e arquivar documentos conforme as normas.",
          edital: ["Noções de Administração Pública e Gestão de Documentos"],
          focus: [
            "Protocolo: recebimento, distribuição e tramitação",
            "Classificação e prazos de guarda",
            "Prontuários, registros e digitalização"
          ],
          questions: 20
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 18
       --------------------------------------------------------- */
    {
      n: 18,
      start: "2027-03-22",
      sessions: {
        seg: {
          subject: "mat",
          title: "Segundo simulado de Matemática",
          objective: "Confirmar a evolução e ajustar o ritmo de prova.",
          edital: ["Simulado de Matemática e Raciocínio Lógico"],
          focus: [
            "20 questões em 40 minutos",
            "Comparar com o primeiro simulado",
            "Revisar os erros restantes"
          ],
          questions: 20
        },
        ter: {
          subject: "ghm",
          title: "Revisão de História e simulado",
          objective: "Fixar a linha do tempo e os grandes períodos da história maranhense.",
          edital: ["Revisão de História do Maranhão", "Simulado de Geografia e História do Maranhão"],
          focus: [
            "Linha do tempo: colônia, império, república",
            "Balaiada e grandes projetos",
            "20 questões e correção"
          ],
          questions: 20
        },
        qua: {
          subject: "por",
          title: "Simulado de Português",
          objective: "Medir o desempenho em 20 questões no ritmo da prova.",
          edital: ["Simulado de Língua Portuguesa"],
          focus: [
            "20 questões em 40 minutos",
            "Correção imediata",
            "Erros por tema"
          ],
          questions: 20
        },
        qui: {
          subject: "inf",
          title: "Segundo simulado de Informática",
          objective: "Confirmar a evolução e ajustar o ritmo de prova.",
          edital: ["Simulado de Noções de Informática"],
          focus: [
            "20 questões em 40 minutos",
            "Comparar com o primeiro simulado",
            "Revisar os erros restantes"
          ],
          questions: 20
        },
        sex: {
          subject: "esp",
          title: "Revisão: Direito e Legislação de Trânsito",
          objective: "Refazer questões erradas dos blocos de Direito e de Trânsito.",
          edital: ["Revisão de Direito e Legislação de Trânsito"],
          focus: [
            "Refazer as questões erradas dos temas de Direito",
            "Infrações, penalidades e sinalização",
            "15 questões mistas com correção"
          ],
          questions: 15
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 19
       --------------------------------------------------------- */
    {
      n: 19,
      start: "2027-03-29",
      sessions: {
        seg: {
          subject: "mat",
          title: "Reta final: fórmulas e pegadinhas",
          objective: "Revisar fórmulas, conceitos e pegadinhas em uma passada rápida.",
          edital: ["Revisão final de Matemática e Raciocínio Lógico"],
          focus: [
            "Formulário de bolso",
            "10 questões mistas",
            "Revisar anotações de erro"
          ],
          questions: 10
        },
        ter: {
          subject: "ghm",
          title: "Reta final: mapas e linha do tempo",
          objective: "Revisar os pontos mais cobrados de Geografia e História do Maranhão.",
          edital: ["Revisão final de Geografia e História do Maranhão"],
          focus: [
            "Mapas e regionalização",
            "Datas-chave e personagens",
            "10 questões mistas"
          ],
          questions: 10
        },
        qua: {
          subject: "por",
          title: "Reta final: gramática e interpretação",
          objective: "Revisar os pontos mais cobrados de Língua Portuguesa.",
          edital: ["Revisão final de Língua Portuguesa"],
          focus: [
            "Interpretação e reescrita",
            "Crase, pontuação e concordância",
            "10 questões mistas"
          ],
          questions: 10
        },
        qui: {
          subject: "inf",
          title: "Reta final: atalhos e conceitos",
          objective: "Revisar atalhos, conceitos e pegadinhas de Informática.",
          edital: ["Revisão final de Noções de Informática"],
          focus: [
            "Excel, segurança e LGPD",
            "Governo digital e IA",
            "10 questões mistas"
          ],
          questions: 10
        },
        sex: {
          subject: "esp",
          title: "Simulado completo: Específicos do DETRAN",
          objective: "Simular a prova de Específicos com 30 questões e cronômetro.",
          edital: ["Simulado de Conhecimentos Específicos"],
          focus: [
            "30 questões em 60 minutos",
            "Correção comentada por bloco",
            "Mapear os 3 temas mais fracos"
          ],
          questions: 30
        }
      }
    },

    /* ---------------------------------------------------------
       SEMANA 20 — semana da prova do DETRAN (05/04 a 09/04)
       --------------------------------------------------------- */
    {
      n: 20,
      start: "2027-04-05",
      sessions: {
        seg: {
          subject: "mat",
          title: "Semana da prova: Matemática",
          objective: "Passada final nos erros recorrentes de Matemática e RL.",
          edital: ["Revisão final de Matemática e Raciocínio Lógico"],
          focus: [
            "Fórmulas e pegadinhas de bolso",
            "10 questões mistas",
            "Revisar o caderno de erros"
          ],
          questions: 10
        },
        ter: {
          subject: "ghm",
          title: "Semana da prova: Maranhão",
          objective: "Passada final em mapas, história e indicadores do Maranhão.",
          edital: ["Revisão final de Geografia e História do Maranhão"],
          focus: [
            "Mapa mental do estado",
            "Datas e personagens-chave",
            "10 questões mistas"
          ],
          questions: 10
        },
        qua: {
          subject: "por",
          title: "Semana da prova: Português",
          objective: "Passada final em interpretação, gramática e redação oficial.",
          edital: ["Revisão final de Língua Portuguesa"],
          focus: [
            "Interpretação e reescrita",
            "Crase, pontuação e concordância",
            "10 questões mistas"
          ],
          questions: 10
        },
        qui: {
          subject: "inf",
          title: "Semana da prova: Informática",
          objective: "Passada final em atalhos, segurança, LGPD e governo digital.",
          edital: ["Revisão final de Noções de Informática"],
          focus: [
            "Windows, Office e atalhos",
            "Segurança, LGPD e nuvem",
            "10 questões mistas"
          ],
          questions: 10
        },
        sex: {
          subject: "esp",
          title: "Véspera: estratégia e logística da prova",
          objective: "Fechar o plano com revisão leve, estratégia de prova e logística.",
          edital: ["Revisão final de Conhecimentos Específicos"],
          focus: [
            "Só erros e notas de bolso",
            "Estratégia: ordem, tempo e marcador",
            "Documentos, local e horário da prova"
          ],
          questions: 10
        }
      }
    }
  ],

  /* Conteúdo das Específicas do CNU (04/04/2027) — só consulta */
  referenciaCNU: [
    "Pesquisa científica e pesquisa social",
    "Etapas da pesquisa",
    "Ética na pesquisa e trabalho de campo",
    "Questionários e formulários",
    "Entrevistas e técnicas de coleta",
    "Conferência e consistência de dados",
    "População, amostra, variável e dados",
    "Frequência, porcentagem e medidas centrais",
    "Taxas, proporções e índices",
    "Tabelas, gráficos e apresentação",
    "Informática aplicada: texto e planilha",
    "Planilhas, gráficos e segurança",
    "Indicadores: conceito e tipos",
    "Indicadores de população, trabalho, renda e saúde",
    "Realidade socioeconômica do Maranhão I",
    "Realidade socioeconômica do Maranhão II",
    "Revisão de fundamentos e coleta",
    "Revisão de estatística e indicadores",
    "Reta final de Conhecimentos Específicos"
  ],

  /* Feriados e datas especiais que podem afetar a semana */
  holidays: {
    "2026-12-25": { nome: "Natal", nota: "Feriado. Se não estudar, faça a sessão de sexta no sábado ou na segunda seguinte, sem dobrar o dia." },
    "2027-01-01": { nome: "Ano Novo", nota: "Feriado. Retome na segunda com a sessão da semana 07." },
    "2027-03-02": { nome: "Carnaval", nota: "Ponto facultativo. Se houver folga, adiante a sessão de terça para quarta ou quinta." },
    "2027-03-26": { nome: "Sexta-feira Santa", nota: "Feriado. Faça a sessão de sexta no sábado ou na segunda seguinte." },
    "2027-04-04": { nome: "Prova do CNU — Técnico em Pesquisa", nota: "Domingo. O plano fecha a reta final na sexta 02/04." },
    "2027-04-11": { nome: "Prova do DETRAN — Assistente de Trânsito", nota: "Domingo. O plano termina na sexta 09/04, na véspera." }
  },

  /* Frases reais, com fonte. A frase do dia muda a cada dia. */
  quotes: [
    { text: "Não há vento favorável para quem não sabe a que porto se dirige.", author: "Sêneca", source: "Cartas a Lucílio, 71" },
    { text: "Dividir cada uma das dificuldades que examinei em tantas parcelas quantas fossem possíveis e necessárias para melhor resolvê-las.", author: "René Descartes", source: "Discurso do Método, Parte II" },
    { text: "Ao amanhecer, quando tiveres dificuldade em levantar, pensa: desperto para realizar o trabalho de um ser humano.", author: "Marco Aurélio", source: "Meditações, V, 1" },
    { text: "Nenhuma grande coisa é criada de repente, como não se cria um cacho de uvas ou um figo.", author: "Epicteto", source: "Discursos, I, 15" },
    { text: "A atenção é a forma mais rara e mais pura de generosidade.", author: "Simone Weil", source: "Carta a Joë Bousquet, 1942" },
    { text: "Ler torna o homem completo; discutir, pronto; escrever, exato.", author: "Francis Bacon", source: "Ensaios, Dos Estudos" },
    { text: "Quem tem um porquê para viver suporta quase qualquer como.", author: "Friedrich Nietzsche", source: "Crepúsculo dos Ídolos, Máximas e Flechas, 12" },
    { text: "Viva as perguntas agora. Talvez você viva, aos poucos, sem perceber, até um dia distante, a resposta.", author: "Rainer Maria Rilke", source: "Cartas a um Jovem Poeta" },
    { text: "O que a vida quer da gente é coragem.", author: "Guimarães Rosa", source: "Grande Sertão: Veredas" },
    { text: "Se vi mais longe, foi por estar de pé sobre ombros de gigantes.", author: "Isaac Newton", source: "Carta a Robert Hooke, 1675" },
    { text: "O gênio é um por cento de inspiração e noventa e nove por cento de transpiração.", author: "Thomas Edison", source: "Harper's Monthly, 1932" },
    { text: "A invencibilidade está na defesa; a possibilidade de vitória, no ataque.", author: "Sun Tzu", source: "A Arte da Guerra" },
    { text: "Apressa-te a viver bem e pensa que cada dia é, por si só, uma vida.", author: "Sêneca", source: "Cartas a Lucílio, 101" },
    { text: "Você não se eleva ao nível dos seus objetivos; você cai ao nível dos seus sistemas.", author: "James Clear", source: "Hábitos Atômicos" },
    { text: "A perfeição é alcançada não quando não há mais nada a acrescentar, mas quando não há mais nada a retirar.", author: "Antoine de Saint-Exupéry", source: "Terra dos Homens" },
    { text: "Uma viagem de mil milhas começa com um único passo.", author: "Lao-Tsé", source: "Tao Te Ching, capítulo 64" },
    { text: "Ninguém entra duas vezes no mesmo rio.", author: "Heráclito", source: "Fragmento 91" },
    { text: "No meio do inverno, aprendi finalmente que havia em mim um verão invencível.", author: "Albert Camus", source: "Retour à Tipasa" },
    { text: "O hábito é a enorme roda dentada da sociedade, o seu mais precioso agente de conservação.", author: "William James", source: "Princípios de Psicologia" },
    { text: "A vida não examinada não vale a pena ser vivida.", author: "Sócrates", source: "Apologia de Sócrates, 38a" },
    { text: "Sapere aude! Tem coragem de fazer uso do teu próprio entendimento.", author: "Immanuel Kant", source: "O que é o Iluminismo?" },
    { text: "Nada de grande foi jamais realizado sem entusiasmo.", author: "Ralph Waldo Emerson", source: "Ensaios, Círculos" },
    { text: "Nós nos tornamos justos praticando atos justos, temperantes praticando atos temperantes, corajosos praticando atos corajosos.", author: "Aristóteles", source: "Ética a Nicômaco, II, 1" },
    { text: "Tudo vale a pena se a alma não é pequena.", author: "Fernando Pessoa", source: "Mensagem" },
    { text: "A melhor maneira de prever o futuro é inventá-lo.", author: "Alan Kay", source: "Atribuída a Alan Kay" },
    { text: "Preste atenção. Fique maravilhado. Conte a respeito.", author: "Mary Oliver", source: "Sometimes" },
    { text: "O primeiro princípio é que você não deve se enganar, e você é a pessoa mais fácil de enganar.", author: "Richard Feynman", source: "Cargo Cult Science, 1974" },
    { text: "Em algum lugar, algo incrível está esperando para ser conhecido.", author: "Carl Sagan", source: "Cosmos" },
    { text: "Entusiasmo é comum. A perseverança é rara.", author: "Angela Duckworth", source: "Grit" },
    { text: "A clareza sobre o que importa traz clareza sobre o que não importa.", author: "Cal Newport", source: "Deep Work" },
    { text: "A educação não transforma o mundo. A educação muda as pessoas. Pessoas transformam o mundo.", author: "Paulo Freire", source: "Atribuída a Paulo Freire" },
    { text: "Quando não podemos mudar uma situação, o desafio é mudar a nós mesmos.", author: "Viktor Frankl", source: "Em Busca de Sentido" }
  ]
};
