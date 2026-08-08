import { MealMenuCategory } from '../components/MenuAccordionList';
import { ChefHistoryResponse } from '../api/types';

export interface MenuCacheEntry {
  categories: MealMenuCategory[];
  rawRecords: any[];
  timestamp: number;
}

export interface HistoryCacheEntry {
  response: ChefHistoryResponse;
  timestamp: number;
}

export const DEFAULT_TTL_MS = 2 * 60 * 1000; // 2 minutes default TTL

class ApiCacheService {
  private menuCache = new Map<string, MenuCacheEntry>();
  private historyCache: HistoryCacheEntry | null = null;
  private cacheVersion = 0;

  // In-flight request deduplication
  private menuInFlight = new Map<string, Promise<any[]>>();
  private historyInFlight: Promise<ChefHistoryResponse> | null = null;

  /**
   * Version tracking for race conditions (e.g. invalidation during fetch)
   */
  getCacheVersion(): number {
    return this.cacheVersion;
  }

  /**
   * Invalidates all menu cache entries and increments cache version
   */
  invalidateMenuCache(): void {
    this.menuCache.clear();
    this.menuInFlight.clear();
    this.cacheVersion++;
  }

  /**
   * Invalidates history cache and increments cache version
   */
  invalidateHistoryCache(): void {
    this.historyCache = null;
    this.historyInFlight = null;
    this.cacheVersion++;
  }

  /**
   * Invalidates both menu and history caches
   */
  clearAllApiCache(): void {
    this.menuCache.clear();
    this.historyCache = null;
    this.menuInFlight.clear();
    this.historyInFlight = null;
    this.cacheVersion++;
  }

  /**
   * Checks if cache timestamp exceeds TTL
   */
  isCacheStale(timestamp: number, ttlMs: number = DEFAULT_TTL_MS): boolean {
    return Date.now() - timestamp > ttlMs;
  }

  // --- Menu Cache APIs ---

  getMenuCache(date: string): MealMenuCategory[] | null {
    const entry = this.menuCache.get(date);
    return entry ? entry.categories : null;
  }

  getMenuCacheEntry(date: string): MenuCacheEntry | null {
    return this.menuCache.get(date) || null;
  }

  setMenuCache(date: string, categories: MealMenuCategory[], rawRecords: any[] = []): void {
    this.menuCache.set(date, {
      categories,
      rawRecords,
      timestamp: Date.now(),
    });
  }

  // --- History Cache APIs ---

  getHistoryCache(): ChefHistoryResponse | null {
    return this.historyCache ? this.historyCache.response : null;
  }

  getHistoryCacheEntry(): HistoryCacheEntry | null {
    return this.historyCache;
  }

  setHistoryCache(response: ChefHistoryResponse): void {
    this.historyCache = {
      response,
      timestamp: Date.now(),
    };
  }

  // --- In-Flight Request Deduplication ---

  getMenuInFlight(date: string): Promise<any[]> | null {
    return this.menuInFlight.get(date) || null;
  }

  setMenuInFlight(date: string, promise: Promise<any[]>): void {
    this.menuInFlight.set(date, promise);
  }

  clearMenuInFlight(date: string): void {
    this.menuInFlight.delete(date);
  }

  getHistoryInFlight(): Promise<ChefHistoryResponse> | null {
    return this.historyInFlight;
  }

  setHistoryInFlight(promise: Promise<ChefHistoryResponse>): void {
    this.historyInFlight = promise;
  }

  clearHistoryInFlight(): void {
    this.historyInFlight = null;
  }
}

export const apiCacheService = new ApiCacheService();
