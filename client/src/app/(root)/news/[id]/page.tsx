import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { notFound } from "next/navigation";
import Image from "next/image";
import { getNewsById } from "@/services/newsApi";

interface NewsPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function NewsPage({ params }: NewsPageProps) {
  const { id: newsId } = await params;
  
  const news = await getNewsById(newsId);
  
  if (!news) {
    notFound();
  }

  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: "Tin tức",
      href: "/news",
    },
    {
      label: news.title,
    },
  ];

  const formattedDate = news.createdAt 
    ? new Date(news.createdAt).toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* News Content */}
        <article className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {news.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              {news.author && (
                <span className="flex items-center gap-1">
                  <span>👤</span>
                  <span>{news.author}</span>
                </span>
              )}
              {formattedDate && (
                <span className="flex items-center gap-1">
                  <span>📅</span>
                  <span>{formattedDate}</span>
                </span>
              )}
              <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                {news.category === 'tech' ? 'Công nghệ' : 'Tin tức'}
              </span>
            </div>
          </div>

          {/* Featured Image */}
          {news.image?.url && (
            <div className="w-full h-96 relative">
              <Image
                src={news.image.url}
                alt={news.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Excerpt */}
          {news.excerpt && (
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
              <p className="text-lg text-gray-700 italic">{news.excerpt}</p>
            </div>
          )}

          {/* Content */}
          <div className="px-6 py-8">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: news.content }}
            />
          </div>
        </article>
      </div>
    </div>
  );
}

