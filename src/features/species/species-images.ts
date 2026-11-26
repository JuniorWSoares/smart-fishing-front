import lambari from '../../assets/species/lambari.jpg';
import piau from '../../assets/species/piau.jpg';
import traira from '../../assets/species/traira.jpg';
import tucunare from '../../assets/species/tucunare.jpg';

/** Imagem de cada espécie, indexada pelo slug vindo da API. */
export const SPECIES_IMAGES: Readonly<Record<string, string>> = {
  tucunare,
  traira,
  lambari,
  piau,
};
