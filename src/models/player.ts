export interface Player {
  id: number;
  name: string;
  clubId: number;
  nationality: string;
  goals: number;
  assists: number;
}

export interface PlayerResponse extends Player {
  clubName: string;
}
