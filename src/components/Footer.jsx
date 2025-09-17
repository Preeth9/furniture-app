export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-6 md:px-12 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-bold">Panto</h4>
          <p className="text-gray-400 mt-2">
            Modern furniture solutions to make your home stylish & cozy.
          </p>
        </div>
        <div>
          <h4 className="font-bold">Quick Links</h4>
          <ul className="text-gray-400 space-y-2 mt-2">
            <li>About</li>
            <li>Shop</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold">Follow Us</h4>
          <ul className="text-gray-400 space-y-2 mt-2">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
          </ul>
        </div>
      </div>
      <p className="text-gray-500 text-sm mt-8 text-center">
        © 2025 Panto. All rights reserved.
      </p>
    </footer>
  );
}
