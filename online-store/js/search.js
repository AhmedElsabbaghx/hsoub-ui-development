// Products whose name or category contains the text; empty text gives no results.
export function searchProducts(products, text) {
  const wanted = text.trim();
  if (!wanted) return [];
  return products.filter(({ name, category }) => name.includes(wanted) || category.includes(wanted));
}
