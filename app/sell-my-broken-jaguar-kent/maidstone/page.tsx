import AreaLanding, { areaMetadata } from "@/lib/AreaLanding";
import { MAIDSTONE_PAGE } from "@/lib/jaguar-town-pages";

export const metadata = areaMetadata(MAIDSTONE_PAGE);
export default function MaidstoneJaguarPage() { return <AreaLanding page={MAIDSTONE_PAGE} />; }
