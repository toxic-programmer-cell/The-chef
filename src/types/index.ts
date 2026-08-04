export type ChefStatus = 'On Duty' | 'Off Duty' | 'active' | 'offline';

export type MealCategory = 'All Meals' | 'Lunch' | 'Dinner' | 'Breakfast';
export type OrderCategory = 'All Orders' | 'Lunch' | 'Dinner' | 'Breakfast';

export type RecordStatus = 'Synced' | 'Verified';
export type OrderStatus = 'Preparing' | 'Prepared' | 'Pending';

export type QuantityUnit = 'kg' | 'pieces' | 'liters';

export interface PreparedDish {
  id: string;
  name: string;
  quantity: string;
  unit?: QuantityUnit;
  imageUri: string;
}

export interface FoodUploadRecord {
  id: string;
  logId: string;
  mealType: 'Lunch' | 'Dinner' | 'Breakfast';
  status: RecordStatus;
  hostelName: string;
  timeString: string;
  dateString: string;
  totalStudents: number;
  dishes: PreparedDish[];
  totalQuantityKg: number;
  isExpanded?: boolean;
}

export interface StudentOrder {
  id: string;
  orderId: string;
  hostelName: string;
  studentsCount: number;
  mealType: 'Lunch' | 'Dinner' | 'Breakfast';
  timeString: string;
  status: OrderStatus;
  dishes: PreparedDish[];
}

export interface FoodItem {
  id: string;
  itemNumber?: number;
  name: string;
  quantity: string;
  unit?: QuantityUnit;
  imageUri?: string | null;
}

export interface HostelInfo {
  hostelNumber: string;
  totalStudents?: string;
  capacity?: number;
}

export interface UploadHistoryItem {
  id: string;
  date: string;
  timestamp: number;
  hostelInfo: HostelInfo;
  foodItems: FoodItem[];
  status: 'Completed' | 'Pending';
}

export * from './auth';

