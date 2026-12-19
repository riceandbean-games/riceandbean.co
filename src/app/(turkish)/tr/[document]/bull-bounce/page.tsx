import { BullBounceLegalPage, legalMetadata, legalStaticParams, resolveLegalDocument } from "@/components/layout/BullBounceLegalPage";

type Props = { params: Promise<{ document: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return legalStaticParams("tr"); }

export async function generateMetadata({ params }: Props) {
  return legalMetadata(resolveLegalDocument((await params).document, "tr"), "tr");
}

export default async function Page({ params }: Props) {
  return <BullBounceLegalPage document={resolveLegalDocument((await params).document, "tr")} language="tr" />;
}
