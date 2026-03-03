Sistema de Matrícula de Cursos

-------------------

Desenvolvido por: Ana Júlia Moreira
Curso: Análise e Desenvolvimento de Sistemas
Universidade Veiga de Almeida

-------------------

Descrição do Projeto:

Este projeto consiste no desenvolvimento de uma aplicação web fullstack para realização de matrículas de cursos.

A aplicação permite que o usuário:

• Visualize a lista de cursos disponíveis
• Preencha seus dados pessoais
• Selecione um curso
• Envie a matrícula para uma API
• Receba feedback de sucesso ou erro

O objetivo é integrar um frontend moderno com uma API estruturada utilizando boas práticas de desenvolvimento.

-------------------

Tecnologias Utilizadas

- Frontend
• Vue 3
• TypeScript
• Vite

- Backend
• Node.js
• Express
• TypeScript
• CORS

-------------------

Arquitetura da Aplicação

A aplicação é dividida em duas partes:
projeto-matricula
-backend (porta 3000)
-frontend (porta 5173)

-------------------

Fluxo de funcionamento:

1 - O frontend realiza uma requisição GET'/cursos'
2 - A API retorna a lista de cursos
3 - O usuário preenche o formulário
4 - O frontend envia uma requisição POST'/matricula'
5 - A API valida os dados
6 - A API responde com:
  - 201 Created (sucesso)
  - 400 Bad Request (erro de validação)

-------------------

Rotas da API

•GET /cursos

Retorna a lista de cursos disponíveis.

Ex:
json
[
  {"id": 1, "nome": "Análise e Desenvolvimento de Sistemas"},
  {"id": 2, "nome": "Ciência da Computação"},
  {"id": 3, "nome": "Engenharia da Computação"},
]

•POST /matricula

Recebe os dados do aluno.

Ex:
json
{
  "nome": "Ana Moreira",
  "email": "anajum2001@gmail.com",
  "curso": "Análise e Desenvolvimento de Sistemas"
}

•Respostas possíveis:
  - 201 Created (sucesso)
  - 400 Bad Request (erro de validação)


-------------------

UX - User Experience

O formulário possui:
  -Validação em tempo real;
  -Mensagens de erro claras;
  -Navegação por teclado (TAB);
  -Feedback visual ao enviar;
  -Mensagem de sucesso após matrícula.

-------------------

Como executar o projeto:

•backend:
cd backend
npm install
npm run dev

Servidor disponível em: http://localhost:3000

•frontend:
cd frontend
npm install
npm run dev

Aplicação disponível em: http://localhost:5173

-------------------

Objetivo Acadêmico:

•Integração entre backend e frontend;
•Estruturação de API REST;
•Uso de TypeScript no client e no server;
•Validação de dados;
•Aplicação de princípios de UX;
•Organização de projeto fullstack;









