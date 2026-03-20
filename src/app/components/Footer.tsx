import { TreeDeciduous, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-[#1a3a1a] text-green-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <TreeDeciduous className="w-5 h-5 text-white" />
              </div>
              <span className="text-white font-semibold">The Arbor</span>
            </div>
            <p className="text-sm">
              A community-first hub focused on mental health and basic-needs access. We connect residents to trusted, practical, and life-saving support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">Resource Directory</Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-white transition-colors">Events Calendar</Link>
              </li>
              <li>
                <Link to="/guide" className="hover:text-white transition-colors">Find Help</Link>
              </li>
              <li>
                <Link to="/submit" className="hover:text-white transition-colors">Submit Resource</Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:text-white transition-colors cursor-pointer">Basic Needs</li>
              <li className="hover:text-white transition-colors cursor-pointer">Mental Health</li>
              <li className="hover:text-white transition-colors cursor-pointer">Peer Support</li>
              <li className="hover:text-white transition-colors cursor-pointer">Housing & Utilities</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>(555) 000-0000</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>info@thearbor.org</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>123 Main Street<br />Springfield, IL 62701</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-green-900 text-sm text-center">
          <p>&copy; 2026 The Arbor. All rights reserved. Growing our community together.</p>
        </div>
      </div>
    </footer>
  );
}
