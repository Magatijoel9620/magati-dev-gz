export const projectArchiveFilters = [
  { label: "All work", value: "All" },
  { label: "Products", value: "Product" },
  { label: "Client work", value: "Client work" },
  { label: "Automation", value: "Automation" },
  { label: "Starters", value: "Starter" },
  { label: "Concepts", value: "Concept" },
  { label: "Websites", value: "Website" },
] as const;

export function getProjectArchiveFilterId(value: string) {
  const slug = value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `project-category-${slug}`;
}
