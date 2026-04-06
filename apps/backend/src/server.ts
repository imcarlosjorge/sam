import Fastify, { type FastifyInstance } from "fastify";
import "dotenv/config";

// routes
import { home } from "./routes/home";

const fastify: FastifyInstance = Fastify({
  logger: true
});

fastify.register(home);

const port: number = Number(process.env.PORT) || 3000;

fastify.listen({ port }, (): void => {
  console.log(`Server running on port: ${port}`);
});