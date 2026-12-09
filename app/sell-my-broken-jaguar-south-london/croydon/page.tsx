import AreaLanding, { areaMetadata } from "@/lib/AreaLanding";
import { CROYDON_PAGE } from "@/lib/jaguar-town-pages";

export const metadata = areaMetadata(CROYDON_PAGE);
export default function CroydonJaguarPage() { return <AreaLanding page={CROYDON_PAGE} />; }
