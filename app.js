const express = require('express')
const app = express()

app.use((req, res, next) => {
  console.log(`Acessou: ${req.method} ${req.url}`)
  next()
})

app.get('/', (req, res) => {
  res.send('Página inicial')
})

app.get('/about', (req, res) => {
  res.send('Página About')
})

app.post('/data', (req, res) => {
  res.send('Recebeu dados via POST')
})

app.get('/signin', (req, res) => {
  res.send('Página Signin')
})

app.get('/signup', (req, res) => {
  res.send('Página Signup')
})

app.get('/users/:userid', (req, res) => {
  const user = req.params.userid

  if (!user) {
    return res.redirect('/signup')
  }

  res.send(`Bem-vindo, usuário ${user}`)
})

app.use((req, res) => {
  res.status(404).send('Erro 404 - Página não encontrada <br><a href="/">Voltar</a>')
})

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000')
})