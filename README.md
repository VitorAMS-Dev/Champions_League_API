# 🏆 Champions League API

API REST de estatísticas e resultados da UEFA Champions League (clubes, partidas e
artilharia), construída com **Express** + TypeScript na arquitetura clássica em camadas:
**Routes → Controllers → Services → Repositories**.

## Stack
- Node.js
- Express 4
- TypeScript

## Estrutura de pastas
```
champions-league-api/
├── package.json
├── tsconfig.json
├── src/
│   ├── server.ts                    # Entrypoint — sobe o servidor
│   ├── app.ts                       # Monta a instância Express, rotas e middlewares
│   ├── routes/
│   │   ├── clubRoutes.ts            # GET /api/clubs
│   │   ├── matchRoutes.ts           # GET /api/matches
│   │   └── playerRoutes.ts          # GET /api/players/top-scorers
│   ├── controllers/
│   │   ├── clubController.ts        # Traduz request/response HTTP
│   │   ├── matchController.ts
│   │   └── playerController.ts
│   ├── services/
│   │   ├── clubService.ts           # Regras de negócio (filtro por grupo)
│   │   ├── matchService.ts          # Enriquecimento com nomes dos clubes, ordenação
│   │   └── playerService.ts         # Ranking de artilheiros
│   ├── repositories/
│   │   ├── clubRepository.ts        # Acesso aos dados mockados
│   │   ├── matchRepository.ts
│   │   └── playerRepository.ts
│   ├── models/
│   │   ├── club.ts                  # Interfaces
│   │   ├── match.ts
│   │   └── player.ts
│   ├── data/
│   │   ├── clubs.json               # "Banco de dados" em memória
│   │   ├── matches.json
│   │   └── players.json
│   ├── middlewares/
│   │   └── errorHandler.ts          # Error handler global + 404 handler
│   └── errors/
│       └── AppError.ts              # Erros customizados (AppError, NotFoundError)
```

## Como executar

```bash
npm install
npm run dev      # desenvolvimento com hot reload

# ou build de produção:
npm run build
npm start
```

Servidor sobe em `http://localhost:3002`.

## Endpoints

### `GET /api/clubs`
Lista os clubes participantes. Aceita filtro opcional `?group=` (grupo da fase de liga).

```
GET http://localhost:3002/api/clubs
GET http://localhost:3002/api/clubs?group=A
```

**Resposta (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    { "id": 1, "name": "Real Madrid", "country": "Espanha", "coach": "Carlo Ancelotti", "group": "A", "points": 15 },
    { "id": 2, "name": "Manchester City", "country": "Inglaterra", "coach": "Pep Guardiola", "group": "A", "points": 13 }
  ]
}
```

### `GET /api/matches`
Lista as partidas recentes com resultado (por padrão, apenas jogos encerrados,
ordenados da data mais recente para a mais antiga). Use `?all=true` para incluir
também partidas agendadas.

```
GET http://localhost:3002/api/matches
GET http://localhost:3002/api/matches?all=true
```

**Resposta (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 3,
      "round": "Fase de Liga - Rodada 6",
      "date": "2026-01-29",
      "homeClubId": 5,
      "awayClubId": 6,
      "homeGoals": 1,
      "awayGoals": 0,
      "status": "finished",
      "homeClubName": "Inter de Milão",
      "awayClubName": "Borussia Dortmund"
    }
  ]
}
```

### `GET /api/players/top-scorers`
Lista os principais artilheiros da competição (ordenados por gols, com assistências
como critério de desempate). Aceita `?limit=` (padrão: 10).

```
GET http://localhost:3002/api/players/top-scorers
GET http://localhost:3002/api/players/top-scorers?limit=3
```

**Resposta (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    { "id": 3, "name": "Erling Haaland", "clubId": 2, "nationality": "Norueguesa", "goals": 11, "assists": 1, "clubName": "Manchester City" },
    { "id": 4, "name": "Harry Kane", "clubId": 3, "nationality": "Inglesa", "goals": 10, "assists": 4, "clubName": "Bayern de Munique" }
  ]
}
```

**Resposta (400) — `limit` inválido:**
```json
{ "success": false, "message": "O parâmetro \"limit\" deve ser um número inteiro positivo" }
```

### Erros
Rotas inexistentes retornam `404`:
```json
{ "success": false, "message": "Rota GET /api/xyz não encontrada" }
```

## Observações de design
- Cada camada tem responsabilidade única: **Controller** só traduz HTTP, **Service** só
  contém regra de negócio, **Repository** só acessa os dados — facilitando testes unitários
  isolados de cada camada.
- `errorHandler.ts` centraliza o tratamento de erros: lança `AppError`/`NotFoundError` em
  qualquer camada de serviço e o middleware global converte automaticamente em resposta HTTP
  padronizada, sem precisar de try/catch repetido nas rotas.
- Os *services* que precisam de dados de mais de um domínio (ex.: `matchService` precisa do
  nome dos clubes) recebem os repositórios necessários via injeção de dependência no
  construtor, mantendo baixo acoplamento.
