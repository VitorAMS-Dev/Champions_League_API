import { ClubRepository } from '../repositories/clubRepository';
import { Club } from '../models/club';

export class ClubService {
  constructor(private readonly repository: ClubRepository) {}

  listClubs(group?: string): Club[] {
    const clubs = this.repository.findAll();
    if (!group || group.trim().length === 0) {
      return clubs;
    }
    const normalized = group.trim().toUpperCase();
    return clubs.filter((club) => club.group.toUpperCase() === normalized);
  }
}
