const UKURAN_AVATAR = 160;
const BATAS_KARAKTER = 42000;

export function kompresFotoProfil(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    return Promise.reject(new Error('File harus berupa gambar (JPG, PNG, atau WebP).'));
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
      img.onload = () => {
        const sisi = Math.min(img.width, img.height);
        const sx = (img.width - sisi) / 2;
        const sy = (img.height - sisi) / 2;
        const canvas = document.createElement('canvas');
        canvas.width = UKURAN_AVATAR;
        canvas.height = UKURAN_AVATAR;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Browser tidak mendukung pemrosesan gambar.'));

        ctx.drawImage(img, sx, sy, sisi, sisi, 0, 0, UKURAN_AVATAR, UKURAN_AVATAR);
        let hasil = canvas.toDataURL('image/jpeg', 0.78);
        if (hasil.length > BATAS_KARAKTER) hasil = canvas.toDataURL('image/jpeg', 0.55);
        if (hasil.length > BATAS_KARAKTER) {
          return reject(new Error('Ukuran gambar terlalu besar setelah dikompresi. Gunakan gambar lain atau URL.'));
        }
        resolve(hasil);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}
