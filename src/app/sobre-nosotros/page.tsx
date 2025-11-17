import { SiteHeader } from "@/src/components/site-header";
import { SiteFooter } from "@/src/components/site-footer";
import { Heart, Star, Users, Target } from "lucide-react";
import Link from "next/link";

export default function SobreNosotrosPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <main className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent mb-6">
            Sobre Nosotros
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Conoce la historia detrás de AmandoAndo, una tienda nacida del
            corazón para bendecir vidas a través de productos que inspiran fe y
            esperanza.
          </p>
        </div>

        {/* Creadores Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Nuestros Creadores
            </h2>
            <p className="text-lg text-gray-600">
              Las mentes y corazones detrás de AmandoAndo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Naomi */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-pink-100">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">N</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Naomi</h3>
                <p className="text-pink-600 font-medium">
                  Co-fundadora & Diseñadora Creativa
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Con un corazón lleno de creatividad y una fe inquebrantable,
                Naomi aporta la visión artística a AmandoAndo. Su pasión por el
                diseño y su amor por la Palabra de Dios se reflejan en cada
                producto que crea, buscando siempre inspirar y edificar a
                quienes los usan.
              </p>
            </div>

            {/* David */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-100">
              <div className="text-center mb-6">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">D</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">David</h3>
                <p className="text-blue-600 font-medium">
                  Co-fundador & Estratega de Negocio
                </p>
              </div>
              <p className="text-gray-600 leading-relaxed">
                David combina su experiencia en negocios con una profunda
                convicción de servir a Dios a través del emprendimiento. Su
                visión estratégica y su corazón pastoral guían la dirección de
                AmandoAndo, asegurando que cada decisión esté alineada con los
                valores cristianos y el propósito de bendecir vidas.
              </p>
            </div>
          </div>
        </section>

        {/* Misión Section */}
        <section className="mb-20">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-lg border border-purple-100">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Nuestra Misión
              </h2>
            </div>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-700 leading-relaxed text-center mb-8">
                En AmandoAndo, nuestra misión es crear productos de papelería
                cristiana que no solo sean hermosos y funcionales, sino que
                también sirvan como herramientas para fortalecer la fe y
                fomentar una relación más profunda con Dios.
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <Heart className="h-12 w-12 text-pink-500 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-800 mb-2">Inspirar</h3>
                  <p className="text-gray-600 text-sm">
                    Cada producto está diseñado para inspirar momentos de
                    reflexión y conexión espiritual.
                  </p>
                </div>
                <div className="text-center">
                  <Star className="h-12 w-12 text-purple-500 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-800 mb-2">Edificar</h3>
                  <p className="text-gray-600 text-sm">
                    Buscamos edificar la fe de nuestros clientes a través de
                    mensajes bíblicos y diseños significativos.
                  </p>
                </div>
                <div className="text-center">
                  <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="font-bold text-gray-800 mb-2">Conectar</h3>
                  <p className="text-gray-600 text-sm">
                    Creamos una comunidad de creyentes que comparten la pasión
                    por la fe y la creatividad.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Valores Section */}
        <section className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Nuestros Valores
            </h2>
            <p className="text-lg text-gray-600">
              Los principios que guían cada decisión en AmandoAndo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-pink-100 text-center">
              <div className="w-12 h-12 bg-pink-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="h-6 w-6 text-pink-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Fe</h3>
              <p className="text-gray-600 text-sm">
                Todo lo que hacemos está fundamentado en nuestra fe en
                Jesucristo y su amor incondicional.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-purple-100 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Excelencia</h3>
              <p className="text-gray-600 text-sm">
                Nos comprometemos a ofrecer productos de la más alta calidad que
                honren a Dios en cada detalle.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-blue-100 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Comunidad</h3>
              <p className="text-gray-600 text-sm">
                Valoramos la importancia de la comunidad cristiana y buscamos
                fortalecer los lazos entre creyentes.
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-green-100 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Target className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Propósito</h3>
              <p className="text-gray-600 text-sm">
                Cada producto tiene un propósito: acercar a las personas a Dios
                y fortalecer su caminar espiritual.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">¡Únete a Nuestra Misión!</h2>
          <p className="text-xl mb-8 opacity-90">
            Descubre productos que no solo embellecen tu día a día, sino que
            también nutren tu alma y fortalecen tu fe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/productos"
              className="bg-white text-pink-600 px-8 py-3 rounded-full font-semibold hover:bg-pink-50 transition-colors"
            >
              Explorar Productos
            </Link>
            <Link
              href="/contacto"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-pink-600 transition-colors"
            >
              Contáctanos
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
