import { Home, Search, ShoppingCart, User, Receipt } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';

interface NavItem {
  icon: typeof Home;
  label: string;
  path: string;
}

const navItems: NavItem[] = [
  { icon: Home, label: 'Início', path: '/' },
  { icon: Search, label: 'Buscar', path: '/search' },
  { icon: ShoppingCart, label: 'Carrinho', path: '/cart' },
  { icon: Receipt, label: 'Pedidos', path: '/orders' },
  { icon: User, label: 'Perfil', path: '/profile' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom shadow-2xl">
      <div className="max-w-md mx-auto flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all min-w-[60px] ${
                isActive ? 'bg-red-50' : 'hover:bg-gray-50'
              }`}
            >
              <Icon
                size={24}
                className={isActive ? 'text-[#FF3B30]' : 'text-gray-400'}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-[10px] font-medium ${
                  isActive ? 'text-[#FF3B30]' : 'text-gray-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
