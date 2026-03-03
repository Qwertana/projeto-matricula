<template>
  <div class="container">
    <h1>Matrícula de Cursos</h1>

    <form @submit.prevent="enviarFormulario"> 

      <div>
        <label>Nome completo:</label>
        <input type="text" v-model="nome" @input="validarNome"/>
      <p v-if="erroNome" class="erro">{{erroNome}}</p>
      </div>

  <div>
    <label>E-mail:</label>
    <input
     type="email"
     v-model="email"
     @input="validarEmail"
    />
    <p v-if="erroEmail" class="erro"> {{erroEmail}}</p>
  </div>

  <div>
   <label>Curso</label>
   <select v-model="cursoSelecionado">
     <option value="">Selecione um curso</option>
     <option
      v-for="curso in cursos"
      :key="curso.id"
      :value="curso.nome"
     >
       {{curso.nome}}
      </option>
    </select>
    <p v-if="erroCurso" class="erro">{{erroCurso}}</p>
  </div>

  <button type="submit">
    Realizar Matrícula
    </button>

    <p v-if="mensagemSucesso" class="sucesso">
      {{mensagemSucesso}}
    </p>

    <p v-if="mensagemErro" class="erro">
      {{mensagemErro}}
    </p>
  </form>
  </div>
</template>

<script setup lang="ts">
import{ref, onMounted} from 'vue'

interface Curso{
  id: number
  nome: string
}

const nome= ref('')
const email= ref('')
const cursoSelecionado= ref('')

const cursos= ref<Curso[]>([])

const erroNome= ref('')
const erroEmail= ref('')
const erroCurso= ref('')

const mensagemSucesso= ref('')
const mensagemErro= ref('')

onMounted(async () => { //buscar cursos ao caregar
  const resposta = await fetch('http://localhost:3000/cursos')
  const dados = await resposta.json()
  cursos.value = dados
})

function validarNome() { //validacoes
  erroNome.value = nome.value.length < 3
  ? 'O Nome deve ter pelo menos 3 caractertes'
  : ''
}

function validarEmail(){
  erroEmail.value = !email.value.includes('@')
  ? 'Formato de E-mail inválido.'
  : ''
}

function validarCurso(){
  erroCurso.value = cursoSelecionado.value === ''
  ? 'Selecione um curso.'
  : ''
}

async function enviarFormulario() {

  validarNome()
  validarEmail()
  validarCurso()

  if (erroNome.value || erroEmail.value || erroCurso.value) {
    return
  }

  try {
    const resposta = await fetch('http://localhost:3000/matricula', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify({
        nome: nome.value,
        email: email.value,
        curso: cursoSelecionado.value
      })
    })

    if (resposta.status === 201) {
      mensagemSucesso.value = 'Matrícula realizada com sucesso! ☺'
      mensagemErro.value = ''

      nome.value = ''
      email.value = ''
      cursoSelecionado.value = ''
    } else {
      mensagemErro.value = 'Erro ao realizar matrícula.'
      mensagemSucesso.value = ''
    }

  } catch {
    mensagemErro.value = 'Erro de conexão com o servidor.'
  }
}
</script>

<style>
.container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
}

input, select {
  width: 100%;
  padding: 8px;
  margin-top: 5px;
  margin-bottom: 10px;
}

button {
  width: 100%;
  padding: 10px;
  background-color: #42b883;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #36966f;
}

.erro {
  color: red;
  font-size: 14px;
}

.sucesso {
  color: green;
  font-weight: bold;
}
</style>