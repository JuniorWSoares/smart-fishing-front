import { Check, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { ErrorBox } from '../../shared/ui/feedback';

interface DraftSpotFormProps {
  lat: number;
  lng: number;
  isSaving: boolean;
  isError: boolean;
  onSave: (name: string) => void;
  onCancel: () => void;
}

/** Formulário para nomear e salvar um ponto marcado no mapa. */
export function DraftSpotForm({ lat, lng, isSaving, isError, onSave, onCancel }: DraftSpotFormProps) {
  const [name, setName] = useState('');
  const canSave = name.trim().length > 0 && !isSaving;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (canSave) onSave(name.trim());
  };

  return (
    <Card className="p-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-wider text-accent-300 uppercase">Novo local</p>
          <p className="mt-1 font-mono text-xs text-ink-400">
            {lat.toFixed(5)}, {lng.toFixed(5)}
          </p>
          <label className="mt-3 flex flex-col gap-2 text-sm text-ink-300">
            Nome do local
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={120}
              placeholder="Ex.: Represa de Furnas"
              className="rounded-xl border border-surface-700 bg-surface-900 px-4 py-2.5 text-ink-100 placeholder:text-ink-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/25 focus:outline-none"
            />
          </label>
        </div>

        <div className="flex gap-3">
          <Button variant="ghost" onClick={onCancel}>
            <X size={16} />
            Cancelar
          </Button>
          <Button type="submit" disabled={!canSave}>
            <Check size={16} />
            {isSaving ? 'Salvando...' : 'Salvar local'}
          </Button>
        </div>
      </form>

      {isError && <ErrorBox>Não foi possível salvar o local. Tente novamente.</ErrorBox>}
    </Card>
  );
}
