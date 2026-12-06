import { Suspense } from "react";
import { ArticleList } from "@/components/studio/ArticleList";

export const metadata = { title: "Matérias · Stories" };

export default function ArticlesPage() {
  return <Suspense fallback={null}><ArticleList /></Suspense>;
}
