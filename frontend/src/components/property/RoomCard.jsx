import React from 'react';
import { formatRupiah } from '../../lib/helpers';

const RoomCard = ({ room }) => {
  const isAvailable = room.room_status === 'available';

  return (
    <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex justify-between items-center">
      <div>
        <h4 className="font-heading font-medium text-gray-900 mb-1">
          Kamar {room.room_code}
        </h4>
        <p className="text-sm text-gray-500">
          Status: <span className={isAvailable ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
            {isAvailable ? 'Tersedia' : 'Penuh'}
          </span>
        </p>
      </div>
      
      <div className="text-right">
        <p className="text-lg font-bold text-gray-900">{formatRupiah(room.room_price)}</p>
        <p className="text-xs text-gray-500">/ bulan</p>
      </div>
    </div>
  );
};

export default RoomCard;
