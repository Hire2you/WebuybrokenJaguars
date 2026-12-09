import JaguarFaultLanding, { jaguarFaultMetadata } from "@/lib/jaguar-fault-landing";
import { XE_CHAIN_PAGE } from "@/lib/jaguar-fault-pages";

export const metadata = jaguarFaultMetadata(XE_CHAIN_PAGE);
export default function JaguarXETimingChainPage() { return <JaguarFaultLanding page={XE_CHAIN_PAGE} />; }
