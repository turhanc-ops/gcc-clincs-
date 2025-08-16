
import clinics from '../data/clinics.json';

export type Clinic = {
  id: string;
  name: string;
  category: string;
  city: string;
  area: string;
  address: string;
  phone: string;
  website: string;
  google_rating: number;
  open_hours: string;
  featured: boolean;
  sponsored: boolean;
  lat: number;
  lng: number;
};

export const allClinics: Clinic[] = clinics as Clinic[];

export const categories = Array.from(new Set(allClinics.map(c => c.category))).sort();
export const areas = Array.from(new Set(allClinics.map(c => c.area))).sort();

export function filterClinics(q: string, category: string, area: string): Clinic[] {
  let r = allClinics;
  if (category) r = r.filter(x => x.category === category);
  if (area) r = r.filter(x => x.area === area);
  if (q) {
    const lower = q.toLowerCase();
    r = r.filter(x =>
      x.name.toLowerCase().includes(lower) ||
      x.address.toLowerCase().includes(lower) ||
      x.area.toLowerCase().includes(lower) ||
      x.category.toLowerCase().includes(lower)
    );
  }
  return r;
}

export function getById(id: string): Clinic | undefined {
  return allClinics.find(c => c.id === id);
}
