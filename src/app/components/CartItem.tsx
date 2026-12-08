import { Plus, Minus, Trash2 } from 'lucide-react';

interface CartItemProps {
  id: string;
  name: string;
  price: number;
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export function CartItem({
  name,
  price,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  const itemTotal = price * quantity;

  return (
    <div className="flex items-start justify-between py-5 border-b border-gray-100 last:border-0 gap-4">
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-base text-gray-900 mb-2 leading-snug">{name}</h4>
        <div className="flex items-baseline gap-2">
          <p className="text-sm text-gray-500">
            R$ {price.toFixed(2).replace('.', ',')}
          </p>
          {quantity > 1 && (
            <>
              <span className="text-sm text-gray-400">×</span>
              <p className="text-sm text-gray-500">{quantity}</p>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col items-end gap-3">
        <p className="font-bold text-lg text-gray-900 whitespace-nowrap">
          R$ {itemTotal.toFixed(2).replace('.', ',')}
        </p>

        <div className="flex items-center gap-1 bg-gray-50 rounded-full px-1.5 py-1.5 border border-gray-200">
          <button
            onClick={quantity === 1 ? onRemove : onDecrease}
            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-[#FF3B30] hover:bg-white rounded-full transition-all active:scale-90"
          >
            {quantity === 1 ? <Trash2 size={16} /> : <Minus size={18} strokeWidth={2.5} />}
          </button>

          <span className="font-bold text-base text-gray-900 w-8 text-center">
            {quantity}
          </span>

          <button
            onClick={onIncrease}
            className="w-8 h-8 flex items-center justify-center text-[#FF3B30] hover:bg-red-50 rounded-full transition-all active:scale-90"
          >
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
