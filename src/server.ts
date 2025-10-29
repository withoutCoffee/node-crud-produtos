import fastify from "fastify";
import {produtoRoutes} from './routes/produtos.js'

const app = fastify({ logger: false });

app.register(produtoRoutes)


app.listen({port:3333
    
}).then(()=>{
    console.log('servidor está funcionando!')
})
