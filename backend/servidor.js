//Imports
import express from "express";
import {fileURLToPath} from "node:url";
import { manipuladorLeads, manipuladorManutencao } from "./Manipulador/manipulador.js";

//configurações do servidor
export const app = express();
app.use(express.json());

//coisa nova - Fazer o back ver o front 
//Caminho absoluto da pasta front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));


// Serve arquivos estáticos da pasta frontend, como HTML, CSS e JS.
app.use(express.static(pastaFront));

//urlencoded é necessário para processar dados de formulários enviados via POST
app.use(express.urlencoded({extended:true}));

//Rota
//1 - Bem vindo - LP
app.get("/", (req, res) =>{
    res.redirect("/pages/landing-page.html");
});

//2 - Post do leads
app.post("/inscrever", async(req,res)=> {
    try{
        const lead = await manipuladorLeads(req.body);
        res.status(201).json({ mensagem : "Cadastro realizado com sucesso ;)"})
    }
    catch(error){
        res.status(400).json({erro: error.message});
        //Para o desenvolvedor
        console.log("erro", error);
    }});
//3 - Post do formulario de manutenção
app.post("/manutencao", async(req,res)=> {
    try{
        const manutencao = await manipuladorManutencao(req.body);
        res.status(201).json({ mensagem : "Entrada de manutenção realizada com sucesso ;)"});
    }
 catch(error){
        res.status(400).json({erro: error.message});
        //Para o desenvolvedor
        console.log("erro", error);
    }

});


//Funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});