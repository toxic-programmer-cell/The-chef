import { HistoryGroup, HistoryDishItem } from '../components/HistoryAccordionList';
import { apiClient } from '../api/client';

export interface BackendMealRecord {
  id: string;
  hostel_id?: string | null;
  hostelId?: string | null;
  meal_time?: string | null;
  mealTime?: string | null;
  food_name?: string;
  foodName?: string;
  mealName?: string;
  name?: string;
  image_url?: string;
  imageUrl?: string;
  image?: string;
  quantity: number | string;
  meal_date?: string;
  mealDate?: string;
  date?: string;
  created_at?: string;
  createdAt?: string;
  createdBy?: string | null;
  updatedAt?: string;
  unit: string;
}

const getAbsoluteImageUrl = (url?: string | null): string => {
  if (!url) {
    return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80';
  }
  if (url.startsWith('file://') || url.startsWith('content://')) {
    return 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80';
  }
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  const baseURL = apiClient.defaults.baseURL || 'http://10.202.101.123:5000/api';
  const origin = baseURL.replace(/\/api\/?$/, '');
  const cleanPath = url.startsWith('/') ? url : `/${url}`;
  return `${origin}${cleanPath}`;
};

const formatDateString = (rawDate: string): string => {
  try {
    const parts = rawDate.split('T')[0].split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const d = new Date(year, month, day);
      const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
      const monthName = [
        'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
      ][d.getMonth()];
      return `${dayName}, ${day} ${monthName} ${year}`;
    }
  } catch { }
  return rawDate;
};

export const transformBackendRecordsToHistoryGroups = (
  records: BackendMealRecord[]
): HistoryGroup[] => {
  if (!Array.isArray(records) || records.length === 0) {
    return [];
  }

  const groupMap: Record<string, HistoryDishItem[]> = {};
  const dateStringMap: Record<string, string> = {};

  records.forEach((record) => {
    const rawDateStr = record.meal_date || record.mealDate || record.date || record.created_at || record.createdAt || new Date().toISOString();
    const rawDate = rawDateStr.split('T')[0];

    if (!groupMap[rawDate]) {
      groupMap[rawDate] = [];
      dateStringMap[rawDate] = formatDateString(rawDate);
    }

    const dishName = record.food_name || record.foodName || record.mealName || record.name || 'Food Item';
    const dishQty = typeof record.quantity === 'number'
      ? String(record.quantity)
      : record.quantity || '1';
    const dishImage = getAbsoluteImageUrl(record.image_url || record.imageUrl || record.image);

    groupMap[rawDate].push({
      id: record.id || `dish-${Date.now()}-${Math.random()}`,
      name: dishName,
      quantity: dishQty,
      unit: record.unit,
      imageUri: dishImage,
      hostel_id: record.hostel_id || undefined,
    });
  });

  const sortedDates = Object.keys(groupMap).sort((a, b) => (a < b ? 1 : -1));

  return sortedDates.map((dateKey) => ({
    id: `group-${dateKey}`,
    dateString: dateStringMap[dateKey] || dateKey,
    dishes: groupMap[dateKey],
  }));
};
