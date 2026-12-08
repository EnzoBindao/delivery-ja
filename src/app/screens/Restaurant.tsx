import { ArrowLeft, Star, Clock, Info } from 'lucide-react';
import { useNavigate, useParams } from 'react-router';
import { useState, useMemo, useEffect } from 'react';
import { MenuItem } from '../components/MenuItem';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

const restaurantsData: Record<string, any> = {
  '1': {
    name: 'Burger House',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
    rating: 4.8,
    deliveryTime: '20-30 min',
    deliveryFee: 'R$ 5,00',
    categories: ['Lanches', 'Americana'],
    menuCategories: [
      { id: 'burgers', name: 'Burgers' },
      { id: 'sides', name: 'Acompanhamentos' },
      { id: 'drinks', name: 'Bebidas' },
    ],
    menuItems: [
      {
        id: '1',
        categoryId: 'burgers',
        name: 'X-Bacon Premium',
        description: 'Hambúrguer artesanal, bacon crocante, queijo cheddar, alface, tomate e molho especial',
        price: 28.90,
        image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80',
      },
      {
        id: '2',
        categoryId: 'burgers',
        name: 'Classic Burger',
        description: 'Hambúrguer suculento, queijo, picles, cebola e ketchup artesanal',
        price: 24.90,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80',
      },
      {
        id: '3',
        categoryId: 'burgers',
        name: 'Double Smash',
        description: 'Dois hambúrgueres smashed, queijo derretido e molho barbecue',
        price: 32.90,
        image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80',
      },
      {
        id: '4',
        categoryId: 'sides',
        name: 'Batata Frita',
        description: 'Batatas crocantes com sal especial',
        price: 12.90,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80',
      },
      {
        id: '5',
        categoryId: 'sides',
        name: 'Onion Rings',
        description: 'Anéis de cebola empanados e fritos',
        price: 14.90,
        image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80',
      },
      {
        id: '6',
        categoryId: 'drinks',
        name: 'Refrigerante Lata',
        description: 'Coca-Cola, Guaraná ou Sprite',
        price: 6.00,
      },
    ],
  },
  '2': {
    name: 'Pizza Bella',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80',
    rating: 4.9,
    deliveryTime: '30-40 min',
    deliveryFee: 'Grátis',
    categories: ['Pizza', 'Italiana'],
    menuCategories: [
      { id: 'traditional', name: 'Tradicionais' },
      { id: 'special', name: 'Especiais' },
      { id: 'sweet', name: 'Doces' },
      { id: 'drinks', name: 'Bebidas' },
    ],
    menuItems: [
      {
        id: '1',
        categoryId: 'traditional',
        name: 'Margherita',
        description: 'Molho de tomate, mussarela, manjericão fresco e azeite',
        price: 42.90,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80',
      },
      {
        id: '2',
        categoryId: 'traditional',
        name: 'Calabresa',
        description: 'Calabresa fatiada, cebola, mussarela e azeitonas',
        price: 45.90,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80',
      },
      {
        id: '3',
        categoryId: 'traditional',
        name: 'Quatro Queijos',
        description: 'Mussarela, provolone, gorgonzola e parmesão',
        price: 48.90,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80',
      },
      {
        id: '4',
        categoryId: 'special',
        name: 'Portuguesa',
        description: 'Presunto, ovos, cebola, azeitonas, mussarela e ervilha',
        price: 52.90,
        image: 'https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?w=400&q=80',
      },
      {
        id: '5',
        categoryId: 'special',
        name: 'Frango com Catupiry',
        description: 'Frango desfiado, catupiry, mussarela e milho',
        price: 49.90,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80',
      },
      {
        id: '6',
        categoryId: 'sweet',
        name: 'Brigadeiro',
        description: 'Chocolate, granulado e leite condensado',
        price: 38.90,
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80',
      },
      {
        id: '7',
        categoryId: 'drinks',
        name: 'Refrigerante 2L',
        description: 'Coca-Cola, Guaraná ou Fanta',
        price: 12.00,
      },
    ],
  },
  '3': {
    name: 'Sushi Master',
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&q=80',
    rating: 4.7,
    deliveryTime: '40-50 min',
    deliveryFee: 'R$ 8,00',
    categories: ['Japonês', 'Asiática'],
    menuCategories: [
      { id: 'combinados', name: 'Combinados' },
      { id: 'sushi', name: 'Sushi' },
      { id: 'sashimi', name: 'Sashimi' },
      { id: 'hot', name: 'Hot Rolls' },
    ],
    menuItems: [
      {
        id: '1',
        categoryId: 'combinados',
        name: 'Combinado Master (20 peças)',
        description: '8 sushis, 8 sashimis e 4 hot rolls variados',
        price: 89.90,
        image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80',
      },
      {
        id: '2',
        categoryId: 'combinados',
        name: 'Combinado Salmão (16 peças)',
        description: '8 sushis de salmão e 8 sashimis de salmão',
        price: 75.90,
        image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&q=80',
      },
      {
        id: '3',
        categoryId: 'sushi',
        name: 'Sushi de Salmão (8 unidades)',
        description: 'Arroz japonês coberto com fatias frescas de salmão',
        price: 32.90,
        image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80',
      },
      {
        id: '4',
        categoryId: 'sushi',
        name: 'Sushi de Atum (8 unidades)',
        description: 'Arroz japonês coberto com fatias de atum fresco',
        price: 35.90,
        image: 'https://images.unsplash.com/photo-1564489563601-c53cfc451e93?w=400&q=80',
      },
      {
        id: '5',
        categoryId: 'sashimi',
        name: 'Sashimi de Salmão (10 fatias)',
        description: 'Fatias frescas de salmão servidas com shoyu e wasabi',
        price: 42.90,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&q=80',
      },
      {
        id: '6',
        categoryId: 'hot',
        name: 'Hot Roll Filadélfia (8 peças)',
        description: 'Salmão, cream cheese, empanado e frito',
        price: 38.90,
        image: 'https://images.unsplash.com/photo-1562158147-f9bc4d17d8ec?w=400&q=80',
      },
    ],
  },
  '4': {
    name: 'Pasta & Vino',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80',
    rating: 4.6,
    deliveryTime: '25-35 min',
    deliveryFee: 'R$ 6,00',
    categories: ['Italiana', 'Massas'],
    menuCategories: [
      { id: 'pasta', name: 'Massas' },
      { id: 'risotto', name: 'Risotos' },
      { id: 'entrada', name: 'Entradas' },
      { id: 'drinks', name: 'Bebidas' },
    ],
    menuItems: [
      {
        id: '1',
        categoryId: 'pasta',
        name: 'Espaguete à Carbonara',
        description: 'Espaguete com bacon, ovos, parmesão e pimenta do reino',
        price: 42.90,
        image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80',
      },
      {
        id: '2',
        categoryId: 'pasta',
        name: 'Fettuccine Alfredo',
        description: 'Fettuccine com molho branco cremoso e parmesão',
        price: 39.90,
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80',
      },
      {
        id: '3',
        categoryId: 'pasta',
        name: 'Penne ao Molho Bolonhesa',
        description: 'Penne com molho de carne moída ao vinho tinto',
        price: 38.90,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80',
      },
      {
        id: '4',
        categoryId: 'pasta',
        name: 'Ravioli de Queijo',
        description: 'Ravioli recheado com quatro queijos ao molho de tomate',
        price: 45.90,
        image: 'https://images.unsplash.com/photo-1587740908075-9e245070dfaa?w=400&q=80',
      },
      {
        id: '5',
        categoryId: 'risotto',
        name: 'Risoto de Funghi',
        description: 'Arroz arbóreo com mix de cogumelos e parmesão',
        price: 48.90,
        image: 'https://images.unsplash.com/photo-1637876557384-e2b9e6f37091?w=400&q=80',
      },
      {
        id: '6',
        categoryId: 'entrada',
        name: 'Bruschetta',
        description: 'Pão italiano tostado com tomate, manjericão e azeite',
        price: 18.90,
        image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&q=80',
      },
      {
        id: '7',
        categoryId: 'drinks',
        name: 'Vinho Tinto Taça',
        description: 'Cabernet Sauvignon ou Merlot',
        price: 15.00,
      },
    ],
  },
  '5': {
    name: 'Feijoada da Casa',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80',
    rating: 4.8,
    deliveryTime: '35-45 min',
    deliveryFee: 'R$ 7,00',
    categories: ['Brasileira', 'Caseira'],
    menuCategories: [
      { id: 'pratos', name: 'Pratos Principais' },
      { id: 'porcoes', name: 'Porções' },
      { id: 'acompanhamentos', name: 'Acompanhamentos' },
      { id: 'bebidas', name: 'Bebidas' },
    ],
    menuItems: [
      {
        id: '1',
        categoryId: 'pratos',
        name: 'Feijoada Completa',
        description: 'Feijão preto, linguiça, costela, bacon, acompanha arroz, couve, laranja e farofa',
        price: 52.90,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80',
      },
      {
        id: '2',
        categoryId: 'pratos',
        name: 'Virado à Paulista',
        description: 'Tutu de feijão, bisteca, couve, ovo, linguiça e torresmo',
        price: 45.90,
        image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80',
      },
      {
        id: '3',
        categoryId: 'pratos',
        name: 'Picanha na Chapa',
        description: 'Picanha grelhada com arroz, feijão tropeiro, farofa e vinagrete',
        price: 58.90,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80',
      },
      {
        id: '4',
        categoryId: 'pratos',
        name: 'Moqueca de Peixe',
        description: 'Peixe ao molho de dendê, leite de coco, pimentões, acompanha arroz e pirão',
        price: 49.90,
        image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80',
      },
      {
        id: '5',
        categoryId: 'porcoes',
        name: 'Porção de Torresmo',
        description: 'Torresmo crocante com limão (300g)',
        price: 28.90,
        image: 'https://images.unsplash.com/photo-1625937286074-9ca519d5d9df?w=400&q=80',
      },
      {
        id: '6',
        categoryId: 'porcoes',
        name: 'Bolinho de Bacalhau (10 unidades)',
        description: 'Bolinhos crocantes de bacalhau com azeitonas',
        price: 32.90,
        image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&q=80',
      },
      {
        id: '7',
        categoryId: 'acompanhamentos',
        name: 'Arroz Branco',
        description: 'Porção individual de arroz',
        price: 8.00,
      },
      {
        id: '8',
        categoryId: 'acompanhamentos',
        name: 'Farofa Especial',
        description: 'Farofa com bacon, ovos e cebolinha',
        price: 12.00,
      },
      {
        id: '9',
        categoryId: 'bebidas',
        name: 'Caipirinha',
        description: 'Limão, cachaça, açúcar e gelo',
        price: 16.00,
      },
    ],
  },
};

