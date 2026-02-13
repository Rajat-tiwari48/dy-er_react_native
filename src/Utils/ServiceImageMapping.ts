export const getServiceImage = (category: string) => {
  const cat = category?.toLowerCase() || '';
  if (cat.includes('electrician')) return require('../Assets/Images/Electrician.jpeg');
  if (cat.includes('plumber')) return require('../Assets/Images/plumber.jpeg');
  if (cat.includes('mechanic')) return require('../Assets/Images/CarMechanic.jpg');
  if (cat.includes('technician')) return require('../Assets/Images/Technician.jpeg');
  if (cat.includes('saloon')) return require('../Assets/Images/saloon.jpeg');
  return null;
};
