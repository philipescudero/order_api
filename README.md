# Order API

API simples para gerenciamento de pedidos desenvolvida em Node.js utilizando Express.

## Executar o projeto

node server.js

Servidor disponível em:

http://localhost:3000

## Endpoints

### Criar pedido

POST /order

### Buscar pedido por ID

GET /order/:id

Exemplo:

GET /order/v10089016vdb

### Listar pedidos

GET /order/list

### Atualizar pedido

PUT /order/:id

### Deletar pedido

DELETE /order/:id