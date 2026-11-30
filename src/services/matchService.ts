import { MatchRepository } from '../repositories/matchRepository';
import { ClubRepository } from '../repositories/clubRepository';
import { MatchResponse } from '../models/match';

export class MatchService {
  constructor(
    private readonly matchRepository: MatchRepository,
    private readonly clubRepository: ClubRepository,
  ) {}

  private toResponse(match: ReturnType<MatchRepository['findAll']>[number]): MatchResponse {
    const homeClub = this.clubRepository.findById(match.homeClubId);
    const awayClub = this.clubRepository.findById(match.awayClubId);
    return {
      ...match,
      homeClubName: homeClub?.name ?? 'Clube desconhecido',
      awayClubName: awayClub?.name ?? 'Clube desconhecido',
    };
  }

  /**
   * Lista partidas recentes. Por padrão retorna apenas as já encerradas
   * (resultado definido), ordenadas da mais recente para a mais antiga.
   * Passar `onlyFinished = false` também inclui jogos agendados.
   */
  listMatches(onlyFinished = true): MatchResponse[] {
    const matches = onlyFinished
      ? this.matchRepository.findFinished()
      : this.matchRepository.findAll();

    return [...matches]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .map((match) => this.toResponse(match));
  }
}
