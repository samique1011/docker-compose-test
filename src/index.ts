import express from "express";
import type { Request , Response } from "express";
import { PrismaClient } from "@prisma/client";
const app = express();
const prisma = new PrismaClient();
app.use(express.json());


app.get("/" , async (req : Request , res : Response) => {
    await prisma.user.create({
        data : {
            username : Math.random().toString() , 
            passsword : Math.random().toString()
        }
    })

    const Response = await prisma.user.findMany();
    res.json({
        Response
    })
})


app.listen(3000 , ()=> {
    console.log("App is listening");
})