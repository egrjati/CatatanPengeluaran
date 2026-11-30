import { ChevronDown } from "lucide-react";

// Dropdown kategori, gaya sama dengan SearchInput
function CategoryFilter({ categories, onPilih, kategoriAktive }) {
  return (
    <div className="relative shrink-0">
      <select
        value={kategoriAktive}
        onChange={(e) => onPilih(e.target.value)}
        aria-label="Filter kategori"
        className="cursor-pointer appearance-none rounded-xl border-2 border-neutral-900 bg-white py-2 pl-3 pr-9 font-angka text-xs font-bold text-neutral-900 shadow-[3px_3px_0_#171717] outline-none transition focus:-translate-y-0.5 focus:shadow-[5px_5px_0_#171717]"
      >
        <option value="">Semua</option>
        {categories.map((kategori) => (
          <option key={kategori.id} value={kategori.id}>
            {kategori.namaCategory}
          </option>
        ))}
      </select>

      {/* Ikon panah */}
      <ChevronDown
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-900"
        strokeWidth={2.5}
      />
    </div>
  );
}
export default CategoryFilter;
