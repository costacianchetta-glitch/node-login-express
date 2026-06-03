const express = require("express");
const path = require("path");

const {
    exibirCadastro,
    cadastrarUsuario,
    exibirLogin,
    realizarLogin,
    exibirSucesso
} = require("./controllers/authController");

const app = express();

const PORT = 3000; 

app.use(express.urlencoded({extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// http://localhost:3000
app.get("/",(req, res)=> {
    res.redirect("/login");
});

app.get("/cadastro", exibirCadastro);

app.post("/cadastro", cadastrarUsuario);

app.get("/login", exibirLogin);

app.post("/login", realizarLogin);

app.get("/sucesso", exibirSucesso);

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`);
});
