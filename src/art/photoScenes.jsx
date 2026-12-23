/* =====================================================================
   Har chapter ka photo scene: kaunsi photo, kaunsa samay (mood),
   aur upar kaunse animated effects.
   Coordinates = photo ke andar % (x, y).
   ===================================================================== */
import { PhotoScene, FX } from './photo';

const {
  Shimmer, SunGlow, FlyingBirds, Sparkles, StarField, SkyLanterns, WindowGlow, FloatingDiyas, Fireworks, Garlands, Mist, LightSweep,
} = FX;

// Udaipur lake palace (sunset): mahal ki khidkiyon ki roshni (raat ke liye)
const PALACE_WINDOWS = [
  [4, 56, 92, 5],
  [6, 61, 86, 5],
  [8, 66, 82, 5],
];
const LAKE_DIYAS = [
  [14, 84, 30],
  [30, 90, 36],
  [47, 82, 26],
  [62, 92, 38],
  [78, 86, 30],
  [90, 94, 34],
];

/* 1. Hero: Udaipur ka mahal, sunehri shaam */
export const HeroPhoto = () => (
  <PhotoScene
    photo="palace"
    mood="warm"
    fx={[
      <SunGlow key="sun" x={72} y={46} size={80} />,
      <Mist key="mist" top={64} height={16} />,
      <Shimmer key="lake" top={74} height={26} strength={0.65} />,
      <FlyingBirds key="birds" top={6} spread={24} color="#4a2a28" seed={4} />,
      <Sparkles key="sp" top={72} height={28} count={16} seed={2} />,
    ]}
  />
);

/* 2. Naam: nakkashidaar jharokhe se Lake Palace */
export const NamesPhoto = () => (
  <PhotoScene
    photo="arch"
    mood="warm"
    fx={[
      <SunGlow key="sun" x={79} y={40} size={55} />,
      <Shimmer key="lake" top={52} height={34} strength={0.6} />,
      <FlyingBirds key="birds" top={16} spread={16} color="#5a3a3a" count={5} scale={0.7} seed={8} />,
      <Sparkles key="sp" top={10} height={40} count={14} seed={5} />,
    ]}
  />
);

/* 3. Parivar: City Palace aur haathi */
export const FamilyPhoto = () => (
  <PhotoScene
    photo="city"
    mood="day"
    fx={[
      <SunGlow key="sun" x={27} y={31} size={60} color="255,244,214" />,
      <FlyingBirds key="birds" top={3} spread={20} color="#2b2b38" count={6} seed={12} />,
      <LightSweep key="sweep" />,
    ]}
  />
);

/* ---- Functions ---- */

/* Ganesh Sthapna & Haldi: jharokha, peela-sunehra din */
const HaldiPhoto = () => (
  <PhotoScene
    photo="window"
    mood="warm"
    shade="light"
    fx={[
      <SunGlow key="sun" x={62} y={26} size={60} color="255,214,120" />,
      <Shimmer key="lake" top={44} height={26} strength={0.55} />,
      <Sparkles key="sp" top={0} height={100} count={26} seed={21} color="#ffd34d" />,
      <Garlands key="g" />,
    ]}
  />
);

/* Rudu Mameru: Hawa Mahal, Jaipur */
const MameruPhoto = () => (
  <PhotoScene
    photo="hawa"
    mood="day"
    shade="light"
    fx={[
      <FlyingBirds key="birds" top={0} spread={32} count={11} color="#5b4036" seed={31} scale={1.1} />,
      <LightSweep key="sweep" />,
      <Sparkles key="sp" top={38} height={62} count={16} seed={6} color="#fff0d0" />,
    ]}
  />
);

/* Grahshanti: City Palace, sandhya ki aarti jaisi roshni */
const HavanPhoto = () => (
  <PhotoScene
    photo="city"
    mood="dusk"
    fx={[
      <SunGlow key="sun" x={27} y={31} size={70} color="255,150,80" />,
      <Sparkles key="emb" top={45} height={55} count={22} seed={41} color="#ffb36b" />,
      <FloatingDiyas key="d" items={[[8, 92, 34], [26, 95, 30], [74, 95, 30], [92, 92, 34]]} />,
    ]}
  />
);

