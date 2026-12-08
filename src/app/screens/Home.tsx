import { useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import { useNavigate } from 'react-router';
import { RestaurantCard } from '../components/RestaurantCard';

const categories = [
  'Todos',
  'Lanches',
  'Pizza',
  'Japonês',
  'Brasileira',
  'Italiana',
  'Árabe',
  'Doces',
];

const restaurants = [
  {
    id: '1',
    name: 'Burger House',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    rating: 4.8,
    deliveryTime: '20-30 min',
    deliveryFee: 'R$ 5,00',
    categories: ['Lanches', 'Americana'],
  },
  {
    id: '2',
    name: 'Pizza Bella',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    rating: 4.9,
    deliveryTime: '30-40 min',
    deliveryFee: 'Grátis',
    categories: ['Pizza', 'Italiana'],
  },
  {
    id: '3',
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
    rating: 4.7,
    deliveryTime: '40-50 min',
    deliveryFee: 'R$ 8,00',
    categories: ['Japonês', 'Asiática'],
  },
  {
    id: '4',
    name: 'Pasta & Vino',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
    rating: 4.6,
    deliveryTime: '25-35 min',
    deliveryFee: 'R$ 6,00',
    categories: ['Italiana', 'Massas'],
  },
  {
    id: '5',
    name: 'Feijoada da Casa',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    rating: 4.8,
    deliveryTime: '35-45 min',
    deliveryFee: 'R$ 7,00',
    categories: ['Brasileira', 'Caseira'],
  },
];

export function Home() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const filteredRestaurants = selectedCategory === 'Todos'
    ? restaurants
    : restaurants.filter((restaurant) =>
        restaurant.categories.some((cat) =>
          cat.toLowerCase().includes(selectedCategory.toLowerCase()) ||
          selectedCategory.toLowerCase().includes(cat.toLowerCase())
        )
      );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-5 pt-14 pb-6 shadow-sm">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-2 mb-5">
            <MapPin size={20} className="text-[#FF3B30] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs text-gray-500 font-medium">Entregar em</p>
              <p className="font-bold text-gray-900 truncate">Rua das Flores, 123</p>
            </div>
          </div>

          <button
            onClick={() => navigate('/search')}
            className="w-full flex items-center gap-3 bg-gray-100 rounded-2xl px-5 py-4 text-left hover:bg-gray-200 transition-colors active:scale-[0.98] shadow-sm"
          >
            <Search size={20} className="text-gray-400 flex-shrink-0" />
            <span className="text-gray-500 font-medium">Buscar restaurantes ou pratos</span>
          </button>
        </div>
      </div>

      <div className="px-5 py-5 overflow-x-auto -mx-5 px-5">
        <div className="flex gap-2.5 max-w-md mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all active:scale-95 ${
                selectedCategory === category
                  ? 'bg-[#FF3B30] text-white shadow-md'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-gray-300 shadow-sm'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pb-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-bold text-2xl text-gray-900">Restaurantes</h2>
            {selectedCategory !== 'Todos' && (
              <p className="text-sm font-medium text-gray-500">
                {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'encontrado' : 'encontrados'}
              </p>
            )}
          </div>

          <div className="space-y-5">
            {filteredRestaurants.length > 0 ? (
              filteredRestaurants.map((restaurant) => (
                <RestaurantCard
                  key={restaurant.id}
                  {...restaurant}
                  onClick={() => navigate(`/restaurant/${restaurant.id}`)}
                />
              ))
            ) : (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-gray-400" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">
                  Nenhum restaurante encontrado
                </h3>
                <p className="text-gray-500 mb-6">
                  Não encontramos restaurantes nesta categoria
                </p>
                <button
                  onClick={() => setSelectedCategory('Todos')}
                  className="px-6 py-3 bg-[#FF3B30] text-white font-bold rounded-2xl hover:bg-[#E63329] shadow-lg transition-all active:scale-95"
                >
                  Ver todos os restaurantes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
