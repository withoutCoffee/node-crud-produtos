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
      const produtos = await prisma.produto.findMany();
      return produtos;
    }

    const produto = await prisma.produto.findUnique({
      where: { id: Number(id) },
    });

    if (!produto)
      return reply.status(404).send({ error: "Produto não encontrado!" });
    return produto;
  });
  app.put("/produtos/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    const { nome, categoria, marca } = req.body as {
      nome?: string;
      categoria?: string;
      marca?: string;
    };

    const produto = await prisma.produto.update({
      where: { id: Number(id) },
      data: { nome, categoria, marca },
    });

    return produto;
  });
  app.delete("/produtos/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    try {
      await prisma.produto.delete({
        where: { id: Number(id) },
      });
      return res.status(204).send;
    } catch (error) {
      return res.status(500).send("Produtos não encontrado!");
    }
  });
}
