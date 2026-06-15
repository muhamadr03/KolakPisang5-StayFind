export const formatRupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(number);
};

export const getGenderLabel = (type) => {
  switch (type) {
    case 'male':
      return 'Putra';
    case 'female':
      return 'Putri';
    case 'mixed':
      return 'Campur';
    default:
      return 'Campur';
  }
};
