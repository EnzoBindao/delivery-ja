import { Star, Clock, DollarSign } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RestaurantCardProps {
  id: string;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  categories: string[];
  onClick?: () => void;
}

export function RestaurantCard({
  name,
  image,
  rating,
  deliveryTime,
  deliveryFee,
  categories,
  onClick,
}: RestaurantCardProps) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg active:scale-[0.98] transition-all text-left border border-gray-100"
    >
      <div className="relative h-44 w-full overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1.5 shadow-md flex items-center gap-1">
          <Star size={14} className="text-yellow-500 fill-yellow-500" />
          <span className="text-sm font-bold text-gray-900">{rating}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-900 mb-2.5 leading-tight">{name}</h3>

        <p className="text-sm text-gray-500 mb-3">{categories.join(' • ')}</p>

        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-gray-400" />
            <span className="text-gray-700 font-medium">{deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <DollarSign size={16} className="text-gray-400" />
            <span className={`font-semibold ${deliveryFee === 'Grátis' ? 'text-green-600' : 'text-gray-700'}`}>
              {deliveryFee}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