/* Suruchi Bhojan: raat me jagmagata mahal */
const BhojanPhoto = () => (
  <PhotoScene
    photo="palace"
    mood="night"
    fx={[
      <StarField key="stars" height={42} count={46} seed={13} />,
      <WindowGlow key="win" spots={PALACE_WINDOWS} />,
      <Shimmer key="lake" top={74} height={26} strength={0.35} />,
      <FloatingDiyas key="d" items={LAKE_DIYAS} />,
      <SkyLanterns key="lan" count={6} seed={9} />,
    ]}
  />
);

/* Jaan Prasthan: haathi, aatishbaazi */
const JaanPhoto = () => (
  <PhotoScene
    photo="city"
    mood="dusk"
    fx={[
      <Fireworks
        key="fw"
        items={[
          [36, 46, 230, '#ffd45a', 0],
          [66, 40, 200, '#ff7aa8', 1.2],
          [50, 58, 180, '#7ad7ff', 2.4],
          [30, 62, 150, '#c6a2ff', 1.8],
          [70, 60, 160, '#ffb36b', 0.6],
        ]}
      />,
      <Sparkles key="sp" top={0} height={50} count={18} seed={17} />,
      <Garlands key="g" />,
    ]}
  />
);

/* Shubh Lagna: subah ka jharokha, phoolon ki maala */
const LagnaPhoto = () => (
  <PhotoScene
    photo="arch"
    mood="warm"
    fx={[
      <SunGlow key="sun" x={79} y={40} size={60} />,
      <Shimmer key="lake" top={52} height={34} strength={0.6} />,
      <Sparkles key="sp" top={8} height={80} count={24} seed={23} />,
      <Garlands key="g" />,
    ]}
  />
);

export const EVENT_PHOTOS = {
  haldi: HaldiPhoto,
  mameru: MameruPhoto,
  havan: HavanPhoto,
  bhojan: BhojanPhoto,
  jaan: JaanPhoto,
  lagna: LagnaPhoto,
};

/* Tahuko: jharokhe ki baithak, jheel ka nazara */
export const TahukoPhoto = () => (
  <PhotoScene
    photo="window"
    mood="day"
    shade="light"
    fx={[<Shimmer key="lake" top={44} height={26} strength={0.5} />, <SunGlow key="sun" x={62} y={26} size={50} color="255,236,200" rays={false} />]}
  />
);

/* Pet: Hawa Mahal ke kabootar */
export const PetPhoto = () => (
  <PhotoScene
    photo="hawa"
    mood="warm"
    shade="light"
    fx={[<FlyingBirds key="birds" top={0} spread={30} count={9} color="#5b4036" seed={51} />, <Sparkles key="sp" top={30} height={70} count={14} seed={52} color="#ffe0f0" />]}
  />
);

/* Countdown: raat, aatishbaazi aur laaltein */
export const CountdownPhoto = () => (
  <PhotoScene
    photo="palace"
    mood="night"
    fx={[
      <StarField key="stars" height={45} count={50} seed={61} />,
      <Fireworks
        key="fw"
        items={[
          [32, 56, 210, '#ffd45a', 0.3],
          [68, 52, 230, '#ff7aa8', 1.5],
          [50, 64, 170, '#7ad7ff', 2.6],
        ]}
      />,
      <WindowGlow key="win" spots={PALACE_WINDOWS} />,
      <Shimmer key="lake" top={74} height={26} strength={0.35} />,
      <SkyLanterns key="lan" count={7} seed={62} />,
    ]}
  />
);

/* Closing: jharokhe se sandhya, diye aur laaltein */
export const ClosingPhoto = () => (
  <PhotoScene
    photo="arch"
    mood="dusk"
    fx={[
      <Shimmer key="lake" top={52} height={34} strength={0.45} />,
      <FloatingDiyas key="d" items={[[22, 80, 30], [38, 86, 34], [56, 78, 26], [70, 84, 32], [84, 80, 28]]} />,
      <SkyLanterns key="lan" count={6} seed={71} from={60} />,
      <Sparkles key="sp" top={10} height={45} count={14} seed={72} />,
    ]}
  />
);
