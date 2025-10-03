interface ArticleCardProps {
  id: number;
  title: string;
  description: string;
  author: string;
  urlImage?: string;
}

export default function CardArticle({
  id,
  title,
  description,
  author,
  urlImage,
}: ArticleCardProps) {
  return (
    <div className="max-w-2xl bg-white border border-gray-200 rounded-lg shadow-md overflow-hidden flex transition-transform transform hover:scale-105 hover:shadow-xl duration-300">
      <div className="relative w-48 h-auto flex-shrink-0">
        <img
          className="w-full h-full object-cover"
          src={urlImage || "/default-image.jpg"}
          alt={title}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
          <p className="text-sm text-white truncate">By {author}</p>
        </div>
      </div>
      <div className="p-5 flex flex-col justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-200">
            {title}
          </h2>
          <p className="font-normal text-gray-700 mt-2 line-clamp-3">
            {description}
          </p>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <a
            href={`/articles/${id}`}
            className="text-blue-600 hover:underline font-medium"
          >
            Read more →
          </a>
        </div>
      </div>
    </div>
  );
}
