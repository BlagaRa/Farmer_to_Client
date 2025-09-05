import React from "react";

function Footer() {
  return (
    <footer className="bg-[#393E46] text-white mt-10">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* --- About --- */}
        <div>
          <h3 className="text-xl font-bold mb-4">About EcoFarm</h3>
          <p className="text-gray-300 text-sm">
            EcoFarm is your online marketplace for fresh farm products directly from trusted local farmers. 
            We provide high-quality, organic, and sustainable products to ensure a healthy lifestyle for you and your family.
          </p>
        </div>

        {/* --- Contact --- */}
        <div>
          <h3 className="text-xl font-bold mb-4">Contact</h3>
          <p className="text-gray-300 text-sm">Phone: <a href="tel:+40712345678" className="hover:text-[#00ADB5] transition">+40 712 345 678</a></p>
          <p className="text-gray-300 text-sm">Email: <a href="mailto:support@ecofarm.com" className="hover:text-[#00ADB5] transition">support@ecofarm.com</a></p>
          <p className="text-gray-300 text-sm">Address: Str. Exemplu 123, București, Romania</p>
        </div>

        {/* --- Useful Links --- */}
        <div>
          <h3 className="text-xl font-bold mb-4">Useful Links</h3>
          <ul className="text-gray-300 text-sm space-y-2">
            <li><a href="/terms" className="hover:text-[#00ADB5] transition">Terms & Conditions</a></li>
            <li><a href="/privacy" className="hover:text-[#00ADB5] transition">Privacy Policy</a></li>
            <li><a href="/contact" className="hover:text-[#00ADB5] transition">Contact Us</a></li>
            <li><a href="/about" className="hover:text-[#00ADB5] transition">About Us</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} EcoFarm. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
