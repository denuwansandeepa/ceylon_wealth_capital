"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface NewsItem {
  title: string;
  image: string;
  slug: string;
}

const newsItems: NewsItem[] = [
  {
    title: "Dehiaththkandiya Branch Opening",
    image: "/assests/dehiaththa.jpg",
    slug: "dehiaththkandiya-branch-opening",
  },
  {
    title: "Polonnaruwa Branch Opening",
    image: "/assests/polonnaruwa.jpg",
    slug: "polonnaruwa-branch-opening",
  },
  {
    title: "Chenkalady Branch Opening",
    image: "/assests/Checn.jpg",
    slug: "chenkalady-branch-opening",
  },
  {
    title: "Batticolo Branch Opening",
    image: "/assests/baticolo.jpg",
    slug: "batticolo-branch-opening",
  },
];

const ITEMS_PER_PAGE = 4;

export default function NewsSection() {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(newsItems.length / ITEMS_PER_PAGE);

  const visibleItems = newsItems.slice(
    page * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE + ITEMS_PER_PAGE
  );

  return (
    <div className="relative px-6 py-10">
      {/* Left Arrow */}
      {page > 0 && (
        <button
          onClick={() => setPage(page - 1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow hover:bg-blue-100"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      {/* Right Arrow */}
      {page < totalPages - 1 && (
        <button
          onClick={() => setPage(page + 1)}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white p-3 rounded-full shadow hover:bg-blue-100"
        >
          <ChevronRight size={28} />
        </button>
      )}

      {/* News Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {visibleItems.map((news) => (
          <div
            key={news.slug}
            className="bg-blue-100 p-4 rounded-2xl shadow-md border border-blue-500 hover:shadow-xl flex flex-col"
          >
            <div className="w-full h-56 overflow-hidden rounded-2xl mb-4">
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
              {news.title}
            </h3>

            <Link
              href={`/news/${news.slug}`}
              className="mt-auto mx-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              More Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
