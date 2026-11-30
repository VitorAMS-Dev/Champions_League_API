import matchesData from '../data/matches.json';
import { Match } from '../models/match';

export class MatchRepository {
  private readonly matches: Match[] = matchesData as Match[];

  findAll(): Match[] {
    return this.matches;
  }

  findFinished(): Match[] {
    return this.matches.filter((match) => match.status === 'finished');
  }
}
