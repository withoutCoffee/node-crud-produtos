import fastify from "fastify";

const app = fastify({ logger: false });

app.get("/produtos", async (req, res) => {
  const produto = {
    id: 1,
    nome:'produto',
    categoria:'categoria',
    marca:'marca'
  };

  return produto
});


app.listen({port:3333
    
}).then(()=>{
    console.log('servidor está funcionando!')
})
