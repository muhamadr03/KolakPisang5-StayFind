import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="font-heading font-bold text-2xl tracking-tight text-brand-600 mb-4 inline-block">
              Stay<span className="text-gray-900">Find</span>
            </Link>
            <p className="text-gray-500 mb-6 max-w-sm">
              Platform pencarian kost terbaik di Indonesia. Temukan hunian nyaman, aman, dan strategis dengan mudah hanya di ujung jari Anda.
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-gray-900 mb-4">StayFind</h3>
            <ul className="space-y-3">
              <li><Link to="/tentang" className="text-gray-500 hover:text-brand-600 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/kost" className="text-gray-500 hover:text-brand-600 transition-colors">Cari Kost</Link></li>
              <li><Link to="/pusat-bantuan" className="text-gray-500 hover:text-brand-600 transition-colors">Pusat Bantuan</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-gray-900 mb-4">Kebijakan</h3>
            <ul className="space-y-3">
              <li><Link to="/syarat" className="text-gray-500 hover:text-brand-600 transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link to="/privasi" className="text-gray-500 hover:text-brand-600 transition-colors">Kebijakan Privasi</Link></li>
              <li><Link to="/faq" className="text-gray-500 hover:text-brand-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} StayFind. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
