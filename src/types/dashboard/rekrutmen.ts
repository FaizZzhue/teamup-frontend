import type { Pengguna } from '../auth';
import type { Kompetisi } from './kompetisi';
import type { Tim } from './tim';

export type TingkatKomitmen = 'Rendah' | 'Sedang' | 'Tinggi' | 'Sprint Hackathon';
export type StatusRekrutmen = 'terbuka' | 'ditutup';
export type StatusPelamar = 'menunggu' | 'diterima' | 'ditolak';

export interface PeranDibutuhkan {
  _id?: string;
  namaPeran: string;
  keahlianDibutuhkan: string[];
  kuota: number;
  terisi: number;
}

export interface Pelamar {
  _id: string;
  pengguna: string | Pengguna;
  peranDilamar: string;
  pesanMotivasi: string;
  tautanPortofolio: string;
  status: StatusPelamar;
  tanggalLamar: string;
}

export interface Rekrutmen {
  _id: string;
  judul: string;
  deskripsi: string;
  ketua: string | Pengguna;
  tim: string | Tim | null;
  kompetisi: string | Kompetisi;
  peranDibutuhkan: PeranDibutuhkan[];
  komitmen: TingkatKomitmen;
  status: StatusRekrutmen;
  pelamar: Pelamar[];
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadBuatRekrutmen {
  judul: string;
  deskripsi: string;
  kompetisi: string;
  peranDibutuhkan: Array<{ namaPeran: string; keahlianDibutuhkan: string[]; kuota: number }>;
  komitmen: TingkatKomitmen;
  namaTim?: string;
  deskripsiTim?: string;
  peranKetua?: string;
}

export interface PayloadLamarRekrutmen {
  peranDilamar: string;
  pesanMotivasi: string;
  tautanPortofolio?: string;
}

export interface PayloadProsesPelamar {
  status: 'diterima' | 'ditolak';
}

export interface QueryRekrutmen {
  kategori?: string;
  komitmen?: TingkatKomitmen | '';
  status?: 'terbuka' | 'ditutup' | 'semua';
  kompetisi?: string;
  cari?: string;
  urutkan?: string;
  halaman?: number;
  batas?: number;
}

export interface DraftPeran {
  namaPeran: string;
  keahlian: string;
  kuota: number;
}
