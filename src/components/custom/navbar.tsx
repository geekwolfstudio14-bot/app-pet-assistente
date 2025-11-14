"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Heart, Syringe, DollarSign, Image, Sparkles, MapPinned, Menu, PawPrint } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Início', icon: Home, color: 'from-pink-400 to-rose-400' },
    { href: '/health', label: 'Saúde', icon: Heart, color: 'from-red-400 to-pink-400' },
    { href: '/vaccines', label: 'Vacinas', icon: Syringe, color: 'from-blue-400 to-cyan-400' },
    { href: '/finances', label: 'Finanças', icon: DollarSign, color: 'from-green-400 to-emerald-400' },
    { href: '/gallery', label: 'Galeria', icon: Image, color: 'from-purple-400 to-pink-400' },
    { href: '/assistant', label: 'Assistente Pet', icon: Sparkles, color: 'from-amber-400 to-orange-400' },
    { href: '/places', label: 'Encontre Serviços', icon: MapPinned, color: 'from-indigo-400 to-purple-400' },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-400 via-purple-400 to-indigo-400 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <PawPrint className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              PetPal
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r ' + item.color + ' text-white font-medium shadow-md'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-purple-50 transition-colors"
          >
            <Menu className="w-6 h-6 text-purple-600" />
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r ' + item.color + ' text-white font-medium shadow-md'
                      : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
