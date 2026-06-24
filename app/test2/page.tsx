export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{
    fName?: string;
    lName?: string;
    search?: string;
  }>;
}) {
  const params = await searchParams;

  const query = new URLSearchParams({
    fName: params.fName ?? "",
    lName: params.lName ?? "",
    search: params.search ?? "",
  });

  const response = await fetch(
    `http://localhost:3000/api/profile?${query.toString()}`
  );

  const data = await response.json();

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}


