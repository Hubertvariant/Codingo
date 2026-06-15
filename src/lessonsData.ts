/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LearningTrack, ExerciseType } from './types';

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'python',
    title: 'Python Básica',
    icon: '🐍',
    description: 'Aprenda Python, a linguagem mais popular para Ciência de Dados e IA, de forma leve e divertida.',
    levels: [
      {
        id: 'py_lvl_1',
        title: 'Nível 1: Introdução & Variáveis',
        description: 'Fundamentos de Python, exibição de dados e armazenamento de informações.',
        lessons: [
          {
            id: 'py_les_1_1',
            levelId: 'py_lvl_1',
            title: 'Olá, Mundo Python!',
            description: 'Sua primeira linha de código e a função print().',
            xpReward: 15,
            gemReward: 10,
            exercises: [
              {
                id: 'py_ex_1_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Como exibimos uma mensagem na tela em Python?',
                options: [
                  'print("Olá, Mundo")',
                  'console.log("Olá, Mundo")',
                  'echo "Olá, Mundo"',
                  'system.out.print("Olá, Mundo")'
                ],
                correctAnswer: 'print("Olá, Mundo")',
                explanation: 'A função `print()` é usada em Python para enviar mensagens para a saída padrão (sua tela!).'
              },
              {
                id: 'py_ex_1_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Complete o código para exibir a mensagem "Python é demais":',
                code: '____("Python é demais")',
                options: ['print', 'show', 'print_line', 'display'],
                correctAnswer: 'print',
                explanation: 'Usamos o comando em caixa baixa `print` sem maiúsculas!'
              },
              {
                id: 'py_ex_1_1_3',
                type: ExerciseType.PAIR_MATCHING,
                question: 'Combine os termos correspondentes:',
                pairs: [
                  { id: 'p1', left: 'print()', right: 'Exibir mensagem na tela' },
                  { id: 'p2', left: '"Texto"', right: 'Uma string (cadeia de caracteres)' },
                  { id: 'p3', left: '# Comentário', right: 'Ignorado pelo Python (para devs)' },
                  { id: 'p4', left: '🐍', right: 'Símbolo do Python' }
                ],
                correctAnswer: '',
                explanation: 'Comentários começam com # e strings são marcadas por aspas simples ou duplas!'
              },
              {
                id: 'py_ex_1_1_4',
                type: ExerciseType.TRUE_FALSE,
                question: 'Python é uma linguagem case-sensitive (diferencia PRINT de print).',
                options: ['Verdadeiro', 'Falso'],
                correctAnswer: 'Verdadeiro',
                explanation: 'Sim! Em Python, chamar `PRINT()` causará um erro de nome, pois o correto é `print()`.'
              }
            ]
          },
          {
            id: 'py_les_1_2',
            levelId: 'py_lvl_1',
            title: 'Guardando Dados em Variáveis',
            description: 'Como usar caixas de armazenamento de dados chamadas variáveis.',
            xpReward: 20,
            gemReward: 12,
            exercises: [
              {
                id: 'py_ex_1_2_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual é a forma correta de declarar uma variável em Python?',
                options: [
                  'var idade = 25',
                  'idade = 25',
                  'let idade = 25',
                  'int idade = 25'
                ],
                correctAnswer: 'idade = 25',
                explanation: 'Em Python, não necessitamos de palavras-chave como `var` ou `let`. Basta dar um nome e usar o sinal `=` de atribuição.'
              },
              {
                id: 'py_ex_1_2_2',
                type: ExerciseType.CODE_ORDER,
                question: 'Ordene as linhas abaixo para criar uma variável de preço e exibir um texto com ela:',
                options: [
                  'preco = 49.90',
                  'print("Preço:")',
                  'print(preco)'
                ],
                correctAnswer: ['preco = 49.90', 'print("Preço:")', 'print(preco)'],
                explanation: 'Primeiro criamos a variável, depois exibimos seu rótulo e por fim imprimimos seu valor!'
              },
              {
                id: 'py_ex_1_2_3',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Complete a variável de texto nome:',
                code: 'nome = ____Codingo____\nprint(nome)',
                options: ['"Codingo"', 'Codingo', 'let Codingo', 'str(Codingo)'],
                correctAnswer: '"Codingo"',
                explanation: 'Textos (strings) precisam obrigatoriamente estar envolvidos em aspas!'
              }
            ]
          }
        ]
      },
      {
        id: 'py_lvl_2',
        title: 'Nível 2: Tomando Decisões (lf & Else)',
        description: 'Controle o fluxo do seu código usando estruturas condicionais.',
        lessons: [
          {
            id: 'py_les_2_1',
            levelId: 'py_lvl_2',
            title: 'O Comando if',
            description: 'Executando código apenas sob certas condições.',
            xpReward: 20,
            gemReward: 15,
            exercises: [
              {
                id: 'py_ex_2_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual caractere indica o início de um bloco de código recuado (identação) após um if?',
                options: [
                  ': (dois pontos)',
                  '{ (chave aberta)',
                  '; (ponto e vírgula)',
                  '-> (seta)'
                ],
                correctAnswer: ': (dois pontos)',
                explanation: 'Em Python, usamos `:` ao final do if e recuamos as linhas seguintes para definir o bloco!'
              },
              {
                id: 'py_ex_2_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Complete a lógica: se nota for maior ou igual a 7, aprova:',
                code: 'nota = 8\nif nota ____ 7:\n    print("Aprovado!")',
                options: ['>=', '==', '<=', '>'],
                correctAnswer: '>=',
                explanation: 'O operador `>=` significa maior ou igual a.'
              },
              {
                id: 'py_ex_2_1_3',
                type: ExerciseType.TRUE_FALSE,
                question: 'Em Python, recuos (espaços no início da linha) são meramente cosméticos e não afetam o programa.',
                options: ['Verdadeiro', 'Falso'],
                correctAnswer: 'Falso',
                explanation: 'Falso! Python exige indentação estrita (geralmente 4 espaços). Um recuo errado causa IndentationError.'
              }
            ]
          },
          {
            id: 'py_les_2_2',
            levelId: 'py_lvl_2',
            title: 'Caminho Alternativo: else e elif',
            description: 'Criando saídas completas para testes de falso ou múltiplos testes.',
            xpReward: 25,
            gemReward: 15,
            exercises: [
              {
                id: 'py_ex_2_2_1',
                type: ExerciseType.CODE_ORDER,
                question: 'Ordene o fluxo condicional completo abaixo:',
                options: [
                  'if idade >= 18:',
                  '    print("Maior de idade")',
                  'else:',
                  '    print("Menor de idade")'
                ],
                correctAnswer: ['if idade >= 18:', '    print("Maior de idade")', 'else:', '    print("Menor de idade")'],
                explanation: 'A estrutura clássica inicia no if com a condição, seu bloco indented e fecha com else!'
              },
              {
                id: 'py_ex_2_2_2',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual palavra-chave é usada em Python quando queremos testar uma segunda condição se o primeiro if falhar?',
                options: [
                  'elif',
                  'else if',
                  'elseif',
                  'switch'
                ],
                correctAnswer: 'elif',
                explanation: 'Python condensa "else if" em uma única e charmosa palavra-chave: `elif`!'
              }
            ]
          }
        ]
      },
      {
        id: 'py_lvl_3',
        title: 'Nível 3: Listas & Estruturas de Dados',
        description: 'Armazene e organize coleções de informações de uma só vez.',
        lessons: [
          {
            id: 'py_les_3_1',
            levelId: 'py_lvl_3',
            title: 'Sua Primeira Lista',
            description: 'Criando listas e pegando elementos pelos índices.',
            xpReward: 25,
            gemReward: 15,
            exercises: [
              {
                id: 'py_ex_3_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual elemento é impresso por: frutas = ["uva", "banana", "maçã"]\nprint(frutas[0])',
                options: [
                  'uva',
                  'banana',
                  'maçã',
                  'Erro! Não existe índice 0.'
                ],
                correctAnswer: 'uva',
                explanation: 'Em programação, a contagem quase sempre começa em zero! O primeiro elemento de uma lista está no índice 0.'
              },
              {
                id: 'py_ex_3_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Complete o código para adicionar "cereja" à lista de compras:',
                code: 'minha_lista = ["pão", "leite"]\nminha_lista.____("cereja")',
                options: ['append', 'add', 'push', 'insert'],
                correctAnswer: 'append',
                explanation: 'O método `.append()` adiciona um item ao final de uma lista em Python.'
              },
              {
                id: 'py_ex_3_1_3',
                type: ExerciseType.PAIR_MATCHING,
                question: 'Match de funções de listas em Python:',
                pairs: [
                  { id: 'lp1', left: 'lista.append(x)', right: 'Adiciona x ao final' },
                  { id: 'lp2', left: 'len(lista)', right: 'Retorna a quantidade de itens' },
                  { id: 'lp3', left: 'lista.pop()', right: 'Remove o último item' },
                  { id: 'lp4', left: 'lista[0]', right: 'Acessa o primeiro item' }
                ],
                correctAnswer: '',
                explanation: 'Funções nativas como `len()` e métodos de lista como `.append()` tornam a manipulação de dados em Python super eficiente!'
              }
            ]
          }
        ]
      },
      {
        id: 'py_lvl_4',
        title: 'Nível 4: Repetições (Loops)',
        description: 'Deixe o computador fazer tarefas repetitivas automaticamente.',
        lessons: [
          {
            id: 'py_les_4_1',
            levelId: 'py_lvl_4',
            title: 'O Comando For',
            description: 'Percorrendo sequências usando o loop for.',
            xpReward: 30,
            gemReward: 20,
            exercises: [
              {
                id: 'py_ex_4_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'O que faz a função range(5)?',
                options: [
                  'Gera uma sequência de números de 0 a 4',
                  'Gera uma sequência de 1 a 5',
                  'Multiplica um número por 5',
                  'Escreve o número 5 exatamente 5 vezes'
                ],
                correctAnswer: 'Gera uma sequência de números de 0 a 4',
                explanation: '`range(n)` gera um intervalo que vai de 0 a n-1. Útil para contar loops!'
              },
              {
                id: 'py_ex_4_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Preencha para fazer o loop rodar por cada item na lista compras:',
                code: 'items = ["suco", "bolo"]\nfor item ____ items:\n    print(item)',
                options: ['in', 'inside', 'on', 'range'],
                correctAnswer: 'in',
                explanation: 'A expressão mágica é `for elemento in colecao:`.'
              }
            ]
          }
        ]
      },
      {
        id: 'py_lvl_5',
        title: 'Nível 5: Blocos Reutilizáveis (Funções)',
        description: 'Crie pequenos programas independentes que evitam reescrever código.',
        lessons: [
          {
            id: 'py_les_5_1',
            levelId: 'py_lvl_5',
            title: 'Definindo Funções',
            description: 'Como usar a palavra-chave def para encapsular códigos inteligentes.',
            xpReward: 35,
            gemReward: 25,
            exercises: [
              {
                id: 'py_ex_5_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual palavra-chave usamos para declarar uma nova função em Python?',
                options: [
                  'def',
                  'function',
                  'define',
                  'func'
                ],
                correctAnswer: 'def',
                explanation: '`def` significa define funcion. Curto e elegante!'
              },
              {
                id: 'py_ex_5_1_2',
                type: ExerciseType.CODE_ORDER,
                question: 'Ordene o código para estabelecer uma função de boas-vindas e executá-la:',
                options: [
                  'def saudar(nome):',
                  '    return f"Olá, {nome}!"',
                  'print(saudar("Duo"))'
                ],
                correctAnswer: ['def saudar(nome):', '    return f"Olá, {nome}!"', 'print(saudar("Duo"))'],
                explanation: 'A definição da função com def vem sempre antes de podermos chamá-la!'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'javascript',
    title: 'JavaScript Moderno',
    icon: '⚡',
    description: 'Aprenda a linguagem que dá vida e interatividade a toda a internet moderna.',
    levels: [
      {
        id: 'js_lvl_1',
        title: 'Nível 1: Introdução & Variáveis',
        description: 'Primeiros passos em JavaScript, exibição no console e escopo.',
        lessons: [
          {
            id: 'js_les_1_1',
            levelId: 'js_lvl_1',
            title: 'Olá, Web!',
            description: 'Como mandar dados para o console e conceitos de let e const.',
            xpReward: 15,
            gemReward: 10,
            exercises: [
              {
                id: 'js_ex_1_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual comando exibe uma mensagem no painel de desenvolvedor do JS?',
                options: [
                  'console.log("Olá mundo")',
                  'print("Olá mundo")',
                  'alert.show("Olá mundo")',
                  'document.writeLine("Olá mundo")'
                ],
                correctAnswer: 'console.log("Olá mundo")',
                explanation: 'Usamos o objeto global `console` com o método `.log()` para inspecionar saídas de JS.'
              },
              {
                id: 'js_ex_1_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Preencha para declarar uma constante que não pode ser reatribuída:',
                code: '____ pi = 3.14159;',
                options: ['const', 'let', 'var', 'immutable'],
                correctAnswer: 'const',
                explanation: 'Use `const` para valores que são fixos e não mudarão de valor.'
              },
              {
                id: 'js_ex_1_1_3',
                type: ExerciseType.PAIR_MATCHING,
                question: 'Associe as formas de armazenamento ao seu comportamento:',
                pairs: [
                  { id: 'js1', left: 'const', right: 'Valor fixo, não altera.' },
                  { id: 'js2', left: 'let', right: 'Valor mutável, permite reatribuição.' },
                  { id: 'js3', left: '// comentário', right: 'Comentário de linha única JS.' },
                  { id: 'js4', left: 'console.log', right: 'Função utilitária de log.' }
                ],
                correctAnswer: '',
                explanation: 'A introdução do ES6 dividiu o universo de declarações em let e const, aposentando o antigo var em grande parte.'
              }
            ]
          }
        ]
      },
      {
        id: 'js_lvl_2',
        title: 'Nível 2: Fluxo lógico & Operadores',
        description: 'Comparações estritas e lógica condicional avançada.',
        lessons: [
          {
            id: 'js_les_2_1',
            levelId: 'js_lvl_2',
            title: 'Decisões Estritas (===)',
            description: 'Uso de if/else e a diferença de igualdade estrita.',
            xpReward: 20,
            gemReward: 12,
            exercises: [
              {
                id: 'js_ex_2_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Por que prefere-se usar === no lugar de == para comparações em JavaScript?',
                options: [
                  'Porque o === compara valor e tipo de dados sem coação implícita.',
                  'Porque o === é o único aceito pela especificação moderna.',
                  'Porque == serve apenas para elevar variáveis ao quadrado.',
                  'Não há diferença; os dois fazem o mesmo.'
                ],
                correctAnswer: 'Porque o === compara valor e tipo de dados sem coação implícita.',
                explanation: '`===` verifica se o valor E o tipo são estritamente iguais (por exemplo, `5 === "5"` é falso!).'
              },
              {
                id: 'js_ex_2_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Insira o fechamento de bloco e palavra-chave alternativa:',
                code: 'if (idade >= 18) {\n    status = "autorizado";\n} ____ {\n    status = "negado";\n}',
                options: ['else', 'else if', 'otherwise', 'catch'],
                correctAnswer: 'else',
                explanation: 'Em JS, os blocos são cercados por `{}` e o desvio falso é representado por `else`.'
              }
            ]
          }
        ]
      },
      {
        id: 'js_lvl_3',
        title: 'Nível 3: Arrays & Objetos Literais',
        description: 'Como descrever coleções organizadas e modelos do mundo real no código.',
        lessons: [
          {
            id: 'js_les_3_1',
            levelId: 'js_lvl_3',
            title: 'Estruturação com Objetos',
            description: 'Manipulação de pares de chave-valor (membros de objetos).',
            xpReward: 25,
            gemReward: 15,
            exercises: [
              {
                id: 'js_ex_3_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Dada a estrutura const usuario = {nome: "Ana", xp: 120}; como pegamos o nome dela?',
                options: [
                  'usuario.nome',
                  'usuario["nome"] e usuario.nome (ambas as formas)',
                  'usuario->nome',
                  'usuario(nome)'
                ],
                correctAnswer: 'usuario["nome"] e usuario.nome (ambas as formas)',
                explanation: 'A sintaxe de ponto e de colchetes são ambas válidas em JavaScript para objetos!'
              },
              {
                id: 'js_ex_3_1_2',
                type: ExerciseType.CODE_ORDER,
                question: 'Ordene o código JS para declarar um array de cursos e acessar o tamanho dele:',
                options: [
                  'const cursos = ["React", "CSS"];',
                  'const total = cursos.length;',
                  'console.log(total);'
                ],
                correctAnswer: ['const cursos = ["React", "CSS"];', 'const total = cursos.length;', 'console.log(total);'],
                explanation: 'Criamos o array literal, consultamos a propriedade nativa `.length` e logamos no console.'
              }
            ]
          }
        ]
      },
      {
        id: 'js_lvl_4',
        title: 'Nível 4: Funções Flecha (Arrow Functions)',
        description: 'A sintaxe moderna e poderosa para declarações rápidas de funções.',
        lessons: [
          {
            id: 'js_les_4_1',
            levelId: 'js_lvl_4',
            title: 'A flecha mágica (=>)',
            description: 'Reduzindo códigos verbosos com a notação simplificada de arrow functions.',
            xpReward: 30,
            gemReward: 18,
            exercises: [
              {
                id: 'js_ex_4_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual alternativa converte perfeitamente function(a) { return a * 2; } para Arrow Function?',
                options: [
                  'a => a * 2',
                  'function = (a) => a * 2',
                  'arrow a: a * 2',
                  'a => { return a * 2 }' // wait, this is also true, but 'a => a * 2' is the implicit return.
                ],
                correctAnswer: 'a => a * 2',
                explanation: 'Uma única linha permite omitting do `return` e das chaves, fornecendo retorno implícito!'
              }
            ]
          }
        ]
      },
      {
        id: 'js_lvl_5',
        title: 'Nível 5: Fluxos Assíncronos (Async/Await)',
        description: 'Lide com chamadas de rede e tempos de espera sem travar o seu aplicativo.',
        lessons: [
          {
            id: 'js_les_5_1',
            levelId: 'js_lvl_5',
            title: 'Promessas e Esperas',
            description: 'Usando async e await para lidar com requisições com facilidade.',
            xpReward: 35,
            gemReward: 25,
            exercises: [
              {
                id: 'js_ex_5_1_1',
                type: ExerciseType.MULTIPLE_CHOICE,
                question: 'Qual palavra-chave deve marcar a assinatura de uma função para podermos usar await dentro dela?',
                options: [
                  'async',
                  'promise',
                  'awaitable',
                  'defer'
                ],
                correctAnswer: 'async',
                explanation: 'Qualquer função que espere por promessas assíncronas via `await` deve ser prefaciada com `async`!'
              },
              {
                id: 'js_ex_5_1_2',
                type: ExerciseType.FILL_THE_BLANKS,
                question: 'Complete para aguardar a requisição JSON:',
                code: 'async function obterDados() {\n    const response = ____ fetch("/api");\n    return response.json();\n}',
                options: ['await', 'wait', 'then', 'defer'],
                correctAnswer: 'await',
                explanation: 'Usamos o `await` para pausar a execução até que a Promise se resolva!'
              }
            ]
          }
        ]
      }
    ]
  }
];
