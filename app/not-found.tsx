import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <p className="text-6xl">🔍</p>
      <h1 className="mt-6 text-2xl font-bold text-gray-900 dark:text-white">
        页面未找到
      </h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        抱歉，你访问的页面不存在。
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-primary-600 px-6 py-3 font-medium text-white hover:bg-primary-700"
      >
        返回首页
      </Link>
    </div>
  );
}
