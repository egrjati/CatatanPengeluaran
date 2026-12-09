// Kelas Tailwind bersama untuk halaman auth. Token warna ada di index.css

export const inputBase =
  "h-11 w-full rounded-lg border bg-white px-3.5 text-sm text-tinta transition-colors placeholder:text-samar focus:outline-none focus:ring-1";

export const inputClass = (hasError) =>
  `${inputBase} ${
    hasError
      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
      : "border-garis focus:border-tinta focus:ring-tinta"
  }`;

// Tombol utama: oranye robot dengan teks coklat gelap (kontras tinggi)
export const tombolUtama =
  "${tombolDasar} disabled:opacity-50 disabled:cursor-not-allowed flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-robot font-semibold text-layar transition-colors hover:bg-robot-hover";
