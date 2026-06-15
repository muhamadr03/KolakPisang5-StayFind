import React from 'react';
import * as Icons from 'lucide-react';

const FacilityIcon = ({ iconName, name, className = '' }) => {
  // Convert icon name from database (e.g. 'wifi', 'wind') to Lucide component name (e.g. 'Wifi', 'Wind')
  const toPascalCase = (str) => {
    return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join('');
  };
  
  const IconComponent = Icons[toPascalCase(iconName)] || Icons.CheckCircle;

  return (
    <div className={`flex items-center space-x-2 text-gray-600 ${className}`}>
      <IconComponent className="w-5 h-5 text-brand-500" />
      <span className="text-sm">{name}</span>
    </div>
  );
};

export default FacilityIcon;
