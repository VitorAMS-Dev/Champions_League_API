import { PlayerRepository } from '../repositories/playerRepository';
import { ClubRepository } from '../repositories/clubRepository';
import { PlayerResponse } from '../models/player';

export class PlayerService {
  constructor(
    private readonly playerRepository: PlayerRepository,
    private readonly clubRepository: ClubRepository,
  ) {}

  private toResponse(player: ReturnType<PlayerRepository['findAll']>[number]): PlayerResponse {
    const club = this.clubRepository.findById(player.clubId);
    return { ...player, clubName: club?.name ?? 'Clube desconhecido' };
  }

  listTopScorers(limit = 10): PlayerResponse[] {
    return this.playerRepository.findTopScorers(limit).map((player) => this.toResponse(player));
  }
}
