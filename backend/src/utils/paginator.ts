export function paginate(items: any[], page: number, perPage: number) {
  const total = items.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;

  return {
    data: items.slice(start, start + perPage),
    pagination: {
      total,
      page,
      per_page: perPage,
      total_pages: totalPages,
    },
  };
}
