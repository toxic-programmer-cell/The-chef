import { MealMenuCategory, MenuItemDish } from '../components/MenuAccordionList';

export interface ScheduledMealRecord {
  id?: string;
  hostel_id?: string;
  meal_time?: string;
  mealTime?: string;
  food_name?: string;
  foodName?: string;
  meal_name?: string;
  mealName?: string;
  name?: string;
  quantity?: number | string;
  unit?: string;
  image_url?: string;
  imageUrl?: string;
  image?: string;
  date?: string;
  meal_date?: string;
}

const formatDateLabel = (dateStr?: string): string => {
  if (!dateStr) return 'Today';
  try {
    const parts = dateStr.split('T')[0].split('-');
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
  } catch {}
  return dateStr;
};

export const transformScheduledMealsToCategories = (
  records: ScheduledMealRecord[],
  selectedDateStr?: string
): MealMenuCategory[] => {
  const formattedDate = formatDateLabel(selectedDateStr);

  const morningDishes: MenuItemDish[] = [];
  const afternoonDishes: MenuItemDish[] = [];
  const eveningDishes: MenuItemDish[] = [];

  if (Array.isArray(records)) {
    records.forEach((record, index) => {
      const dishName =
        record.meal_name ||
        record.mealName ||
        record.food_name ||
        record.foodName ||
        record.name ||
        'Food Item';
      const rawQty = record.quantity !== undefined && record.quantity !== null ? String(record.quantity) : '1';
      const dishUnit = record.unit || 'kg';
      const validImage =
        (record.image_url && record.image_url.trim() !== '')
          ? record.image_url
          : (record.imageUrl && record.imageUrl.trim() !== '')
          ? record.imageUrl
          : (record.image && record.image.trim() !== '')
          ? record.image
          : null;

      const dishImage =
        validImage ||
        'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80';

      const dish: MenuItemDish = {
        id: record.id || `scheduled-dish-${index}-${Date.now()}`,
        name: dishName,
        quantity: rawQty,
        unit: dishUnit,
        imageUri: dishImage,
      };

      const mealTime = (record.meal_time || record.mealTime || 'Morning').toLowerCase();

      if (mealTime.includes('morning') || mealTime.includes('breakfast')) {
        morningDishes.push(dish);
      } else if (mealTime.includes('afternoon') || mealTime.includes('lunch')) {
        afternoonDishes.push(dish);
      } else if (mealTime.includes('evening') || mealTime.includes('dinner')) {
        eveningDishes.push(dish);
      } else {
        morningDishes.push(dish);
      }
    });
  }

  return [
    {
      id: 'morning-menu',
      title: 'Morning Menu',
      iconName: 'weather-sunset',
      dateString: formattedDate,
      dishes: morningDishes,
    },
    {
      id: 'afternoon-menu',
      title: 'Afternoon Menu',
      iconName: 'white-balance-sunny',
      dateString: formattedDate,
      dishes: afternoonDishes,
    },
    {
      id: 'evening-menu',
      title: 'Evening Menu',
      iconName: 'weather-night',
      dateString: formattedDate,
      dishes: eveningDishes,
    },
  ];
};
