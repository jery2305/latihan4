import { getArticles } from "./services/getarticles";
import CardArticle from "./components/card_article";

// Definisikan tipe Article sesuai properti yang digunakan
interface Article {
  id: number;
  title: string;
  description: string;
  author: string;
  urlImage: string;
}

export default async function ArticlesPage() {
  const articles: Article[] = await getArticles();

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-bold mb-4">Daftar Artikel</h1>
      <ul className="space-y-4">
        {articles.map((article: Article) => (
          <li key={article.id}>
            <CardArticle
              id={article.id}
              title={article.title}
              description={article.description}
              author={article.author}
              urlImage={article.urlImage}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
