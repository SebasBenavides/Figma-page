import { Compass, Map, Camera, Users } from 'lucide-react';

const features = [
  {
    icon: Compass,
    title: 'Rutas Guiadas',
    description: 'Explora senderos cuidadosamente seleccionados con guías expertos'
  },
  {
    icon: Map,
    title: 'Destinos Únicos',
    description: 'Descubre lugares vírgenes y paisajes impresionantes'
  },
  {
    icon: Camera,
    title: 'Momentos Inolvidables',
    description: 'Captura la belleza natural en cada rincón de tu viaje'
  },
  {
    icon: Users,
    title: 'Comunidad',
    description: 'Únete a otros aventureros y comparte experiencias'
  }
];

export function Features() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            ¿Por Qué Elegir WildTravel?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Ofrecemos experiencias únicas en la naturaleza con seguridad y comodidad
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
