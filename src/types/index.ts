export interface FoodItem {
  id: string;
  itemNumber: number;
  name: string;
  quantity: string;
  imageUri?: string | null;
}

export interface HostelInfo {
  hostelNumber: string;
  totalStudents: string;
}

export type ChefStatus = 'active' | 'offline';

export interface UploadHistoryItem {
  id: string;
  date: string;
  timestamp: number;
  hostelInfo: HostelInfo;
  foodItems: FoodItem[];
  status: 'Completed' | 'Pending';
}

export interface MenuItem {
  id: string;
  day: string;
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
  title: string;
  description: string;
}
