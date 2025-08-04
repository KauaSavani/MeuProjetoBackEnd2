//importa o módulo Express para usar suas funcionalidades

const express = require('express');

//cria uma estrutura do Express, que representa o aplicativo web

const app = express();

// Porta que deve a ser acessada

const PORT = 8081;

//precisa ser a ultima linha do código

app.listen(PORT, () => {

  console.log(`Servidor de Usuários iniciado na porta ${PORT}`);
  
});