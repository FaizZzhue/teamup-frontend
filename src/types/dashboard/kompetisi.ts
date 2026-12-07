export type StatusKompetisi = 'aktif' | 'arsip';

export interface Kompetisi {
  _id: string;
  nama: string;
  penyelenggara: string;
  deskripsi: string;
  kategori: string;
  totalHadiah: string;
  tanggalMulaiDaftar: string | null;
  batasPendaftaran: string;
  ukuranTim: { minimal: number; maksimal: number };
  status: StatusKompetisi;
  disimpanOleh?: string[];
  dibuatOleh?: string | { _id: string; namaLengkap: string; email: string; universitas: string } | null;
  jumlahSimpan?: number;
  sudahDisimpan?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PayloadKompetisi {
  nama: string;
  penyelenggara: string;
  deskripsi: string;
  kategori: string;
  totalHadiah?: string;
  tanggalMulaiDaftar?: string | null;
  batasPendaftaran: string;
  ukuranTim: { minimal: number; maksimal: number };
  status?: StatusKompetisi;
}

export interface QueryKompetisi {
  kategori?: string;
  cari?: string;
  status?: 'aktif' | 'arsip' | 'semua';
  hanyaDisimpan?: boolean;
  urutkan?: string;
  halaman?: number;
  batas?: number;
}
