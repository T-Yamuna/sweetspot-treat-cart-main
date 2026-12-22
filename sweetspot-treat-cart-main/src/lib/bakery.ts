import truffle from "@/assets/truffle.jpg";
import cupcakes from "@/assets/cupcakes.jpg";
import brownies from "@/assets/brownies.jpg";
import cookies from "@/assets/cookies.jpg";

export const products = [
  { id: "truffle", name: "Chocolate Truffle Cake", category: "Cakes", price: 650, description: "Rich chocolate cake layered with smooth chocolate ganache.", image: truffle },
  { id: "cupcakes", name: "Vanilla Cupcakes", category: "Cupcakes", price: 250, description: "Soft and fluffy vanilla cupcakes with creamy frosting.", image: cupcakes },
  { id: "brownies", name: "Fudgy Brownies", category: "Brownies", price: 180, description: "Deliciously rich and gooey chocolate brownies.", image: brownies },
  { id: "cookies", name: "Choco Chip Cookies", category: "Cookies", price: 150, description: "Freshly baked crispy cookies loaded with chocolate chips.", image: cookies },
];
export function filterProducts(query: string, category: string) {
  const normalized = query.trim().toLowerCase();
  return products.filter((product) => (category === "All" || !["Cakes", "Cupcakes", "Brownies", "Cookies"].includes(category) || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(normalized));
}
