/**
 * Id do elemento sentinela no fim do hero da landing. `HeroSection` marca-o;
 * `NavbarCtaButton` observa-o para saber quando o hero saiu do ecrã. Os dois
 * ficheiros vivem em pastas diferentes (features/landing vs components/layout)
 * e não têm outra ligação direta — esta constante é o único elo entre eles,
 * para uma renomeação futura não os desligar em silêncio.
 */
export const HERO_SENTINEL_ID = "hero-sentinela";
