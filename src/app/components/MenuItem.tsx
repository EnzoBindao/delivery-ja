import { Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuItemProps {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  onAdd: () => void;
}

export function MenuItem({ name, description, price, image, onAdd }: MenuItemProps) {
  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-base text-gray-900 mb-1.5 leading-snug">{name}</h4>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2 leading-relaxed">{description}</p>
        <p className="font-bold text-lg text-gray-900">
          R$ {price.toFixed(2).replace('.', ',')}
        </p>
      </div>

      {image && (
        <div className="relative w-28 h-28 flex-shrink-0">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover rounded-2xl border border-gray-100"
          />
          <button
            onClick={onAdd}
            className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#FF3B30] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#E63329] hover:shadow-xl transition-all active:scale-90"
          >
            <Plus size={20} strokeWidth={2.5} />
          </button>
        </div>
      )}

      {!image && (
        <button
          onClick={onAdd}
          className="w-10 h-10 bg-[#FF3B30] text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#E63329] hover:shadow-xl transition-all active:scale-90 self-end"
        >
          <Plus size={20} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
