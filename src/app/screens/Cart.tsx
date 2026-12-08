import { useState } from 'react';
import { ArrowLeft, Tag } from 'lucide-react';
import { useNavigate } from 'react-router';
import { CartItem } from '../components/CartItem';

interface CartItemType {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export function Cart() {
  const navigate = useNavigate();
  const [items, setItems] = useState<CartItemType[]>([
    { id: '1', name: 'X-Bacon Premium', price: 28.90, quantity: 2 },
    { id: '2', name: 'Classic Burger', price: 24.90, quantity: 1 },
    { id: '4', name: 'Batata Frita', price: 12.90, quantity: 1 },
  ]);

  const handleIncrease = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 5.00;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-5 pb-20">
        <div className="text-center max-w-sm">
          <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Tag size={48} className="text-gray-400" />
          </div>
          <h2 className="font-bold text-2xl text-gray-900 mb-3">Carrinho vazio</h2>
          <p className="text-gray-500 mb-8 text-base leading-relaxed">Adicione itens deliciosos para começar seu pedido</p>
          <button
            onClick={() => navigate('/')}
            className="px-10 py-4 bg-[#FF3B30] text-white font-bold rounded-2xl hover:bg-[#E63329] shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            Explorar restaurantes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-5 pt-14 pb-6 shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="hover:bg-gray-100 rounded-full p-2 -ml-2 transition-colors active:scale-90"
            >
              <ArrowLeft size={24} className="text-gray-900" />
            </button>
            <h1 className="font-bold text-3xl text-gray-900">Carrinho</h1>
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="max-w-md mx-auto space-y-5">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Burger House</h3>

            <div>
              {items.map((item) => (
                <CartItem
                  key={item.id}
                  {...item}
                  onIncrease={() => handleIncrease(item.id)}
                  onDecrease={() => handleDecrease(item.id)}
                  onRemove={() => handleRemove(item.id)}
                />
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Resumo do pedido</h3>

            <div className="space-y-3">
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900 font-semibold">
                  R$ {subtotal.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="flex justify-between text-base">
                <span className="text-gray-600">Taxa de entrega</span>
                <span className="text-gray-900 font-semibold">
                  R$ {deliveryFee.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="border-t-2 border-gray-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-lg text-gray-900">Total</span>
                <span className="font-bold text-gray-900 text-2xl">
                  R$ {total.toFixed(2).replace('.', ',')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 px-5 pb-5 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-8">
        <div className="max-w-md mx-auto">
          <button
            onClick={() => navigate('/payment')}
            className="w-full bg-[#FF3B30] text-white font-bold text-base py-4 rounded-2xl shadow-xl hover:bg-[#E63329] hover:shadow-2xl transition-all active:scale-[0.98]"
          >
            Finalizar pedido · R$ {total.toFixed(2).replace('.', ',')}
          </button>
        </div>
      </div>
    </div>
  );
}
