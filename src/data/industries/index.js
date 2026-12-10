import { heavyEnergyIndustries } from './energi-berat.js';
import { manufacturingFacilityIndustries } from './manufaktur-fasilitas.js';

export const industryHubs = [
  ...heavyEnergyIndustries,
  ...manufacturingFacilityIndustries,
];

export const industryGroups = [
  {
    id: 'energi-proses-berat',
    nav: 'Energi, Tambang & Konstruksi',
    heading: 'Sektor Berisiko Tinggi: Migas, Tambang, Konstruksi, Kimia & Pembangkit',
    intro: 'Industri dengan potensi bahaya proses, tekanan tinggi, pengangkatan berat, gas beracun, serta rezim pengawasan khusus seperti CSMS, SMKP Minerba, SMKK Konstruksi, dan Kepmenaker 187/1999.',
    sectors: heavyEnergyIndustries,
  },
  {
    id: 'manufaktur-fasilitas',
    nav: 'Manufaktur, Faskes, Logistik & Properti',
    heading: 'Manufaktur, Rumah Sakit, Logistik, Gedung/Hotel & Agroindustri',
    intro: 'Sektor padat karya, layanan publik, rantai pasok, dan agroindustri dengan fokus kepatuhan SMK3 PP 50/2012, ISO 45001, K3RS, SIO Forklift/Boiler, dan riksa uji fasilitas.',
    sectors: manufacturingFacilityIndustries,
  },
];

const bySlug = new Map(industryHubs.map((s) => [s.slug, s]));

export function getIndustryHubsBySlugs(slugs = []) {
  return slugs.map((s) => bySlug.get(s)).filter(Boolean);
}
