import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTools, getToolBySlug, getCategoryLabel, getCategoryEmoji } from "@/lib/tools";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const tools = getAllTools();
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};

  return {
    title: tool.name,
    description: tool.description,
    openGraph: {
      title: `${tool.name} - AI Radar`,
      description: tool.description,
      type: "article",
      url: `https://ai-radar.vercel.app/tool/${tool.slug}`,
    },
    twitter: {
      card: "summary",
      title: `${tool.name} - AI Radar`,
      description: tool.description,
    },
  };
}

export default function ToolPage({ params }: PageProps) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <li>
            <Link href="/" className="hover:text-primary-600 dark:hover:text-primary-400">
              首页
            </Link>
          </li>
          <li>/</li>
          <li className="text-gray-900 dark:text-white">{tool.name}</li>
        </ol>
      </nav>

      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            {tool.name}
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-400">
            {getCategoryEmoji(tool.category)} {getCategoryLabel(tool.category)}
          </span>
          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              tool.isFree
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
            }`}
          >
            {tool.isFree ? "免费" : "付费"}
          </span>
        </div>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          {tool.description}
        </p>
      </div>

      {/* CTA */}
      <div className="mb-8">
        <a
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-medium text-white transition-colors hover:bg-primary-700"
        >
          访问官网 →
        </a>
      </div>

      {/* Features */}
      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
          ✨ 主要特点
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {tool.features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 rounded-lg bg-gray-50 px-4 py-2.5 dark:bg-gray-900"
            >
              <span className="text-primary-600 dark:text-primary-400">✓</span>
              <span className="text-gray-700 dark:text-gray-300">{feature}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {tool.faq.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
            ❓ 常见问题
          </h2>
          <div className="space-y-4">
            {tool.faq.map((item, index) => (
              <details
                key={index}
                className="group rounded-lg border border-gray-200 dark:border-gray-800"
              >
                <summary className="flex cursor-pointer items-center justify-between px-4 py-3 font-medium text-gray-900 dark:text-white">
                  {item.question}
                  <span className="text-gray-400 transition-transform group-open:rotate-180">
                    ▼
                  </span>
                </summary>
                <div className="border-t border-gray-200 px-4 py-3 text-gray-600 dark:border-gray-800 dark:text-gray-400">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.description,
            url: tool.url,
            applicationCategory: "AI Tool",
            offers: {
              "@type": "Offer",
              price: tool.isFree ? "0" : "",
              priceCurrency: "USD",
            },
          }),
        }}
      />

      {/* Back */}
      <div className="mt-8 border-t border-gray-200 pt-8 dark:border-gray-800">
        <Link
          href="/"
          className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
        >
          ← 返回工具列表
        </Link>
      </div>
    </div>
  );
}
