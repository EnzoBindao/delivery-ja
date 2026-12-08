import { useState } from 'react';
import { ArrowLeft, CreditCard, Smartphone, Wallet, Lock } from 'lucide-react';
import { useNavigate } from 'react-router';

const paymentMethods = [
  { id: 'credit', icon: CreditCard, name: 'Cartão de crédito', description: 'Visa, Mastercard, Elo' },
  { id: 'pix', icon: Smartphone, name: 'PIX', description: 'Aprovação imediata' },
  { id: 'wallet', icon: Wallet, name: 'Carteira digital', description: 'Saldo disponível: R$ 0,00' },
];

export function Payment() {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState('credit');
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  const handleProceed = () => {
    setShowLoginPrompt(true);
  };

  const handleLogin = () => {
    navigate('/orders');
  };

  if (showLoginPrompt) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="bg-white px-5 pt-14 pb-6 shadow-sm">
          <div className="max-w-md mx-auto">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowLoginPrompt(false)}
                className="hover:bg-gray-100 rounded-full p-2 -ml-2 transition-colors active:scale-90"
              >
                <ArrowLeft size={24} className="text-gray-900" />
              </button>
              <h1 className="font-bold text-3xl text-gray-900">Login</h1>
            </div>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-5">
          <div className="max-w-md w-full">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-red-50 to-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Lock size={36} className="text-[#FF3B30]" />
              </div>

              <h2 className="font-bold text-2xl text-gray-900 mb-3">
                Quase lá!
              </h2>
              <p className="text-gray-600 mb-8 text-base leading-relaxed">
                Para finalizar seu pedido, faça login ou crie uma conta gratuita
              </p>

              <div className="space-y-3">
                <button
                  onClick={handleLogin}
                  className="w-full bg-[#FF3B30] text-white font-bold py-4 rounded-2xl hover:bg-[#E63329] shadow-lg hover:shadow-xl transition-all active:scale-95"
                >
                  Entrar com e-mail
                </button>

                <button className="w-full bg-white text-gray-900 font-semibold py-4 rounded-2xl border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all active:scale-95">
                  Entrar com Google
                </button>

                <button className="w-full bg-white text-gray-900 font-semibold py-4 rounded-2xl border-2 border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all active:scale-95">
                  Entrar com Apple
                </button>
              </div>

              <p className="text-sm text-gray-500 mt-8">
                Não tem conta?{' '}
                <button className="text-[#FF3B30] font-bold hover:underline">
                  Cadastre-se grátis
                </button>
              </p>
            </div>
          </div>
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
              onClick={() => navigate('/cart')}
              className="hover:bg-gray-100 rounded-full p-2 -ml-2 transition-colors active:scale-90"
            >
              <ArrowLeft size={24} className="text-gray-900" />
            </button>
            <h1 className="font-bold text-3xl text-gray-900">Pagamento</h1>
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="max-w-md mx-auto space-y-5">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-5 flex items-start gap-3">
            <Lock size={22} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-900 leading-relaxed">
              <span className="font-bold">Etapa final:</span> Você será redirecionado para fazer login e confirmar o pagamento
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-5">
              Forma de pagamento
            </h3>

            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all active:scale-[0.98] ${
                      selectedMethod === method.id
                        ? 'border-[#FF3B30] bg-red-50 shadow-sm'
                        : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                      selectedMethod === method.id ? 'bg-[#FF3B30]' : 'bg-gray-100'
                    }`}>
                      <Icon
                        size={26}
                        className={selectedMethod === method.id ? 'text-white' : 'text-gray-600'}
                      />
                    </div>

                    <div className="flex-1 text-left min-w-0">
                      <p className="font-bold text-base text-gray-900">{method.name}</p>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>

                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      selectedMethod === method.id
                        ? 'border-[#FF3B30]'
                        : 'border-gray-300'
                    }`}>
                      {selectedMethod === method.id && (
                        <div className="w-3.5 h-3.5 rounded-full bg-[#FF3B30]" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Resumo do pedido</h3>

            <div className="space-y-3">
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900 font-semibold">R$ 95,60</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Taxa de entrega</span>
                <span className="text-gray-900 font-semibold">R$ 5,00</span>
              </div>
              <div className="border-t-2 border-gray-200 pt-4 flex justify-between items-center">
                <span className="font-bold text-lg text-gray-900">Total</span>
                <span className="font-bold text-gray-900 text-2xl">R$ 100,60</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-16 left-0 right-0 px-5 pb-5 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pt-8">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleProceed}
            className="w-full bg-[#FF3B30] text-white font-bold text-base py-4 rounded-2xl shadow-xl hover:bg-[#E63329] hover:shadow-2xl transition-all active:scale-[0.98]"
          >
            Continuar para login
          </button>
        </div>
      </div>
    </div>
  );
}
