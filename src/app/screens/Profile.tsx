import { User, MapPin, CreditCard, Heart, HelpCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router';

const menuItems = [
  { icon: User, label: 'Meus dados', path: '/profile/data' },
  { icon: MapPin, label: 'Endereços', path: '/profile/addresses' },
  { icon: CreditCard, label: 'Pagamentos', path: '/profile/payments' },
  { icon: Heart, label: 'Favoritos', path: '/profile/favorites' },
  { icon: HelpCircle, label: 'Ajuda', path: '/profile/help' },
];

export function Profile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white px-5 pt-14 pb-8 shadow-sm">
        <div className="max-w-md mx-auto">
          <h1 className="font-bold text-3xl text-gray-900 mb-8">Perfil</h1>

          <div className="flex items-center gap-5">
            <div className="w-20 h-20 bg-gradient-to-br from-[#FF3B30] to-[#E63329] rounded-full flex items-center justify-center shadow-md">
              <User size={36} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-xl text-gray-900 mb-1">João Silva</p>
              <p className="text-sm text-gray-500 font-medium">joao.silva@email.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        <div className="max-w-md mx-auto space-y-5">
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-all active:bg-gray-100 ${
                    index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <Icon size={22} className="text-gray-600" />
                  </div>
                  <span className="flex-1 text-left font-bold text-base text-gray-900">
                    {item.label}
                  </span>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="text-gray-400"
                  >
                    <path
                      d="M7.5 15L12.5 10L7.5 5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          <button className="w-full bg-white text-[#FF3B30] font-bold text-base py-4 rounded-2xl border-2 border-gray-200 hover:bg-red-50 hover:border-red-200 transition-all active:scale-95 flex items-center justify-center gap-2 shadow-sm">
            <LogOut size={20} strokeWidth={2.5} />
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
}
