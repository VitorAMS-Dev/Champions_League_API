export interface Match {
  id: number;
  round: string;
  date: string; // ISO date
  homeClubId: number;
  awayClubId: number;
  homeGoals: number;
  awayGoals: number;
  status: 'scheduled' | 'finished';
}

export interface MatchResponse extends Match {
  homeClubName: string;
  awayClubName: string;
}
