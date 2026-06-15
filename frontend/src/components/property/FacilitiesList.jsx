import React from 'react';
import FacilityIcon from '../ui/FacilityIcon';

const FacilitiesList = ({ facilities = [] }) => {
  if (!facilities || facilities.length === 0) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
      {facilities.map(facility => (
        <FacilityIcon 
          key={facility.id} 
          iconName={facility.icon || 'star'} 
          name={facility.name} 
        />
      ))}
    </div>
  );
};

export default FacilitiesList;
