import { MapPin } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const destinations = [
  {
    image: 'https://images.unsplash.com/photo-1572882602941-ba4fba8d3b1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWYWxsZSUyMGRlJTIwQ29jb3JhJTIwd2F4JTIwcGFsbXN8ZW58MXx8fHwxNzc0NDg4MjI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Valle de Cocora',
    location: 'Quindío',
    description: 'Hogar de las palmas de cera más altas del mundo'
  },
  {
    image: 'https://images.unsplash.com/photo-1708526499808-46793ea32022?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxUYXlyb25hJTIwYmVhY2glMjBqdW5nbGUlMjBDb2xvbWJpYXxlbnwxfHx8fDE3NzQ0ODgyMjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Parque Tayrona',
    location: 'Magdalena',
    description: 'Playas paradisíacas entre selva y mar Caribe'
  },
  {
    image: 'https://images.unsplash.com/photo-1649346877374-64bad508ca25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBbWF6b24lMjByYWluZm9yZXN0JTIwQ29sb21iaWF8ZW58MXx8fHwxNzc0NDg4MjI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Amazonas Colombiano',
    location: 'Leticia',
    description: 'La selva tropical más biodiversa del planeta'
  },
  {
    image: 'https://images.unsplash.com/photo-1768168958579-a2a50949fb8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMb3MlMjBOZXZhZG9zJTIwQ29sb21iaWElMjBtb3VudGFpbnxlbnwxfHx8fDE3NzQ0ODgyMjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Parque Los Nevados',
    location: 'Caldas - Tolima',
    description: 'Glaciares y volcanes en el corazón de los Andes'
  },
  {
    image: 'https://images.unsplash.com/photo-1638833494041-e018f90461bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxHdWF0YXBlJTIwcGllZHJhJTIwQ29sb21iaWElMjBsYWtlfGVufDF8fHx8MTc3NDQ4ODIzMHww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'El Peñol de Guatapé',
    location: 'Antioquia',
    description: 'Monolito majestuoso con vistas al embalse'
  },
  {
    image: 'https://images.unsplash.com/photo-1650030533087-3b09f3db4f01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaXZlciUyMG1vdW50YWluJTIwdmFsbGV5fGVufDF8fHx8MTc3NDQ4NjUwOXww&ixlib=rb-4.1.0&q=80&w=1080',
    title: 'Caño Cristales',
    location: 'Meta',
    description: 'El río de los cinco colores, maravilla natural'
  }
];

export function Destinations() {
  return (
    <section id="destinos" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-gray-900 mb-4">
            Destinos Populares
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explora los lugares más impresionantes de la naturaleza
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div 
              key={index}
              className="group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={destination.image}
                  alt={destination.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm opacity-90">{destination.location}</span>
                  </div>
                  <h3 className="text-2xl mb-2">{destination.title}</h3>
                  <p className="text-sm opacity-90">{destination.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}