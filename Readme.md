# Mini Gerador de Roteiros

## Requisitos

- Node.js

## Instalação

npm install

## Executar

node server.js

Abrir:

http://localhost:3000

## API

POST /gerar

Exemplo:

{
    "nomeOferta":"Curso Java",
    "resultado":"Aprender Java",
    "publico":"Iniciantes"
}

Resposta

{
    "roteiro":"..."
}

## Parte B

O problema ocorria quando o campo "publico" não era enviado.
Nessa situação era chamado o método toLowerCase() em um valor undefined, gerando uma exceção.

A correção foi utilizar valores padrão para todos os campos antes de montar o roteiro.