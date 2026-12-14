import { Driver, GrandPrix, Team } from '@/types';

export const TEAMS: Team[] = [
  { id: 'mclaren', name: 'McLaren', color: '#FF8000' },
  { id: 'mercedes', name: 'Mercedes', color: '#27F4D2' },
  { id: 'redbull', name: 'Red Bull', color: '#3671C6' },
  { id: 'ferrari', name: 'Ferrari', color: '#E8002D' },
  { id: 'williams', name: 'Williams', color: '#64C4FF' },
  { id: 'racingbulls', name: 'Racing Bulls', color: '#6692FF' },
  { id: 'astonmartin', name: 'Aston Martin', color: '#229971' },
  { id: 'haas', name: 'Haas', color: '#B6BABD' },
  { id: 'audi', name: 'Audi', color: '#F50537' },
  { id: 'alpine', name: 'Alpine', color: '#FF87BC' },
  { id: 'cadillac', name: 'Cadillac', color: '#D4AF37' },
];

// Grid 2027: 11 equipes, 22 pilotos
export const DRIVERS: Driver[] = [
  { id: 'nor', code: 'NOR', name: 'Lando Norris', teamId: 'mclaren' },
  { id: 'pia', code: 'PIA', name: 'Oscar Piastri', teamId: 'mclaren' },
  { id: 'ant', code: 'ANT', name: 'Kimi Antonelli', teamId: 'mercedes' },
  { id: 'rus', code: 'RUS', name: 'George Russell', teamId: 'mercedes' },
  { id: 'ver', code: 'VER', name: 'Max Verstappen', teamId: 'redbull' },
  { id: 'had', code: 'HAD', name: 'Isack Hadjar', teamId: 'redbull' },
  { id: 'ham', code: 'HAM', name: 'Lewis Hamilton', teamId: 'ferrari' },
  { id: 'lec', code: 'LEC', name: 'Charles Leclerc', teamId: 'ferrari' },
  { id: 'alb', code: 'ALB', name: 'Alex Albon', teamId: 'williams' },
  { id: 'sai', code: 'SAI', name: 'Carlos Sainz', teamId: 'williams' },
  { id: 'law', code: 'LAW', name: 'Liam Lawson', teamId: 'racingbulls' },
  { id: 'lin', code: 'LIN', name: 'Arvid Lindblad', teamId: 'racingbulls' },
  { id: 'alo', code: 'ALO', name: 'Fernando Alonso', teamId: 'astonmartin' },
  { id: 'str', code: 'STR', name: 'Lance Stroll', teamId: 'astonmartin' },
  { id: 'bea', code: 'BEA', name: 'Oliver Bearman', teamId: 'haas' },
  { id: 'cam', code: 'CAM', name: 'Rafa Câmara', teamId: 'haas' },
  { id: 'bor', code: 'BOR', name: 'Gabriel Bortoleto', teamId: 'audi' },
  { id: 'hul', code: 'HUL', name: 'Nico Hülkenberg', teamId: 'audi' },
  { id: 'gas', code: 'GAS', name: 'Pierre Gasly', teamId: 'alpine' },
  { id: 'col', code: 'COL', name: 'Franco Colapinto', teamId: 'alpine' },
  { id: 'bot', code: 'BOT', name: 'Valtteri Bottas', teamId: 'cadillac' },
  { id: 'per', code: 'PER', name: 'Sergio Pérez', teamId: 'cadillac' },
];

