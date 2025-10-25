import React, { useState } from "react";
import { MapPin, Phone } from "lucide-react";
import { useEmpresa } from "../context/EmpresaContext";

// interface StoreLocation {
//   id: number;
//   name: string;
//   address: string;
//   phone: string;
//   hours: string;
//   email: string;
// }

const ContactPage: React.FC = () => {
  const [activeLocation, setActiveLocation] = useState<number>(1);
  // const [formData, setFormData] = useState({
  //   name: "",
  //   email: "",
  //   phone: "",
  //   subject: "",
  //   message: "",
  // });
  // const [submitted, setSubmitted] = useState(false);

  const { infoEmpresa } = useEmpresa();

  // const locations: Sucursale[] = [
  //   {
  //     id: 1,
  //     name: 'Panama City Headquarters',
  //     address: '123 Tech Plaza, Panama City, Panama',
  //     phone: '+507 123-4567',
  //     hours: 'Mon-Fri: 9am-6pm, Sat: 10am-4pm',
  //     email: 'panamastore@supertech.com'
  //   },
  //   {
  //     id: 2,
  //     name: 'Colón Store',
  //     address: '456 Digital Avenue, Colón, Panama',
  //     phone: '+507 987-6543',
  //     hours: 'Mon-Fri: 9am-6pm, Sat: 10am-4pm',
  //     email: 'colon@supertech.com'
  //   },
  //   {
  //     id: 3,
  //     name: 'David Store',
  //     address: '789 Innovation Street, David, Panama',
  //     phone: '+507 456-7890',
  //     hours: 'Mon-Fri: 9am-6pm, Sat: 10am-4pm',
  //     email: 'david@supertech.com'
  //   }
  // ];

  // const handleInputChange = (
  //   e: React.ChangeEvent<
  //     HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
  //   >
  // ) => {
  //   const { name, value } = e.target;
  //   setFormData({
  //     ...formData,
  //     [name]: value,
  //   });
  // };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   // Simulating form submission
  //   setTimeout(() => {
  //     setSubmitted(true);
  //     setFormData({
  //       name: "",
  //       email: "",
  //       phone: "",
  //       subject: "",
  //       message: "",
  //     });
  //   }, 1000);
  // };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Contáctanos</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Estamos aquí para ayudarte con cualquier pregunta sobre nuestros
            productos, servicios o ubicaciones.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      {/* <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
              <p className="text-gray-700 mb-2">Customer Service:</p>
              <p className="text-blue-600 font-medium mb-4">+507 123-4567</p>
              <p className="text-gray-700 mb-2">Technical Support:</p>
              <p className="text-blue-600 font-medium">+507 765-4321</p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email Us</h3>
              <p className="text-gray-700 mb-2">Customer Service:</p>
              <p className="text-blue-600 font-medium mb-4">
                info@supertech.com
              </p>
              <p className="text-gray-700 mb-2">Technical Support:</p>
              <p className="text-blue-600 font-medium">support@supertech.com</p>
            </div>

            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Business Hours
              </h3>
              <p className="text-gray-700 mb-2">Monday - Friday:</p>
              <p className="text-gray-900 font-medium mb-4">
                9:00 AM - 6:00 PM
              </p>
              <p className="text-gray-700 mb-2">Saturday:</p>
              <p className="text-gray-900 font-medium">10:00 AM - 4:00 PM</p>
            </div>
          </div>
        </div>
      </section> */}

      {/* Store Locations */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Nuestras Sucursales
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Visítanos en cualquiera de nuestras sucursales para conocer
              nuestros productos de primera mano y hablar con nuestro personal
              experto.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/3">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="divide-y">
                  {infoEmpresa?.sucursales.map((location) => (
                    <button
                      key={location.sucu_id}
                      onClick={() => setActiveLocation(location.sucu_id)}
                      className={`w-full px-6 py-4 text-left hover:bg-blue-50 transition-colors ${
                        activeLocation === location.sucu_id
                          ? "bg-blue-50 border-l-4 border-blue-600"
                          : ""
                      }`}
                    >
                      <h3
                        className={`font-medium ${
                          activeLocation === location.sucu_id
                            ? "text-blue-600"
                            : "text-gray-900"
                        }`}
                      >
                        {location.sucu_nombre}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {location.sucu_direccion}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div
                  className="h-64 bg-gray-300"
                  style={{
                    backgroundImage: `url(https://images.pexels.com/photos/260689/pexels-photo-260689.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1)`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>

                {infoEmpresa?.sucursales.map(
                  (location) =>
                    location.sucu_id === activeLocation && (
                      <div key={location.sucu_id} className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                          {location.sucu_nombre}
                        </h3>

                        <div className="space-y-4">
                          <div className="flex items-start">
                            <MapPin className="w-5 h-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                            <div>
                              <p className="text-gray-600 font-medium">
                                Dirección
                              </p>
                              <p className="text-gray-900">
                                {location.sucu_direccion}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start">
                            <Phone className="w-5 h-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                            <div>
                              <p className="text-gray-600 font-medium">
                                Celular
                              </p>
                              <a
                                href={`https://wa.me/${location.sucu_whatsapp}?text=Hola%2C%20quiero%20más%20información%20sobre%20los%20productos.
" className="text-gray-900`}
                              >
                                {location.sucu_whatsapp}
                              </a>
                            </div>
                          </div>

                          {/* <div className="flex items-start">
                            <Mail className="w-5 h-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                            <div>
                              <p className="text-gray-600 font-medium">Email</p>
                              <p className="text-gray-900">{location.}</p>
                            </div>
                          </div> */}

                          {/* <div className="flex items-start">
                            <Clock className="w-5 h-5 text-blue-600 mt-1 mr-3 flex-shrink-0" />
                            <div>
                              <p className="text-gray-600 font-medium">
                                Business Hours
                              </p>
                              <p className="text-gray-900">{location.hours}</p>
                            </div>
                          </div> */}
                        </div>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      {/* <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600">
                Send us a message and we'll get back to you as soon as possible.
              </p>
            </div>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Message Sent!
                </h3>
                <p className="text-gray-700 mb-4">
                  Thank you for contacting us. We'll respond to your inquiry as
                  soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-lg shadow-sm p-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="name"
                    >
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="email"
                    >
                      Email Address <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="phone"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      className="block text-gray-700 font-medium mb-2"
                      htmlFor="subject"
                    >
                      Subject <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select a subject</option>
                      <option value="Product Inquiry">Product Inquiry</option>
                      <option value="Technical Support">
                        Technical Support
                      </option>
                      <option value="Order Status">Order Status</option>
                      <option value="Returns & Warranty">
                        Returns & Warranty
                      </option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label
                    className="block text-gray-700 font-medium mb-2"
                    htmlFor="message"
                  >
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section> */}

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Preguntas Frecuentes
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Encuentra respuestas rápidas a algunas de nuestras preguntas más
              comunes.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  ¿Qué métodos de pago aceptan?
                </h4>
                <p className="text-gray-700">
                  Aceptamos todas las principales tarjetas de crédito, Yappy,
                  transferencias bancarias y pagos en efectivo en nuestras
                  tiendas físicas.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  ¿Ofrecen servicios de entrega?
                </h4>
                <p className="text-gray-700">
                  Sí, ofrecemos entregas a nivel nacional en Panamá. La entrega
                  estándar toma entre 2 y 3 días hábiles, y también contamos con
                  entrega exprés al día siguiente en las principales ciudades.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  ¿Cuál es su política de garantía?
                </h4>
                <p className="text-gray-700">
                  Todos nuestros productos cuentan con una garantía por parte
                  del fabricante. Algunos productos premium ofrecen opciones de
                  garantía extendida con costo adicional.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  ¿Cómo puedo rastrear mi pedido?
                </h4>
                <p className="text-gray-700">
                  Una vez que tu pedido sea enviado, recibirás un número de
                  rastreo por correo electrónico. También puedes rastrear tu
                  pedido iniciando sesión en tu cuenta en nuestro sitio web o
                  contactando a nuestro servicio al cliente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
