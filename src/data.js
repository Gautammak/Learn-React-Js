export const employees = Array.from({ length: 50000 }, (_, i) => ({
  id: i,
  name: `Employee ${i + 1}`,
  department: ["IT", "HR", "Sales"][i % 3],
}));