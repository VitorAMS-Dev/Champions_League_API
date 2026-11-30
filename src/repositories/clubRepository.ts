import clubsData from '../data/clubs.json';
import { Club } from '../models/club';

export class ClubRepository {
  private readonly clubs: Club[] = clubsData as Club[];

  findAll(): Club[] {
    return this.clubs;
  }

  findById(id: number): Club | undefined {
    return this.clubs.find((club) => club.id === id);
  }
}
