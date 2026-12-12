"use client";

import Image from "@/components/common/AppImage";
import { Link } from "@tanstack/react-router";
import {
  ArrowUp,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import Images from "../../../public/asset/images/NjoyHolidays_logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#090f1d] text-slate-300 border-t border-white/10 mt-auto">
      {/* Top CTA Strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-400">
              Custom Itineraries & Group Departures
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
              Ready to plan your next getaway?
            </h2>
            <p className="text-slate-400 mt-1 text-sm md:text-base">
              Curated tour packages, flights, handpicked hotels & visa assistance—all under one roof.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              to="/packages"
              className="bg-sky-500 hover:bg-sky-400 text-slate-950 px-6 py-3 rounded-full text-sm font-semibold transition shadow-sm"
            >
              Explore Packages
            </Link>
            <Link
              to="/contact"
              className="border border-white/20 hover:bg-white/10 text-white px-6 py-3 rounded-full text-sm font-semibold transition"
            >
              Request Custom Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <div className="w-36 h-14 relative">
                <Image
                  src={Images}
                  alt="Njoy Holidayz"
                  fill
                  loading="lazy"
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              Your trusted travel partner for domestic and international holiday packages, hotel stays, air ticketing, and seamless visa consultancy.
            </p>

            <div className="flex gap-2.5">
              <a
                href="https://www.facebook.com/Njoy-Holidayz-Tours-and-Visa-Services-106747764361698/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-sky-500 hover:text-slate-950 transition"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://www.instagram.com/njoy_holidayz"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-sky-500 hover:text-slate-950 transition"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://mobile.twitter.com/njoy_holidayz"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-sky-500 hover:text-slate-950 transition"
              >
                <FaTwitter size={14} />
              </a>
              <a
                href="https://wa.me/919334222448"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 bg-white/5 border border-white/10 rounded-full hover:bg-emerald-500 hover:text-white transition"
              >
                <FaWhatsapp size={14} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/packages" className="hover:text-sky-400 transition">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/domestic" className="hover:text-sky-400 transition">
                  Domestic India Tours
                </Link>
              </li>
              <li>
                <Link to="/international" className="hover:text-sky-400 transition">
                  International Holidays
                </Link>
              </li>
              <li>
                <Link to="/vacations" className="hover:text-sky-400 transition">
                  Seasonal Vacations
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-sky-400 transition">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Travel Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/flight" className="hover:text-sky-400 transition">
                  Flight Booking
                </Link>
              </li>
              <li>
                <Link to="/hotels" className="hover:text-sky-400 transition">
                  Hotels & Resorts
                </Link>
              </li>
              <li>
                <Link to="/visa" className="hover:text-sky-400 transition">
                  Visa Consultancy
                </Link>
              </li>
              <li>
                <Link to="/booking" className="hover:text-sky-400 transition">
                  My Trip Cart
                </Link>
              </li>
              <li>
                <Link to="/settings" className="hover:text-sky-400 transition">
                  Appearance Settings
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
              Travel Desk
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="text-sky-400 shrink-0 mt-0.5" />
                <span>8 J.J Road, Upper Bazar, Ranchi, Jharkhand</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="text-sky-400 shrink-0" />
                <a href="tel:+919334222448" className="hover:text-white transition">
                  +91 9334222448
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="text-sky-400 shrink-0" />
                <a
                  href="mailto:holidayznjoy@gmail.com"
                  className="hover:text-white transition"
                >
                  holidayznjoy@gmail.com
                </a>
              </li>
            </ul>

            <a
              href="https://wa.me/919334222448"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 mt-5 bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 rounded-xl text-white text-sm font-medium transition"
            >
              <FaWhatsapp size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Njoy Holidayz. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-300 transition">
              Why Njoy Holidayz
            </Link>
            <Link to="/contact" className="hover:text-slate-300 transition">
              Support
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Quick Support & Scroll Top */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        <a
          href="https://wa.me/919334222448"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
          title="Chat with Njoy Holidayz on WhatsApp"
          className="bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <FaWhatsapp size={20} />
        </a>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
          className="bg-slate-800 hover:bg-sky-500 text-white border border-white/15 p-3.5 rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </footer>
  );
}
