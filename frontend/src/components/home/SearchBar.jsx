import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Users } from 'lucide-react';

const SearchBar = ({ initialValues = {} }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState(initialValues.search || '');
  const [genderType, setGenderType] = useState(initialValues.gender_type || '');
  
  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (genderType) params.append('gender_type', genderType);
    
    navigate(`/kost?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="flex flex-col md:flex-row w-full gap-2 md:gap-0 relative">
      
      {/* Location Input */}
      <div className="flex-1 flex items-center px-4 py-2 md:border-r border-gray-200">
        <MapPin className="text-gray-400 w-5 h-5 flex-shrink-0" />
        <input 
          type="text" 
          placeholder="Masukkan lokasi atau nama kost..." 
          className="w-full bg-transparent border-none focus:ring-0 text-gray-800 placeholder-gray-400 px-3 outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <hr className="md:hidden border-gray-100 mx-4" />

      {/* Tipe Kost Select */}
      <div className="flex-1 md:max-w-[250px] flex items-center px-4 py-2">
        <Users className="text-gray-400 w-5 h-5 flex-shrink-0" />
        <select 
          className="w-full bg-transparent border-none focus:ring-0 text-gray-800 px-3 outline-none appearance-none cursor-pointer"
          value={genderType}
          onChange={(e) => setGenderType(e.target.value)}
        >
          <option value="">Semua Tipe</option>
          <option value="male">Kost Putra</option>
          <option value="female">Kost Putri</option>
          <option value="mixed">Kost Campur</option>
        </select>
      </div>

      {/* Submit Button */}
      <div className="mt-2 md:mt-0 md:ml-2">
        <button 
          type="submit" 
          className="w-full md:w-auto bg-brand-500 hover:bg-brand-600 text-white rounded-xl md:rounded-full px-8 py-3.5 font-medium transition-colors flex items-center justify-center whitespace-nowrap shadow-md shadow-brand-500/30 hover:shadow-lg hover:shadow-brand-500/40"
        >
          <Search className="w-5 h-5 mr-2" />
          Cari Kost
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
