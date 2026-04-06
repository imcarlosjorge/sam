import type { FastifyPluginAsync, FastifyInstance ,FastifyReply, FastifyRequest } from "fastify";

export const home: FastifyPluginAsync = async (fastify: FastifyInstance): Promise<void> => {
  fastify.get("/", async (request: FastifyRequest, reply: FastifyReply): Promise<void> => {
      reply.send({ message: "HOME" });
    }
  );
};