import React from "react";
import {
  MapPin,
  Phone,
  InstagramIcon,
} from "lucide-react";
import { useEmpresa } from "../context/EmpresaContext";

const Footer: React.FC = () => {
  const { infoEmpresa } = useEmpresa();

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">SuperTech</h3>
            <p className="text-gray-400 mb-6">
              {infoEmpresa?.empresa.empr_eslogan}
            </p>
            <div className="flex space-x-4">
              {/* <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a> */}
              {/* <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </a> */}
              <a
                href="https://www.instagram.com/supertechpty/"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <InstagramIcon size={20} />
              </a>
            </div>
          </div>

          {/* <div>
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products?category=televisions"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Televisions
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=smartphones"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Smartphones
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=computers"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Computers
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=storage"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Storage
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=audio"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Audio
                </Link>
              </li>
            </ul>
          </div> */}

          {/* <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  to="/warranty"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Warranty
                </Link>
              </li>
              <li>
                <Link
                  to="/returns"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Returns
                </Link>
              </li>
              <li>
                <Link
                  to="/support"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Technical Support
                </Link>
              </li>
            </ul>
          </div> */}

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-blue-500 mt-1 mr-3 flex-shrink-0" />
                <span className="text-gray-400">
                  {infoEmpresa?.empresa.empr_ubicacion}
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">{infoEmpresa?.empresa.empr_whatsapp}</span>
              </li>
              {/* <li className="flex items-center">
                <Mail className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
                <span className="text-gray-400">info@supertech.com</span>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm mb-4 md:mb-0">
              © {new Date().getFullYear()} SuperTech. All rights reserved.
            </p>
            {/* <div className="flex space-x-6">
              <Link
                to="/privacy"
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/sitemap"
                className="text-gray-500 hover:text-white text-sm transition-colors"
              >
                Sitemap
              </Link>
            </div> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
