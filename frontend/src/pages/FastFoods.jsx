import React, { useEffect, useState } from 'react';
import { Search, Utensils, Filter } from 'lucide-react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const subcategories = [
  { name: 'All Fast Foods', icon: '🍔', value: '' },
  { name: 'Burgers', icon: '🍔', value: 'Burgers' },
  { name: 'Pizza', icon: '🍕', value: 'Pizza' },
  { name: 'Fried Chicken', icon: '🍗', value: 'Fried Chicken' },
  { name: 'Wraps', icon: '🌯', value: 'Wraps' },
  { name: 'Sandwiches', icon: '🥪', value: 'Sandwiches' },
  { name: 'Fries', icon: '🍟', value: 'Fries' },
  { name: 'Hot Dogs', icon: '🌭', value: 'Hot Dogs' },
  { name: 'Tacos', icon: '🌮', value: 'Tacos' },
  { name: 'Nuggets', icon: '🍗', value: 'Nuggets' },
];

const FastFoods = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubcategory, setSelectedSubcategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchFastFoods = async () => {
      setLoading(true);
      try {
        const response = await axios.get('/api/products?category=fast-food');
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching fast foods:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFastFoods();
  }, []);

  const filteredProducts = products.filter((item) => {
    const matchesSub = selectedSubcategory
      ? item.subcategory.toLowerCase() === selectedSubcategory.toLowerCase()
      : true;
    const matchesSearch = searchQuery
      ? item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesSub && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-3xl p-8 sm:p-12 text-white space-y-4 shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-2xl">
            🍔
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-yellow-300">
            BiteZone Fast Food Menu
          </span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black">FAST FOODS</h1>
        <p className="text-red-100 text-sm max-w-xl">
          Hot, fresh & juicy gourmet burgers, cheesy pizzas, crispy chicken tenders, loaded fries, wraps & hot dogs!
        </p>
      </div>

      {/* Search & Subcategory Filter Bar */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
          
          {/* Subcategory Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 no-scrollbar">
            {subcategories.map((sub) => (
              <button
                key={sub.name}
                onClick={() => setSelectedSubcategory(sub.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedSubcategory === sub.value
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span>{sub.icon}</span>
                <span>{sub.name}</span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search fast foods..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-red-600 focus:bg-white transition-all"
            />
          </div>

        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-96 bg-gray-200 rounded-3xl animate-pulse"></div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 p-8 space-y-3">
          <Utensils className="w-12 h-12 text-gray-300 mx-auto" />
          <h3 className="text-xl font-bold text-gray-800">No fast foods found</h3>
          <p className="text-xs text-gray-500">Try adjusting your category filter or search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id || product.name} product={product} />
          ))}
        </div>
      )}

    </div>
  );
};

export default FastFoods;
