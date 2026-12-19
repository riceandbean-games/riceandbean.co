import { BullBounceLegalPage, legalMetadata, legalStaticParams, resolveLegalDocument } from "@/components/layout/BullBounceLegalPage";

type Props = { params: Promise<{ document: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return legalStaticParams("en"); }

export async function generateMetadata({ params }: Props) {
  return legalMetadata(resolveLegalDocument((await params).document, "en"), "en");
}

export default async function Page({ params }: Props) {
  return <BullBounceLegalPage document={resolveLegalDocument((await params).document, "en")} language="en" />;
}
