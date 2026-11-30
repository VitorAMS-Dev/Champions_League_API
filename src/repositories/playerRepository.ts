import playersData from '../data/players.json';
import { Player } from '../models/player';

export class PlayerRepository {
  private readonly players: Player[] = playersData as Player[];

  findAll(): Player[] {
    return this.players;
  }

  findTopScorers(limit: number): Player[] {
    return [...this.players]
      .sort((a, b) => b.goals - a.goals || b.assists - a.assists)
      .slice(0, limit);
  }
}
