import caribbean from '../Images/yacht-sea-sunset.jpg';
import mediterranean from '../Images/blue-villa-beautiful-sea-hotel.jpg';
import alaska from '../Images/luxurious-cruise-ship.jpg';
import asia from '../Images/arborek-island-atoll.jpg';

const imageMap = {
  'yacht-sea-sunset.jpg': caribbean,
  'blue-villa-beautiful-sea-hotel.jpg': mediterranean,
  'luxurious-cruise-ship.jpg': alaska,
  'arborek-island-atoll.jpg': asia
};

export function voyageImage(image) {
  if (!image) return '';
  if (/^(https?:|\/)/.test(image) || image.startsWith('data:')) return image;
  return imageMap[image] || image;
}
