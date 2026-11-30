import { buildApp } from './app';

const PORT = Number(process.env.PORT) || 3002;

const app = buildApp();

app.listen(PORT, () => {
  console.log(`🏆 Champions League API rodando em http://localhost:${PORT}`);
});
