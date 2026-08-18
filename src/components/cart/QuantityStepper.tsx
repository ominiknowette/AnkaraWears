import { Minus, Plus } from "lucide-react";

export function QuantityStepper({ value, onChange, label }: { value: number; onChange: (value: number) => void; label: string }) {
  return (
    <div className="inline-flex items-center rounded-[6px] border border-border" aria-label={label}>
      <button className="focus-ring flex h-11 w-11 items-center justify-center disabled:opacity-40" disabled={value <= 1} onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Minus size={16} /></button>
      <span className="w-8 text-center text-sm" aria-live="polite">{value}</span>
      <button className="focus-ring flex h-11 w-11 items-center justify-center" onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Plus size={16} /></button>
    </div>
  );
}
