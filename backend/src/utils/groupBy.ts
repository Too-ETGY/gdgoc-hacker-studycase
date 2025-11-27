export function groupByCategory(menus: any[], mode: string, perCategory?: number) {
  const grouped: Record<string, any> = {};

  if (mode === "count") {
    menus.forEach((m) => {
      grouped[m.category] = (grouped[m.category] || 0) + 1;
    });
  }

  if (mode === "list") {
    menus.forEach((m) => {
      if (!grouped[m.category]) grouped[m.category] = [];

      if (!perCategory || grouped[m.category].length < perCategory) {
        grouped[m.category].push({
          id: m.id,
          name: m.name,
          category: m.category,
          price: m.price,
        });
      }
    });
  }

  return grouped;
}