// Calendário 2027: 24 GPs, 10 com Sprint
export const CALENDAR: GrandPrix[] = [
  { round: 1, name: 'Bahrein', raceTitle: "FORMULA 1 GULF AIR BAHRAIN GRAND PRIX 2027", country: 'Bahrein', circuit: 'Sakhir', flag: '🇧🇭', code: 'bh', slug: 'bahrein', start: '2027-03-12', end: '2027-03-14', sprint: true },
  { round: 2, name: 'Arábia Saudita', raceTitle: "FORMULA 1 STC SAUDI ARABIAN GRAND PRIX 2027", country: 'Arábia Saudita', circuit: 'Jeddah', flag: '🇸🇦', code: 'sa', slug: 'arabia-saudita', start: '2027-03-19', end: '2027-03-21', sprint: false },
  { round: 3, name: 'Austrália', raceTitle: "FORMULA 1 MOËT & CHANDON AUSTRALIAN GRAND PRIX 2027", country: 'Austrália', circuit: 'Melbourne', flag: '🇦🇺', code: 'au', slug: 'australia', start: '2027-04-02', end: '2027-04-04', sprint: true },
  { round: 4, name: 'Japão', raceTitle: "FORMULA 1 LENOVO JAPANESE GRAND PRIX 2027", country: 'Japão', circuit: 'Suzuka', flag: '🇯🇵', code: 'jp', slug: 'japao', start: '2027-04-09', end: '2027-04-11', sprint: true },
  { round: 5, name: 'China', raceTitle: "FORMULA 1 HEINEKEN CHINESE GRAND PRIX 2027", country: 'China', circuit: 'Xangai', flag: '🇨🇳', code: 'cn', slug: 'china', start: '2027-04-16', end: '2027-04-18', sprint: false },
  { round: 6, name: 'Miami', raceTitle: "FORMULA 1 HARD ROCK MIAMI GRAND PRIX 2027", country: 'Estados Unidos', circuit: 'Miami', flag: '🇺🇸', code: 'us', slug: 'miami', start: '2027-04-30', end: '2027-05-02', sprint: false },
  { round: 7, name: 'Canadá', raceTitle: "FORMULA 1 AWS GRAND PRIX DU CANADA 2027", country: 'Canadá', circuit: 'Montreal', flag: '🇨🇦', code: 'ca', slug: 'canada', start: '2027-05-21', end: '2027-05-23', sprint: true },
  { round: 8, name: 'Mônaco', raceTitle: "FORMULA 1 LOUIS VUITTON GRAND PRIX DE MONACO 2027", country: 'Mônaco', circuit: 'Monte Carlo', flag: '🇲🇨', code: 'mc', slug: 'monaco', start: '2027-06-04', end: '2027-06-06', sprint: true },
  { round: 9, name: 'Portugal', raceTitle: "FORMULA 1 MSC CRUISES GRANDE PRÉMIO DE PORTUGAL 2027", country: 'Portugal', circuit: 'Portimão', flag: '🇵🇹', code: 'pt', slug: 'portugal', start: '2027-06-18', end: '2027-06-20', sprint: false },
  { round: 10, name: 'Grã-Bretanha', raceTitle: "FORMULA 1 TAG HEUER BRITISH GRAND PRIX 2027", country: 'Reino Unido', circuit: 'Silverstone', flag: '🇬🇧', code: 'gb', slug: 'gra-bretanha', start: '2027-07-02', end: '2027-07-04', sprint: true },
  { round: 11, name: 'Áustria', raceTitle: "FORMULA 1 QATAR AIRWAYS AUSTRIAN GRAND PRIX 2027", country: 'Áustria', circuit: 'Spielberg', flag: '🇦🇹', code: 'at', slug: 'austria', start: '2027-07-09', end: '2027-07-11', sprint: false },
  { round: 12, name: 'Bélgica', raceTitle: "FORMULA 1 MSC CRUISES BELGIAN GRAND PRIX 2027", country: 'Bélgica', circuit: 'Spa-Francorchamps', flag: '🇧🇪', code: 'be', slug: 'belgica', start: '2027-07-23', end: '2027-07-25', sprint: false },
  { round: 13, name: 'Hungria', raceTitle: "FORMULA 1 ARAMCO HUNGARIAN GRAND PRIX 2027", country: 'Hungria', circuit: 'Budapeste', flag: '🇭🇺', code: 'hu', slug: 'hungria', start: '2027-07-30', end: '2027-08-01', sprint: false },
  { round: 14, name: 'Itália', raceTitle: "FORMULA 1 PIRELLI GRAN PREMIO D'ITALIA 2027", country: 'Itália', circuit: 'Monza', flag: '🇮🇹', code: 'it', slug: 'italia', start: '2027-09-03', end: '2027-09-05', sprint: true },
  { round: 15, name: 'Espanha', raceTitle: "FORMULA 1 LENOVO GRAN PREMIO DE ESPAÑA 2027", country: 'Espanha', circuit: 'Madri', flag: '🇪🇸', code: 'es', slug: 'espanha', start: '2027-09-10', end: '2027-09-12', sprint: false },
  { round: 16, name: 'Azerbaijão', raceTitle: "FORMULA 1 QATAR AIRWAYS AZERBAIJAN GRAND PRIX 2027", country: 'Azerbaijão', circuit: 'Baku', flag: '🇦🇿', code: 'az', slug: 'azerbaijao', start: '2027-09-24', end: '2027-09-26', sprint: false },
  { round: 17, name: 'Turquia', raceTitle: "FORMULA 1 MSC CRUISES TURKISH GRAND PRIX 2027", country: 'Turquia', circuit: 'Istambul', flag: '🇹🇷', code: 'tr', slug: 'turquia', start: '2027-10-01', end: '2027-10-03', sprint: false, note: 'Sujeito à homologação do circuito pela FIA' },
  { round: 18, name: 'Singapura', raceTitle: "FORMULA 1 SINGAPORE AIRLINES SINGAPORE GRAND PRIX 2027", country: 'Singapura', circuit: 'Marina Bay', flag: '🇸🇬', code: 'sg', slug: 'singapura', start: '2027-10-08', end: '2027-10-10', sprint: false },
  { round: 19, name: 'Estados Unidos', raceTitle: "FORMULA 1 PIRELLI UNITED STATES GRAND PRIX 2027", country: 'Estados Unidos', circuit: 'Austin', flag: '🇺🇸', code: 'us', slug: 'estados-unidos', start: '2027-10-22', end: '2027-10-24', sprint: false },
  { round: 20, name: 'México', raceTitle: "FORMULA 1 GRAN PREMIO DE LA CIUDAD DE MÉXICO 2027", country: 'México', circuit: 'Cidade do México', flag: '🇲🇽', code: 'mx', slug: 'mexico', start: '2027-10-29', end: '2027-10-31', sprint: false },
  { round: 21, name: 'Brasil', raceTitle: "FORMULA 1 HEINEKEN GRANDE PRÊMIO DE SÃO PAULO 2027", country: 'Brasil', circuit: 'Interlagos, São Paulo', flag: '🇧🇷', code: 'br', slug: 'brasil', start: '2027-11-05', end: '2027-11-07', sprint: true },
  { round: 22, name: 'Las Vegas', raceTitle: "FORMULA 1 HEINEKEN LAS VEGAS GRAND PRIX 2027", country: 'Estados Unidos', circuit: 'Las Vegas', flag: '🇺🇸', code: 'us', slug: 'las-vegas', start: '2027-11-18', end: '2027-11-20', sprint: false },
  { round: 23, name: 'Catar', raceTitle: "FORMULA 1 QATAR AIRWAYS QATAR GRAND PRIX 2027", country: 'Catar', circuit: 'Lusail', flag: '🇶🇦', code: 'qa', slug: 'catar', start: '2027-12-03', end: '2027-12-05', sprint: true },
  { round: 24, name: 'Abu Dhabi', raceTitle: "FORMULA 1 ETIHAD AIRWAYS ABU DHABI GRAND PRIX 2027", country: 'Emirados Árabes', circuit: 'Yas Island', flag: '🇦🇪', code: 'ae', slug: 'abu-dhabi', start: '2027-12-10', end: '2027-12-12', sprint: true },
];

