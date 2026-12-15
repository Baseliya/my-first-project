import { MONTHS_NOM, type ChronoFilter } from '../utils/chronology';

interface Props {
  value: ChronoFilter;
  onChange: (f: ChronoFilter) => void;
  years: number[]; academicYears: string[]; categories: string[];
}
const num = (v: string) => (v ? Number(v) : null);

/** Фільтри: календарний рік, навчальний рік, місяць, категорія. */
export function ChronoFilters({ value, onChange, years, academicYears, categories }: Props) {
  const set = (p: Partial<ChronoFilter>) => onChange({ ...value, ...p });
  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()} aria-label="Фільтри">
      <label>Рік
        <select value={value.year ?? ''} onChange={(e) => set({ year: num(e.target.value) })}>
          <option value="">Усі</option>{years.map((y) => <option key={y}>{y}</option>)}
        </select></label>
      <label>Навчальний рік
        <select value={value.academicYear ?? ''} onChange={(e) => set({ academicYear: e.target.value || null })}>
          <option value="">Усі</option>{academicYears.map((y) => <option key={y}>{y}</option>)}
        </select></label>
      <label>Місяць
        <select value={value.month ?? ''} onChange={(e) => set({ month: num(e.target.value) })}>
          <option value="">Усі</option>{MONTHS_NOM.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select></label>
      <label>Категорія
        <select value={value.category ?? ''} onChange={(e) => set({ category: e.target.value || null })}>
          <option value="">Усі</option>{categories.map((c) => <option key={c}>{c}</option>)}
        </select></label>
      <button type="button" className="btn btn--ghost btn--sm" onClick={() => onChange({})}>Скинути</button>
    </form>
  );
}
