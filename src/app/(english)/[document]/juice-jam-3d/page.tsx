import { notFound } from "next/navigation";
import { BullBounceLegalPage, gameMetadata } from "@/components/layout/BullBounceLegalPage";
import { juiceDocuments, juiceRoutes, type JuiceDocument } from "@/config/juiceJamLegal";

const language = "en";
type Props = { params: Promise<{ document: string }> };
const slug = (key: JuiceDocument) => juiceRoutes[key][language].split("/").at(-3);
export const dynamicParams = false;

export function generateStaticParams() {
  return juiceDocuments.map((key) => ({ document: slug(key) }));
}

async function resolve({ params }: Props) {
  const { document } = await params;
  return juiceDocuments.find((key) => slug(key) === document) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return gameMetadata({ juice: true, document: await resolve(props) }, language);
}

export default async function Page(props: Props) {
  return <BullBounceLegalPage juice document={await resolve(props)} language={language} />;
}