// Tabelas oficiais de pontos do campeonato (informativas)
export const GP_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];
export const SPRINT_POINTS = [8, 7, 6, 5, 4, 3, 2, 1];

const MONTHS = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

export function getDriver(id: string): Driver | undefined {
  return DRIVERS.find((d) => d.id === id);
}

export function getTeam(id: string): Team | undefined {
  return TEAMS.find((t) => t.id === id);
}

export function getGp(round: number): GrandPrix | undefined {
  return CALENDAR.find((g) => g.round === round);
}

export function parseDate(iso: string): Date {
  return new Date(`${iso}T00:00:00`);
}

const MONTHS_UP = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
const two = (n: number) => String(n).padStart(2, '0');

/** Datas no estilo do site da F1: "08 – 10 OUT" ou "30 JUL – 01 AGO". */
export function formatCardRange(gp: GrandPrix): string {
  const s = parseDate(gp.start);
  const e = parseDate(gp.end);
  if (s.getMonth() === e.getMonth()) {
    return `${two(s.getDate())} – ${two(e.getDate())} ${MONTHS_UP[s.getMonth()]}`;
  }
  return `${two(s.getDate())} ${MONTHS_UP[s.getMonth()]} – ${two(e.getDate())} ${MONTHS_UP[e.getMonth()]}`;
}

export function formatRange(gp: GrandPrix): string {
  const s = parseDate(gp.start);
  const e = parseDate(gp.end);
  if (s.getMonth() === e.getMonth()) {
    return `${s.getDate()}–${e.getDate()} ${MONTHS[s.getMonth()]}`;
  }
  return `${s.getDate()} ${MONTHS[s.getMonth()]} – ${e.getDate()} ${MONTHS[e.getMonth()]}`;
}

/** Palpites fecham quando o fim de semana de corrida começa (sexta, 00:00). */
export function isLocked(gp: GrandPrix, now: Date = new Date()): boolean {
  return now.getTime() >= parseDate(gp.start).getTime();
}

/** Próximo GP cujo fim de semana ainda não terminou. */
export function getNextGp(now: Date = new Date()): GrandPrix | undefined {
  return CALENDAR.find((g) => parseDate(g.end).getTime() + 86400000 > now.getTime());
}

export function daysUntil(gp: GrandPrix, now: Date = new Date()): number {
  return Math.ceil((parseDate(gp.start).getTime() - now.getTime()) / 86400000);
}
