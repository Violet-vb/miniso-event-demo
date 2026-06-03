import stores from '@/data/stores.json';
import events from '@/data/events.json';
import skus from '@/data/skus.json';
import inventory from '@/data/inventory.json';
import history from '@/data/history.json';
import feedback from '@/data/feedback.json';
import feedbackSchema from '@/data/feedback.schema.json';
import actionLog from '@/data/action_log.json';
import replenishMock from '@/data/replenish_api_mock.json';
import feedbackBacklog from '@/data/feedback_backlog.json';

export type Store = typeof stores[0];
export type Event = typeof events[0];
export type SKU = typeof skus[0];
export type InventoryItem = typeof inventory.data[0];
export type HistoryCase = typeof history[0];
export type Feedback = typeof feedback[0];

export const mockData = {
  stores,
  events,
  skus,
  inventory: inventory.data,
  history,
  feedback,
  feedbackSchema,
  actionLog,
  replenishMock,
  feedbackBacklog,
};

export function getStoreById(id: string): Store | undefined {
  return stores.find(s => s.id === id);
}

export function getEventById(id: string): Event | undefined {
  return events.find(e => e.id === id);
}

export function getInventoryByStore(storeId: string): InventoryItem[] {
  return inventory.data.filter(i => i.store_id === storeId);
}

export function getFeedbackByEvent(eventId: string): Feedback[] {
  return feedback.filter(f => f.event_id === eventId);
}
