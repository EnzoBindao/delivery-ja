import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { RestaurantCard } from '../components/RestaurantCard';

const filters = ['Entrega grátis', 'Avaliação 4.5+', 'Mais rápido', 'Promoções'];

const allRestaurants = [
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

export function SearchScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) =>
      prev.includes(filter)
        ? prev.filter((f) => f !== filter)
        : [...prev, filter]
    );
  };

  const filteredRestaurants = allRestaurants.filter((restaurant) => {
    // Filtro de busca por texto
    const matchesSearch = searchQuery === '' ||
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.categories.some(cat => cat.toLowerCase().includes(searchQuery.toLowerCase()));

    // Filtros de características
    let matchesFilters = true;

    if (selectedFilters.includes('Entrega grátis')) {
      matchesFilters = matchesFilters && restaurant.deliveryFee === 'Grátis';
    }

    if (selectedFilters.includes('Avaliação 4.5+')) {
      matchesFilters = matchesFilters && restaurant.rating >= 4.5;
    }

    if (selectedFilters.includes('Mais rápido')) {
      // Considera "mais rápido" como tempo de entrega até 30 minutos
      const maxTime = parseInt(restaurant.deliveryTime.split('-')[1]);
      matchesFilters = matchesFilters && maxTime <= 30;
    }

    if (selectedFilters.includes('Promoções')) {
      // Considera promoção como entrega grátis OU avaliação alta
      matchesFilters = matchesFilters && (restaurant.deliveryFee === 'Grátis' || restaurant.rating >= 4.8);
    }

    return matchesSearch && matchesFilters;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-5 pt-14 pb-5 shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 flex items-center gap-3 bg-gray-100 rounded-2xl px-5 py-4 shadow-sm">
              <Search size={20} className="text-gray-400 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar restaurantes ou pratos"
                className="flex-1 bg-transparent outline-none text-gray-900 placeholder:text-gray-500 font-medium"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="hover:bg-gray-200 rounded-full p-1 transition-colors"
                >
                  <X size={18} className="text-gray-500" />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all active:scale-95 shadow-sm ${
                showFilters || selectedFilters.length > 0
                  ? 'bg-[#FF3B30] text-white'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              <SlidersHorizontal size={20} />
            </button>
          </div>

          {showFilters && (
            <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-5 px-5 animate-in fade-in slide-in-from-top-2 duration-200">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => toggleFilter(filter)}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all active:scale-95 ${
                    selectedFilters.includes(filter)
                      ? 'bg-[#FF3B30] text-white shadow-md'
                      : 'bg-white text-gray-700 border-2 border-gray-200 shadow-sm'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="max-w-md mx-auto">
          <div className="flex items-baseline justify-between mb-5">
            <h2 className="font-bold text-xl text-gray-900">
              {searchQuery ? `Resultados para "${searchQuery}"` : 'Todos os restaurantes'}
            </h2>
            <p className="text-sm font-medium text-gray-500">
              {filteredRestaurants.length} {filteredRestaurants.length === 1 ? 'encontrado' : 'encontrados'}
            </p>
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
                  Nenhum resultado encontrado
                </h3>
                <p className="text-gray-500 mb-6">
                  {searchQuery
                    ? `Não encontramos restaurantes para "${searchQuery}"`
                    : 'Nenhum restaurante corresponde aos filtros selecionados'}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedFilters([]);
                  }}
                  className="px-6 py-3 bg-[#FF3B30] text-white font-bold rounded-2xl hover:bg-[#E63329] shadow-lg transition-all active:scale-95"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
