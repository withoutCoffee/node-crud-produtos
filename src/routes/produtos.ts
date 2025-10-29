import { PrismaClient } from "@prisma/client";
import fastify, { type FastifyInstance } from "fastify";

const prisma = new PrismaClient();

export async function produtoRoutes(app: FastifyInstance) {
  app.post("/produtos", async (req, reply) => {
    const { nome, categoria, marca } = req.body as {
      nome: string;
      categoria: string;
      marca: string;
    };
    const produto = await prisma.produto.create({
      data: { nome, categoria, marca },
    });

    return reply.status(201).send(produto);
  });

  app.get("/produtos/:id?", async (req, reply) => {
    const { id } = req.params as { id: string };

    if (!id) {
        const produtos = await prisma.produto.findMany()
        return produtos
    }

    const produto = await prisma.produto.findUnique({
      where: { id: Number(id) },
    });

    if (!produto)
      return reply.status(404).send({ error: "Produto não encontrado!" });
    return produto;
  });
}
