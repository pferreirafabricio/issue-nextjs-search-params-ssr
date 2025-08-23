import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Blog",
};

export default async function BlogSearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedSearchParams = await searchParams;

  console.log("Resolved Search Params:", resolvedSearchParams);

  return (
    <div>
      <h1>Blog Search</h1>
      <pre>{JSON.stringify(resolvedSearchParams, null, 2)}</pre>
    </div>
  );
}
