import { supabase } from '@/lib/supabase';
import type { GalleryEventOption, GalleryItem } from './model';

const ITEM_COLUMNS = 'id, title, description, media_url, storage_path, album, event_id, event_date, published, sort_order, created_at';

type GalleryItemRow = Omit<GalleryItem, 'events'>;

type GalleryEventRow = { id: string; title: string };

function isGalleryItemRow(row: unknown): row is GalleryItemRow {
  if (!row || typeof row !== 'object') return false;
  const candidate = row as Partial<GalleryItemRow>;
  return typeof candidate.id === 'string' && typeof candidate.title === 'string' && typeof candidate.media_url === 'string';
}

export async function fetchGalleryItems(publishedOnly: boolean): Promise<GalleryItem[]> {
  let query = supabase.from('gallery_items').select(ITEM_COLUMNS).order('sort_order', { ascending: true }).order('created_at', { ascending: false });
  if (publishedOnly) query = query.eq('published', true);

  const { data, error } = await query;
  if (error) throw error;

  const rows: unknown[] = Array.isArray(data) ? data : [];
  const items = rows.filter(isGalleryItemRow).map((row) => ({ ...row, events: null }));
  const eventIds = [...new Set(items.map((item) => item.event_id).filter((id): id is string => Boolean(id)))];
  if (eventIds.length === 0) return items;

  const { data: events, error: eventsError } = await supabase
    .from('events')
    .select('id, title')
    .in('id', eventIds);
  if (eventsError) return items;

  const eventMap = new Map((events as GalleryEventRow[] | null ?? []).map((event) => [event.id, event]));
  return items.map((item) => ({ ...item, events: item.event_id ? eventMap.get(item.event_id) ?? null : null }));
}

export async function fetchGalleryEvents(): Promise<GalleryEventOption[]> {
  const { data, error } = await supabase.from('events').select('id, title').order('starts_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as GalleryEventOption[];
}
