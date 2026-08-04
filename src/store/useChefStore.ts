import { create } from 'zustand';
import {
  ChefStatus,
  FoodItem,
  FoodUploadRecord,
  HostelInfo,
  MealCategory,
  OrderCategory,
  OrderStatus,
  StudentOrder,
  UploadHistoryItem,
} from '../types';

interface ChefStoreState {
  // Active Chef Status
  chefStatus: ChefStatus;
  setChefStatus: (status: ChefStatus) => void;
  toggleChefStatus: () => void;

  // Unread Notifications Count
  unreadNotifications: number;
  clearNotifications: () => void;

  // Food Records State
  foodRecords: FoodUploadRecord[];
  recordSearchQuery: string;
  selectedRecordCategory: MealCategory;
  setRecordSearchQuery: (query: string) => void;
  setSelectedRecordCategory: (category: MealCategory) => void;
  toggleRecordExpanded: (id: string) => void;

  // Student Orders State
  studentOrders: StudentOrder[];
  orderSearchQuery: string;
  selectedOrderCategory: OrderCategory;
  setOrderSearchQuery: (query: string) => void;
  setSelectedOrderCategory: (category: OrderCategory) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;

  // Toast State
  toastMessage: string | null;
  toastType: 'success' | 'error' | null;
  showToast: (message: string, type?: 'success' | 'error') => void;
  hideToast: () => void;

  // Form & Upload State
  foodItems: FoodItem[];
  hostelInfo: HostelInfo;
  isUploading: boolean;
  addFoodItem: () => void;
  removeFoodItem: (id: string) => void;
  updateFoodItem: (id: string, updates: Partial<FoodItem>) => void;
  updateHostelInfo: (updates: Partial<HostelInfo>) => void;
  submitDailyFood: () => Promise<boolean>;
  uploadHistory: UploadHistoryItem[];
}

