import JaguarFaultLanding, { jaguarFaultMetadata } from "@/lib/jaguar-fault-landing";
import { FPACE_CHAIN_PAGE } from "@/lib/jaguar-fault-pages";

export const metadata = jaguarFaultMetadata(FPACE_CHAIN_PAGE);
export default function JaguarFPaceTimingChainPage() { return <JaguarFaultLanding page={FPACE_CHAIN_PAGE} />; }
