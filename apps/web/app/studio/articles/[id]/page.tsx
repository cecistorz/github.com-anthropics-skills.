import { notFound } from "next/navigation";
import { ArticleEditor } from "@/components/studio/ArticleEditor";

export const metadata = { title: "Editar · Edit" };

export default async function EditArticlePage({ params }: PageProps<"/studio/articles/[id]">) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  return <ArticleEditor key={id} id={id} />;
}