const DUMMY_RECORDS: FoodUploadRecord[] = [
  {
    id: 'rec-1',
    logId: 'LOG-2026-0731',
    mealType: 'Lunch',
    status: 'Synced',
    hostelName: 'Hostel 3 (Block B)',
    timeString: '12:45 PM',
    dateString: 'Today, 31 July 2026',
    totalStudents: 250,
    totalQuantityKg: 185,
    isExpanded: true,
    dishes: [
      {
        id: 'd1',
        name: 'Special Thali',
        quantity: '250 Thalis',
        imageUri:
          'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd2',
        name: 'Paneer Gravy',
        quantity: '45 kg',
        imageUri:
          'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd3',
        name: 'Dal Fry',
        quantity: '60 kg',
        imageUri:
          'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd4',
        name: 'Jeera Rice',
        quantity: '80 kg',
        imageUri:
          'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'rec-2',
    logId: 'LOG-2026-0730',
    mealType: 'Dinner',
    status: 'Verified',
    hostelName: 'Hostel 4 (West Wing)',
    timeString: '07:30 PM',
    dateString: 'Yesterday, 30 July 2026',
    totalStudents: 210,
    totalQuantityKg: 160,
    isExpanded: false,
    dishes: [
      {
        id: 'd5',
        name: 'Mix Veg Curry',
        quantity: '40 kg',
        imageUri:
          'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd6',
        name: 'Yellow Dal',
        quantity: '50 kg',
        imageUri:
          'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd7',
        name: 'Steam Rice',
        quantity: '70 kg',
        imageUri:
          'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'rec-3',
    logId: 'LOG-2026-0729',
    mealType: 'Lunch',
    status: 'Verified',
    hostelName: 'Hostel 3 (Block B)',
    timeString: '12:30 PM',
    dateString: '29 July 2026',
    totalStudents: 245,
    totalQuantityKg: 140,
    isExpanded: false,
    dishes: [
      {
        id: 'd8',
        name: 'Rajma Masala',
        quantity: '45 kg',
        imageUri:
          'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd9',
        name: 'Jeera Rice',
        quantity: '75 kg',
        imageUri:
          'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'rec-4',
    logId: 'LOG-2026-0728',
    mealType: 'Breakfast',
    status: 'Verified',
    hostelName: 'Hostel 5 (East Block)',
    timeString: '08:00 AM',
    dateString: '28 July 2026',
    totalStudents: 280,
    totalQuantityKg: 110,
    isExpanded: false,
    dishes: [
      {
        id: 'd10',
        name: 'Idli Sambar',
        quantity: '280 Servings',
        imageUri:
          'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'd11',
        name: 'Medu Vada',
        quantity: '150 Pcs',
        imageUri:
          'https://images.unsplash.com/photo-163038324989f-4b17849e7a83?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
];

const DUMMY_ORDERS: StudentOrder[] = [
  {
    id: 'ord-1',
    orderId: 'ORD-89421',
    hostelName: 'Hostel 3 (Block B)',
    studentsCount: 250,
    mealType: 'Lunch',
    timeString: '12:45 PM',
    status: 'Preparing',
    dishes: [
      {
        id: 'od1',
        name: 'Special Thali',
        quantity: '250 Thalis',
        imageUri:
          'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'od2',
        name: 'Paneer Gravy',
        quantity: '45 kg',
        imageUri:
          'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'ord-2',
    orderId: 'ORD-89420',
    hostelName: 'Hostel 4 (West Wing)',
    studentsCount: 210,
    mealType: 'Dinner',
    timeString: '07:30 PM',
    status: 'Prepared',
    dishes: [
      {
        id: 'od3',
        name: 'Mix Veg Curry',
        quantity: '40 kg',
        imageUri:
          'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=300&q=80',
      },
      {
        id: 'od4',
        name: 'Yellow Dal',
        quantity: '50 kg',
        imageUri:
          'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
  {
    id: 'ord-3',
    orderId: 'ORD-89419',
    hostelName: 'Hostel 5 (East Block)',
    studentsCount: 280,
    mealType: 'Breakfast',
    timeString: '08:00 AM',
    status: 'Pending',
    dishes: [
      {
        id: 'od5',
        name: 'Idli Sambar',
        quantity: '280 Servings',
        imageUri:
          'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=300&q=80',
      },
    ],
  },
];

export const useChefStore = create<ChefStoreState>((set, get) => ({
  chefStatus: 'active',
  setChefStatus: (status) => set({ chefStatus: status }),
  toggleChefStatus: () =>
    set((state) => ({
      chefStatus: state.chefStatus === 'active' ? 'offline' : 'active',
    })),

  unreadNotifications: 3,
  clearNotifications: () => set({ unreadNotifications: 0 }),

  // Food Upload Records
  foodRecords: DUMMY_RECORDS,
  recordSearchQuery: '',
  selectedRecordCategory: 'All Meals',
  setRecordSearchQuery: (query) => set({ recordSearchQuery: query }),
  setSelectedRecordCategory: (category) =>
    set({ selectedRecordCategory: category }),
  toggleRecordExpanded: (id) =>
    set((state) => ({
      foodRecords: state.foodRecords.map((r) =>
        r.id === id ? { ...r, isExpanded: !r.isExpanded } : r
      ),
    })),

  // Student Orders
  studentOrders: DUMMY_ORDERS,
  orderSearchQuery: '',
  selectedOrderCategory: 'All Orders',
  setOrderSearchQuery: (query) => set({ orderSearchQuery: query }),
  setSelectedOrderCategory: (category) =>
    set({ selectedOrderCategory: category }),
  updateOrderStatus: (orderId, status) =>
    set((state) => ({
      studentOrders: state.studentOrders.map((o) =>
        o.id === orderId ? { ...o, status } : o
      ),
    })),

  toastMessage: null,
  toastType: null,
  showToast: (message, type = 'success') =>
    set({ toastMessage: message, toastType: type }),
  hideToast: () => set({ toastMessage: null, toastType: null }),

  foodItems: [
    { id: 'item-1', itemNumber: 1, name: '', quantity: '', unit: 'kg', imageUri: null },
    { id: 'item-2', itemNumber: 2, name: '', quantity: '', unit: 'kg', imageUri: null },
    { id: 'item-3', itemNumber: 3, name: '', quantity: '', unit: 'kg', imageUri: null },
    { id: 'item-4', itemNumber: 4, name: '', quantity: '', unit: 'kg', imageUri: null },
  ],
  hostelInfo: { hostelNumber: '', totalStudents: '' },
  isUploading: false,
  addFoodItem: () =>
    set((state) => ({
      foodItems: [
        ...state.foodItems,
        {
          id: `item-${Date.now()}`,
          itemNumber: state.foodItems.length + 1,
          name: '',
          quantity: '',
          unit: 'kg',
          imageUri: null,
        },
      ],
    })),
  removeFoodItem: (id) =>
    set((state) => ({
      foodItems: state.foodItems.filter((i) => i.id !== id),
    })),
  updateFoodItem: (id, updates) =>
    set((state) => ({
      foodItems: state.foodItems.map((i) =>
        i.id === id ? { ...i, ...updates } : i
      ),
    })),
  updateHostelInfo: (updates) =>
    set((state) => ({ hostelInfo: { ...state.hostelInfo, ...updates } })),
  submitDailyFood: async () => {
    set({ isUploading: true });
    await new Promise((res) => setTimeout(res, 1000));
    set({ isUploading: false });
    get().showToast('Food upload record created successfully!', 'success');
    return true;
  },
  uploadHistory: [],
}));

