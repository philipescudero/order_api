const express = require("express");

const app = express();

app.use(express.json());

app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});

let orders = [];

app.post("/order", (req, res) => {

    const data = req.body;

    const order = {
        orderId: data.numeroPedido.split("-")[0],
        value: data.valorTotal,
        creationDate: data.dataCriacao,
        items: data.items.map(item => ({
            productId: Number(item.idItem),
            quantity: item.quantidadeItem,
            price: item.valorItem
        }))
    };

    orders.push(order);

    res.status(201).json(order);

});
app.get("/order/list", (req, res) => {

    res.json(orders);

});

app.get("/order/:id", (req, res) => {

    const order = orders.find(o => o.orderId === req.params.id);

    if (!order) {
        return res.status(404).json({message:"Pedido não encontrado"});
    }

    res.json(order);

});

