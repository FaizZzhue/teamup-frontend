import type { Dispatch, SetStateAction } from 'react';

export interface ResponsApi<T> {
  sukses: boolean;
  pesan: string;
  data: T;
}

export interface ResponsPaginasi<T> {
  sukses: boolean;
  pesan: string;
  data: T[];
  halaman: number;
  batas: number;
  total: number;
  totalHalaman: number;
}

export interface AsyncQueryResult<T> {
  data: T;
  loading: boolean;
  error: string | null;
  setData: Dispatch<SetStateAction<T>>;
  setError: Dispatch<SetStateAction<string | null>>;
  reload: () => void;
}