export function Restaurant() {
  const navigate = useNavigate();
  const { id } = useParams();

  const restaurantData = useMemo(() => {
    return restaurantsData[id || '1'] || restaurantsData['1'];
  }, [id]);

  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    if (restaurantData.menuCategories.length > 0) {
      setSelectedCategory(restaurantData.menuCategories[0].id);
    }
  }, [restaurantData]);

  const handleAddItem = (itemName: string) => {
    toast.success(`${itemName} adicionado ao carrinho!`, {
      duration: 2000,
      style: {
        background: '#10B981',
        color: 'white',
        border: 'none',
      },
    });
  };

  const filteredItems = restaurantData.menuItems.filter(
    (item: any) => item.categoryId === selectedCategory
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="relative">
        <ImageWithFallback
          src={restaurantData.image}
          alt={restaurantData.name}
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        <button
          onClick={() => navigate('/')}
          className="absolute top-4 left-4 w-11 h-11 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all active:scale-90"
        >
          <ArrowLeft size={20} className="text-gray-900" />
        </button>
      </div>

      <div className="bg-white px-5 py-5 shadow-sm">
        <div className="max-w-md mx-auto">
          <h1 className="font-bold text-3xl text-gray-900 mb-2 leading-tight">
            {restaurantData.name}
          </h1>

          <p className="text-sm text-gray-500 mb-4 font-medium">
            {restaurantData.categories.join(' • ')}
          </p>

          <div className="flex items-center gap-5 text-sm">
            <div className="flex items-center gap-1.5">
              <Star size={18} className="text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-gray-900">{restaurantData.rating}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Clock size={18} className="text-gray-400" />
              <span className="text-gray-700 font-medium">{restaurantData.deliveryTime}</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Info size={18} className="text-gray-400" />
              <span className="text-gray-700 font-medium">{restaurantData.deliveryFee}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-b border-gray-200 sticky top-0 z-10 overflow-x-auto shadow-sm">
        <div className="flex gap-2.5 px-5 py-4 max-w-md mx-auto">
          {restaurantData.menuCategories.map((category: any) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all active:scale-95 ${
                selectedCategory === category.id
                  ? 'bg-[#FF3B30] text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-xl text-gray-900 mb-4">
            {restaurantData.menuCategories.find((c: any) => c.id === selectedCategory)?.name}
          </h3>

          <div>
            {filteredItems.map((item: any) => (
              <MenuItem
                key={item.id}
                {...item}
                onAdd={() => handleAddItem(item.name)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 px-5 pb-5 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-8">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/cart')}
            className="w-full bg-[#FF3B30] text-white font-bold text-base py-4 rounded-2xl shadow-xl hover:bg-[#E63329] hover:shadow-2xl transition-all active:scale-[0.98]"
          >
            Ver carrinho
          </button>
        </div>
      </div>
    </div>
  );
}
