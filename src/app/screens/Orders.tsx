import { ArrowLeft, CheckCircle2, Clock, Package, MapPin, Phone } from 'lucide-react';
import { useNavigate } from 'react-router';

const orderSteps = [
  { id: 1, label: 'Pedido confirmado', status: 'completed', time: '14:30' },
  { id: 2, label: 'Em preparação', status: 'completed', time: '14:35' },
  { id: 3, label: 'Saiu para entrega', status: 'active', time: '14:45' },
  { id: 4, label: 'Entregue', status: 'pending', time: '' },
];

export function Orders() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-5 pt-14 pb-6 shadow-sm sticky top-0 z-10">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="hover:bg-gray-100 rounded-full p-2 -ml-2 transition-colors active:scale-90"
            >
              <ArrowLeft size={24} className="text-gray-900" />
            </button>
            <h1 className="font-bold text-3xl text-gray-900">Pedido #1234</h1>
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="max-w-md mx-auto space-y-5">
          <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-3xl p-6 text-white shadow-lg">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-14 h-14 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <Package size={28} className="text-white" />
              </div>
              <div>
                <p className="text-white text-opacity-90 text-sm font-medium mb-1">Previsão de entrega</p>
                <p className="font-bold text-3xl">15:00 - 15:20</p>
              </div>
            </div>

            <div className="bg-white bg-opacity-95 rounded-2xl p-4 backdrop-blur-sm border border-white border-opacity-20">
              <p className="text-sm text-gray-900 leading-relaxed font-semibold">
                Seu pedido está a caminho! O entregador chegará em breve.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-6">Acompanhe seu pedido</h3>

            <div className="relative">
              {orderSteps.map((step, index) => {
                const isLast = index === orderSteps.length - 1;
                const isCompleted = step.status === 'completed';
                const isActive = step.status === 'active';

                return (
                  <div key={step.id} className="relative flex gap-4 pb-8 last:pb-0">
                    {!isLast && (
                      <div
                        className={`absolute left-[19px] top-10 w-1 h-full rounded-full ${
                          isCompleted ? 'bg-green-500' : 'bg-gray-200'
                        }`}
                      />
                    )}

                    <div className="relative z-10">
                      {isCompleted && (
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center shadow-md">
                          <CheckCircle2 size={22} className="text-white" strokeWidth={2.5} />
                        </div>
                      )}
                      {isActive && (
                        <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                          <Clock size={20} className="text-white" strokeWidth={2.5} />
                        </div>
                      )}
                      {step.status === 'pending' && (
                        <div className="w-10 h-10 bg-gray-200 rounded-full shadow-sm" />
                      )}
                    </div>

                    <div className="flex-1 pt-1.5">
                      <p className={`font-bold text-base leading-snug ${
                        isActive ? 'text-emerald-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                      }`}>
                        {step.label}
                      </p>
                      {step.time && (
                        <p className="text-sm text-gray-500 mt-1 font-medium">{step.time}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-4">Detalhes do pedido</h3>

            <div className="space-y-3">
              <div className="flex justify-between text-base">
                <span className="text-gray-600">2x X-Bacon Premium</span>
                <span className="text-gray-900 font-semibold">R$ 57,80</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="text-gray-600">1x Classic Burger</span>
                <span className="text-gray-900 font-semibold">R$ 24,90</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="text-gray-600">1x Batata Frita</span>
                <span className="text-gray-900 font-semibold">R$ 12,90</span>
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

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin size={20} className="text-gray-600" />
              </div>
              <div>
                <p className="text-base font-bold text-gray-900 mb-1">Endereço de entrega</p>
                <p className="text-sm text-gray-600 leading-relaxed">Rua das Flores, 123 - Centro</p>
              </div>
            </div>
          </div>

          <button className="w-full bg-white text-emerald-600 font-bold text-base py-4 rounded-2xl border-2 border-emerald-600 hover:bg-emerald-50 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-sm">
            <Phone size={20} strokeWidth={2.5} />
            Ligar para o entregador
          </button>
        </div>
      </div>
    </div>
  );
}
