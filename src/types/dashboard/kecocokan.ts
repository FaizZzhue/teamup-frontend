import type { Pengguna } from '../auth';
import type { Rekrutmen } from './rekrutmen';
import type { Tim } from './tim';

export type StatusKecocokan = 'menunggu' | 'diterima' | 'ditolak';

export interface Kecocokan {
  _id: string;
  pengirim: string | Pengguna;
  penerima: string | Pengguna;
  tim: string | Tim | null;
  rekrutmen: string | Rekrutmen | null;
  skorKecocokan: number;
  pesan: string;
  status: StatusKecocokan;
  createdAt?: string;
  updatedAt?: string;
}

export interface DaftarKecocokan {
  masuk: Kecocokan[];
  keluar: Kecocokan[];
  totalMasuk: number;
  totalKeluar: number;
}

export interface PayloadUndangKecocokan {
  idPenerima: string;
  idTim?: string;
  idRekrutmen?: string;
  pesan?: string;
}

export interface PayloadResponKecocokan {
  status: 'diterima' | 'ditolak';
  peran?: string;
}
