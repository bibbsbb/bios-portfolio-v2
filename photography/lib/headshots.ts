import { galleries } from '@/lib/content';

const from = (id: string, n: number) => galleries.portraits.find((s) => s.id === id)!.photos[n];

/** The photos on the Corporate headshots page. */
export const headshots = {
  team: from('shoot-36', 2),
  arms: from('shoot-36', 0),
  desk: from('shoot-36', 1),
  officer: from('shoot-30', 0),
  officerTwo: from('shoot-30', 1),
  crew: from('shoot-30', 2),
  partners: from('shoot-33', 2),
  stairs: from('shoot-5', 1),
  guitars: from('shoot-48', 0),
  blazer: from('shoot-12', 2),
  velvet: from('shoot-49', 0),
  red: from('shoot-31', 2),
  tablet: from('shoot-29', 0),
  builder: from('shoot-29', 1),
  site: from('shoot-29', 2),
};
