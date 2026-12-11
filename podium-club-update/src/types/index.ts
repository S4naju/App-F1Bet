export type Team = { id: string; name: string; color: string };

export type Driver = { id: string; code: string; name: string; teamId: string };

export type GrandPrix = {
  round: number;
  name: string;
  raceTitle: string; // nome oficial da corrida (formula1.com)
  country: string;
  circuit: string;
  flag: string; // emoji (reserva caso a imagem da bandeira não carregue)
  code: string; // código ISO do país (bandeira)
  slug: string; // nome do arquivo da imagem do circuito
  start: string; // ISO yyyy-mm-dd (sexta)
  end: string; // ISO yyyy-mm-dd (domingo)
  sprint: boolean;
  note?: string;
};

export type Confidence = 1 | 2 | 3;

/** Campos que existem tanto no palpite quanto no resultado oficial. */
export type PredictionFields = {
  pole: string;
  podium: [string, string, string];
  fastestLap: string;
  driverOfDay: string;
  /** Só em fim de semana de Sprint: pole do Sprint Qualifying e top 3 da Sprint. */
  sprintPole?: string;
  sprintPodium?: [string, string, string];
};

export type Palpite = PredictionFields & {
  id: string;
  userId: string;
  round: number;
  confidence: Confidence;
  createdAt: string;
  updatedAt: string;
};

export type OfficialResult = PredictionFields & {
  round: number;
  updatedAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  avatarUri?: string;
  favoriteTeamId?: string;
};

export type SessionUser = Omit<User, 'passwordHash'>;
