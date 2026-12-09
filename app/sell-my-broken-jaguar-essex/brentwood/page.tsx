import AreaLanding, { areaMetadata } from "@/lib/AreaLanding";
import { BRENTWOOD_PAGE } from "@/lib/jaguar-town-pages";

export const metadata = areaMetadata(BRENTWOOD_PAGE);
export default function BrentwoodJaguarPage() { return <AreaLanding page={BRENTWOOD_PAGE} />; }
