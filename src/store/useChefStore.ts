import { create } from 'zustand';
import { FoodItem, HostelInfo, ChefStatus, UploadHistoryItem } from '../types';

interface ChefStoreState {
  // Active Chef Status
  chefStatus: ChefStatus;
  setChefStatus: (status: ChefStatus) => void;
  toggleChefStatus: () => void;

  // Unread Notifications Count
  unreadNotifications: number;
  clearNotifications: () => void;

  // Food Items Form State
  foodItems: FoodItem[];
  addFoodItem: () => void;
  removeFoodItem: (id: string) => void;
  updateFoodItem: (id: string, updates: Partial<FoodItem>) => void;
  resetFoodItems: () => void;

  // Hostel Information Form State
  hostelInfo: HostelInfo;
  updateHostelInfo: (updates: Partial<HostelInfo>) => void;

  // Upload Submission State
  isUploading: boolean;
  toastMessage: string | null;
  toastType: 'success' | 'error' | null;
  showToast: (message: string, type?: 'success' | 'error') => void;
  hideToast: () => void;

  // History State
  uploadHistory: UploadHistoryItem[];
  submitDailyFood: () => Promise<boolean>;
}

const INITIAL_FOOD_ITEMS: FoodItem[] = [
  {
    id: 'item-1',
    itemNumber: 1,
    name: 'Breakfast - Idli Sambar',
    quantity: '450 Servings',
    imageUri: null,
  },
  {
    id: 'item-2',
    itemNumber: 2,
    name: 'Lunch - Paneer Butter Masala',
    quantity: '450 Servings',
    imageUri: null,
  },
  {
    id: 'item-3',
    itemNumber: 3,
    name: 'Snacks - Samosa & Chai',
    quantity: '450 Servings',
    imageUri: null,
  },
  {
    id: 'item-4',
    itemNumber: 4,
    name: 'Dinner - Mix Veg Curry & Rice',
    quantity: '450 Servings',
    imageUri: null,
  },
];

const INITIAL_HOSTEL_INFO: HostelInfo = {
  hostelNumber: 'Hostel 4',
  totalStudents: '450',
};

export const useChefStore = create<ChefStoreState>((set, get) => ({
  chefStatus: 'active',
  setChefStatus: (status) => set({ chefStatus: status }),
  toggleChefStatus: () =>
    set((state) => ({
      chefStatus: state.chefStatus === 'active' ? 'offline' : 'active',
    })),

  unreadNotifications: 3,
  clearNotifications: () => set({ unreadNotifications: 0 }),

  foodItems: INITIAL_FOOD_ITEMS,
  addFoodItem: () =>
    set((state) => {
      const nextNumber = state.foodItems.length + 1;
      const newItem: FoodItem = {
        id: `item-${Date.now()}`,
        itemNumber: nextNumber,
        name: '',
        quantity: '',
        imageUri: null,
      };
      return { foodItems: [...state.foodItems, newItem] };
    }),

  removeFoodItem: (id) =>
    set((state) => {
      const filtered = state.foodItems.filter((item) => item.id !== id);
      // Re-index itemNumbers cleanly
      const reindexed = filtered.map((item, index) => ({
        ...item,
        itemNumber: index + 1,
      }));
      return { foodItems: reindexed };
    }),

  updateFoodItem: (id, updates) =>
    set((state) => ({
      foodItems: state.foodItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    })),

  resetFoodItems: () =>
    set({
      foodItems: [
        {
          id: `item-${Date.now()}`,
          itemNumber: 1,
          name: '',
          quantity: '',
          imageUri: null,
        },
      ],
    }),

  hostelInfo: INITIAL_HOSTEL_INFO,
  updateHostelInfo: (updates) =>
    set((state) => ({
      hostelInfo: { ...state.hostelInfo, ...updates },
    })),

  isUploading: false,
  toastMessage: null,
  toastType: null,

  showToast: (message, type = 'success') => {
    set({ toastMessage: message, toastType: type });
  },

  hideToast: () => set({ toastMessage: null, toastType: null }),

  uploadHistory: [
    {
      id: 'hist-1',
      date: 'Today, 1:15 PM',
      timestamp: Date.now() - 3600000,
      hostelInfo: { hostelNumber: 'Hostel 4', totalStudents: '450' },
      foodItems: [
        { id: '1', itemNumber: 1, name: 'Aloo Gobi & Chapati', quantity: '450 Servings', imageUri: null },
        { id: '2', itemNumber: 2, name: 'Rice & Matar Dal', quantity: '450 Servings', imageUri: null },
      ],
      status: 'Completed',
    },
    {
      id: 'hist-2',
      date: 'Yesterday, 7:45 PM',
      timestamp: Date.now() - 86400000,
      hostelInfo: { hostelNumber: 'Hostel 4', totalStudents: '445' },
      foodItems: [
        { id: '1', itemNumber: 1, name: 'Veg Biryani & Raita', quantity: '445 Servings', imageUri: null },
      ],
      status: 'Completed',
    },
  ],

  submitDailyFood: async () => {
    const { foodItems, hostelInfo, showToast, resetFoodItems } = get();

    // Basic validation
    const validItems = foodItems.filter((i) => i.name.trim() !== '');
    if (validItems.length === 0) {
      showToast('Please add at least one food item with a name.', 'error');
      return false;
    }

    if (!hostelInfo.hostelNumber.trim() || !hostelInfo.totalStudents.trim()) {
      showToast('Please specify Hostel Number and Total Students.', 'error');
      return false;
    }

    set({ isUploading: true });

    // Simulate backend upload network request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newHistoryEntry: UploadHistoryItem = {
      id: `hist-${Date.now()}`,
      date: 'Just now',
      timestamp: Date.now(),
      hostelInfo: { ...hostelInfo },
      foodItems: [...foodItems],
      status: 'Completed',
    };

    set((state) => ({
      isUploading: false,
      uploadHistory: [newHistoryEntry, ...state.uploadHistory],
    }));

    showToast("Today's food menu successfully uploaded!", 'success');
    resetFoodItems();
    return true;
  },
}));
