import { BrowserRouter, Routes, Route } from 'react-router';
import { Toaster } from 'sonner';
import { BottomNav } from './components/BottomNav';
import { Home } from './screens/Home';
import { SearchScreen } from './screens/SearchScreen';
import { Restaurant } from './screens/Restaurant';
import { Cart } from './screens/Cart';
import { Payment } from './screens/Payment';
import { Orders } from './screens/Orders';
import { Profile } from './screens/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchScreen />} />
          <Route path="/restaurant/:id" element={<Restaurant />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

        <BottomNav />
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: 'white',
              color: '#1F2937',
              border: '1px solid #E5E7EB',
              borderRadius: '16px',
              padding: '16px',
              fontSize: '14px',
              fontWeight: '600',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            },
            className: 'font-sans',
          }}
        />
      </div>
    </BrowserRouter>
  );
}