"use client";

import { useRouter } from "next/navigation";
import React from "react";

export function BlogSearchForm() {
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const search = formData.get("search");
    if (typeof search === "string" && search.trim()) {
      router.push(`/blog/search?search=${encodeURIComponent(search)}`);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="flex gap-2 items-center my-4">
      <input
        type="text"
        name="search"
        placeholder="Search term"
        required
        className="p-2 rounded border border-gray-300 flex-1"
      />
      <button
        type="submit"
        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}
