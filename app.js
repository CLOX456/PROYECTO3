import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { Test } from "./controllers/reprobados.controller.js";
//importando librarias

dotenv.config();//trayendo configracion de libreria 
mongoose.connect(process.env.urlBD)//conectando a mongo DB
.then(()=>{
    console.log("FUNCIONA CHINGON LA BASE")
})
.catch((error)=>{
console.log("NO FUNCIONA LA BASE", error)
})//promesa de funcionamiento

const app= express();//Realizado un servidor 
app.use(cors());//dando seguridad al servidor
app.listen(4000,()=>{
console.log("se escucha el servidor correctamente")
})//Escucahndo el server 

Test();