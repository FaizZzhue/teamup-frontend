export type PeranPengguna = 'mahasiswa' | 'admin';

export interface PortofolioItem {
  _id?: string;
  judul: string;
  deskripsi: string;
  kategori: string;
  tautan: string;
}

export interface RiwayatKompetisiItem {
  _id?: string;
  kompetisi: string | { _id: string; nama: string; penyelenggara?: string; kategori?: string; batasPendaftaran?: string } | null;
  namaKompetisi: string;
  pencapaian: string;
  peran: string;
  tahun?: number;
}

export interface PenggunaRingkas {
  id: string;
  namaLengkap: string;
  email: string;
  peran: PeranPengguna;
  universitas: string;
  fakultas: string;
  jurusan: string;
  fotoProfil?: string;
  spesialisasi: string;
  tersedia: boolean;
  kekuatanProfil: number;
}

export interface Pengguna {
  _id: string;
  namaLengkap: string;
  email: string;
  peran: PeranPengguna;
  universitas: string;
  fakultas: string;
  jurusan: string;
  bio: string;
  fotoProfil?: string;
  spesialisasi: string;
  keahlian: string[];
  portofolio: PortofolioItem[];
  riwayatKompetisi: RiwayatKompetisiItem[];
  jumlahDukungan: number;
  tersedia: boolean;
  kekuatanProfil?: number;
  fieldBelumLengkap?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface KandidatTalenta extends Pengguna {
  skorKecocokan: number;
  keahlianCocok: string[];
  minatCocok: string[];
  kekuatanProfil: number;
}

export interface PayloadDaftar {
  namaLengkap: string;
  email: string;
  kataSandi: string;
  universitas: string;
  fakultas: string;
  jurusan: string;
  bio?: string;
  fotoProfil?: string;
  spesialisasi?: string;
  keahlian?: string[];
}

export interface PayloadMasuk {
  email: string;
  kataSandi: string;
}

export interface DataAutentikasi {
  token: string;
  pengguna: PenggunaRingkas;
}

export interface PayloadUbahProfil {
  namaLengkap?: string;
  universitas?: string;
  fakultas?: string;
  jurusan?: string;
  bio?: string;
  fotoProfil?: string;
  spesialisasi?: string;
  keahlian?: string[];
  tersedia?: boolean;
  tambahPortofolio?: Omit<PortofolioItem, '_id'>;
  hapusIdPortofolio?: string;
}

export interface QueryTalenta {
  cari?: string;
  keahlian?: string;
  universitas?: string;
  hanyaTersedia?: boolean;
  skorMinimal?: number;
  urutkan?: string;
  halaman?: number;
  batas?: number;
}

export interface QueryPengguna {
  peran?: PeranPengguna | '';
  universitas?: string;
  cari?: string;
  urutkan?: string;
  halaman?: number;
  batas?: number;
}

export interface AuthContextValue {
  pengguna: Pengguna | null;
  memuatSesi: boolean;
  login: (payload: PayloadMasuk) => Promise<void>;
  register: (payload: PayloadDaftar) => Promise<void>;
  logout: () => void;
  muatUlangProfil: () => Promise<void>;
}
