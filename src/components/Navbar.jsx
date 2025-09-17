import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 md:px-12 py-4 shadow bg-white fixed w-full z-50">
      <h1 className="text-2xl font-bold">Panto</h1>
      <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
        <li className="hover:text-black cursor-pointer">Furniture</li>
        <li className="hover:text-black cursor-pointer">Shop</li>
        <li className="hover:text-black cursor-pointer">About</li>
        <li className="hover:text-black cursor-pointer">Contact</li>
      </ul>
      <ShoppingCart className="cursor-pointer" />
    </nav>
  );
}
