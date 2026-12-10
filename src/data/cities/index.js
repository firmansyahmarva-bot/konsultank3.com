import { jabodetabekBantenCities } from './jabodetabek-banten.js';
import { jawaCities } from './jawa.js';
import { sumatraCities } from './sumatra.js';
import { kalimantanSulawesiCities } from './kalimantan-sulawesi.js';

export const cityHubs = [
  ...jabodetabekBantenCities,
  ...jawaCities,
  ...sumatraCities,
  ...kalimantanSulawesiCities,
];

export const cityGroups = [
  {
    id: 'jabodetabek-banten',
    nav: 'Jabodetabek & Banten',
    heading: 'Jakarta, Cikarang–Bekasi–Karawang, Tangerang, dan Cilegon–Serang',
    intro: 'Koridor perkantoran, gedung bertingkat, manufaktur otomotif/elektronik terbesar, hingga klaster petrokimia dan baja nasional.',
    cities: jabodetabekBantenCities,
  },
  {
    id: 'jawa',
    nav: 'Jawa Barat, Tengah & Timur',
    heading: 'Bandung Raya, Semarang–Kendal–Batang, dan Surabaya–Gresik–Sidoarjo',
    intro: 'Dari sentra rumah sakit, laboratorium, dan pabrik tekstil/farmasi hingga kawasan pabrik relokasi baru di Jateng serta smelter dan pelabuhan besar Jawa Timur.',
    cities: jawaCities,
  },
  {
    id: 'sumatra',
    nav: 'Sumatra & Kepri',
    heading: 'Medan, Batam, Pekanbaru–Dumai, dan Palembang',
    intro: 'Pusat pabrik kelapa sawit (PKS), galangan kapal dan offshore, migas dan kilang, hingga tambang batubara dan energi Sumatra.',
    cities: sumatraCities,
  },
  {
    id: 'kalimantan-sulawesi',
    nav: 'Kalimantan & Sulawesi',
    heading: 'Balikpapan–IKN, Samarinda–Kutai, Makassar, dan Morowali–Kendari',
    intro: 'Gerbang energi dan proyek IKN, tambang batubara Kalimantan, pusat konstruksi Indonesia Timur, serta koridor nikel dan smelter Sulawesi.',
    cities: kalimantanSulawesiCities,
  },
];

const bySlug = new Map(cityHubs.map((c) => [c.slug, c]));

export function getCityHubsBySlugs(slugs = []) {
  return slugs.map((s) => bySlug.get(s)).filter(Boolean);
}
