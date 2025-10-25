import React from "react";
import { Link } from "react-router-dom";
import { Award, Users, Clock, Zap, Shield, Phone } from "lucide-react";

const AboutPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 bg-slate-900 text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 z-0"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/3178744/pexels-photo-3178744.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-slate-900/50 z-10"></div>

        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Acerca de SuperTech
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Estamos en una misión para hacer que la tecnología avanzada sea
              accesible para todos. Descubre nuestra historia, nuestros valores
              y lo que nos impulsa a innovar.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Nuesta Historia
              </h2>
              <p className="text-gray-700 mb-4">
                Fundada en 2021, SuperTech nació con una misión clara: hacer que
                la tecnología de punta sea accesible para todos. Lo que comenzó
                como una pequeña tienda en la Ciudad de Panamá se ha convertido
                en un proveedor líder de productos tecnológicos de alta calidad
                en Panamá y más allá.
              </p>
              <p className="text-gray-700 mb-4">
                Nuestro fundador, José Herrera, identificó una necesidad en el
                mercado de electrónicos de alto rendimiento que ofrecieran
                confiabilidad y buen valor. Con una formación en ingeniería y
                negocios, construyó SuperTech desde cero con un enfoque en la
                satisfacción del cliente, la calidad de los productos y un
                servicio honesto.
              </p>
              <p className="text-gray-700">
                Hoy en día, seguimos fieles a esos valores fundamentales
                mientras ampliamos nuestra gama de productos y llegamos a más
                clientes. Nuestro compromiso con la calidad, la innovación y un
                servicio excepcional está en el centro de todo lo que hacemos.
              </p>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="SuperTech team meeting"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      {/* Nuestros Valores */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestros Valores Fundamentales
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Estos principios guían todo lo que hacemos, desde el desarrollo de
              productos hasta el servicio al cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Excelencia en Calidad
              </h3>
              <p className="text-gray-700">
                Estamos comprometidos a ofrecer productos que cumplan con los
                más altos estándares de rendimiento, durabilidad y diseño. Cada
                artículo de nuestro catálogo se somete a pruebas rigurosas para
                garantizar un valor excepcional.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Innovación
              </h3>
              <p className="text-gray-700">
                Exploramos continuamente nuevas tecnologías y enfoques para
                ofrecer los productos más avanzados y relevantes a nuestros
                clientes. La innovación está en nuestro ADN y nos impulsa a
                mantenernos a la vanguardia.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Enfoque en el Cliente
              </h3>
              <p className="text-gray-700">
                Nuestros clientes están en el centro de todo lo que hacemos. Nos
                esforzamos por entender sus necesidades, superar sus
                expectativas y construir relaciones duraderas basadas en la
                confianza y la satisfacción.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      {/* Estadísticas */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-blue-200">Años en el mercado</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">3k+</div>
              <div className="text-blue-200">Clientes satisfechos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-200">Productos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">3</div>
              <div className="text-blue-200">Sucursales</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      {/* <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Leadership Team
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Meet the people who drive our vision forward every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="mb-4 rounded-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Maria Gonzalez"
                  className="w-full h-72 object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Maria Gonzalez
              </h3>
              <p className="text-gray-500 mb-3">Co-Founder & CEO</p>
              <p className="text-gray-700 mb-4">
                With over 15 years in the tech industry, Maria leads our
                strategic vision and overall operations.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 rounded-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Carlos Hernandez"
                  className="w-full h-72 object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Carlos Hernandez
              </h3>
              <p className="text-gray-500 mb-3">Co-Founder & CTO</p>
              <p className="text-gray-700 mb-4">
                Carlos oversees product development and technology integration,
                ensuring we stay at the cutting edge.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 rounded-lg overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                  alt="Sophia Martinez"
                  className="w-full h-72 object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">
                Sophia Martinez
              </h3>
              <p className="text-gray-500 mb-3">Chief Operating Officer</p>
              <p className="text-gray-700 mb-4">
                Sophia manages our day-to-day operations and ensures seamless
                execution across all departments.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* ¿Por Qué Elegir SuperTech? */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              ¿Por Qué Elegir SuperTech?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Esto es lo que nos diferencia de otros proveedores de tecnología.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Garantía de Calidad
              </h3>
              <p className="text-gray-700">
                Todos nuestros productos incluyen al menos 1 año de garantía y
                una garantía de satisfacción.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Soporte Experto
              </h3>
              <p className="text-gray-700">
                Nuestro equipo capacitado está disponible para ayudarte antes,
                durante y después de tu compra.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Precios Competitivos
              </h3>
              <p className="text-gray-700">
                Ofrecemos el mejor valor en productos tecnológicos de alta gama
                sin comprometer la calidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      {/* Llamado a la Acción */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            ¿Listo para vivir la experiencia SuperTech?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Explora nuestro catálogo de productos tecnológicos de última
            generación o visita una de nuestras tiendas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="px-8 py-3 bg-white text-blue-600 font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Comprar Ahora
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 bg-blue-700 text-white font-medium rounded-lg hover:bg-blue-800 transition-colors"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
