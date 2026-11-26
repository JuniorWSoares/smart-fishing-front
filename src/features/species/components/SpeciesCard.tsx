import { Fish } from 'lucide-react';
import { Badge, Tag } from '../../../shared/ui/Badge';
import { Card } from '../../../shared/ui/Card';
import { ProgressBar } from '../../../shared/ui/ProgressBar';
import { cn, getActivity, TONE_BADGE, TONE_BG, TONE_TEXT } from '../../../shared/lib/utils';
import type { SpeciesScore } from '../../../shared/types';
import { SPECIES_IMAGES } from '../species-images';

interface SpeciesCardProps {
  species: SpeciesScore;
  spotName: string;
}

/** Card de uma espécie: foto, score no local atual, iscas sugeridas e dica. */
export function SpeciesCard({ species, spotName }: SpeciesCardProps) {
  const activity = getActivity(species.score);
  const image = SPECIES_IMAGES[species.slug];

  return (
    <Card className="flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex items-center gap-3">
        {image ? (
          <img
            src={image}
            alt=""
            loading="lazy"
            className="h-14 w-14 shrink-0 rounded-xl object-cover ring-1 ring-surface-700"
          />
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-surface-800 text-accent-400">
            <Fish size={22} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-ink-100">{species.name}</p>
          <p className="truncate text-xs italic text-ink-400">{species.scientific_name}</p>
        </div>

        <Badge className={TONE_BADGE[activity.tone]}>{activity.label}</Badge>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className={cn('font-medium', TONE_TEXT[activity.tone])}>Agora em {spotName}</span>
          <span className="text-ink-300">{Math.round(species.score)}/100</span>
        </div>
        <ProgressBar value={species.score} barClassName={TONE_BG[activity.tone]} />
      </div>

      {species.baits.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {species.baits.map((bait) => (
            <Tag key={bait}>{bait}</Tag>
          ))}
        </div>
      )}

      <p className="text-xs leading-relaxed text-ink-400 italic">{species.tip}</p>
    </Card>
  );
}
