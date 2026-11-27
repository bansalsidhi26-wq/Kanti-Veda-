import { createClient } from '@supabase/supabase-js';
import { Order } from '../data/types';

const DEFAULT_SUPABASE_URL = 'https://aiwblifvtsnuormgvfda.supabase.co';
const DEFAULT_SUPABASE_ANON_KEY = 'sb_publishable_DYb-ygIbLb_leEKFfdLLMA_V8xr7I0K';

export function sanitizeSupabaseUrl(rawUrl?: string | null): string {
  if (!rawUrl || typeof rawUrl !== 'string') return DEFAULT_SUPABASE_URL;
  let trimmed = rawUrl.trim().replace(/^["']|["']$/g, '').trim();
  if (
    !trimmed || 
    trimmed === 'undefined' || 
    trimmed === 'null' || 
    trimmed.includes('your-project') ||
    trimmed === 'MY_SUPABASE_URL'
  ) {
    return DEFAULT_SUPABASE_URL;
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    trimmed = `https://${trimmed}`;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return trimmed;
    }
  } catch {
    // Malformed URL, fall back safely
  }
  return DEFAULT_SUPABASE_URL;
}

export function sanitizeSupabaseKey(rawKey?: string | null): string {
  if (!rawKey || typeof rawKey !== 'string') return DEFAULT_SUPABASE_ANON_KEY;
  const trimmed = rawKey.trim().replace(/^["']|["']$/g, '').trim();
  if (
    !trimmed || 
    trimmed === 'undefined' || 
    trimmed === 'null' || 
    trimmed.includes('your-anon-key') ||
    trimmed === 'MY_SUPABASE_KEY'
  ) {
    return DEFAULT_SUPABASE_ANON_KEY;
  }
  return trimmed;
}

// Supabase configuration provided by the user
export const SUPABASE_PROJECT_ID = 'aiwblifvtsnuormgvfda';
export const SUPABASE_URL = sanitizeSupabaseUrl(import.meta.env.VITE_SUPABASE_URL);
export const SUPABASE_ANON_KEY = sanitizeSupabaseKey(import.meta.env.VITE_SUPABASE_ANON_KEY);

function createSafeSupabaseClient() {
  try {
    return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  } catch (err: any) {
    console.warn('[Supabase Client] Fallback client used:', err?.message);
    try {
      return createClient(DEFAULT_SUPABASE_URL, DEFAULT_SUPABASE_ANON_KEY, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
      });
    } catch {
      return {
        from: () => ({
          insert: () => ({ select: async () => ({ data: null, error: { message: 'Supabase client unavailable' } }) }),
          select: () => ({ limit: async () => ({ data: null, error: { message: 'Supabase client unavailable' } }) }),
        }),
      } as any;
    }
  }
}

// Initialize Supabase Client
export const supabase = createSafeSupabaseClient();

export interface SupabaseSaveResult {
  success: boolean;
  table?: string;
  data?: any;
  error?: string | null;
  code?: string;
}

/**
 * SQL Schema for Supabase Table Setup.
 * If the table does not exist yet, users can run this in Supabase SQL Editor.
 */
export const SUPABASE_ORDERS_SQL = `-- Run this in Supabase Dashboard -> SQL Editor to create the orders table:
create table if not exists public.orders (
  id uuid default gen_random_uuid() primary key,
  order_number text not null,
  customer_name text,
  customer_email text,
  customer_phone text,
  shipping_address jsonb,
  items jsonb,
  subtotal numeric,
  discount numeric default 0,
  shipping numeric default 0,
  total numeric not null,
  payment_method text,
  payment_status text default 'Pending',
  status text default 'Confirmed - Preparing Shipment',
  order_data jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.orders enable row level security;

-- Allow anonymous order submission from storefront checkout
create policy "Allow anonymous order submission"
  on public.orders
  for insert
  to anon
  with check (true);

-- Allow reading orders
create policy "Allow read orders"
  on public.orders
  for select
  to anon
  using (true);
`;

/**
 * Save an order from the checkout form to Supabase backend tables.
 * Formats data for both standard snake_case and JSON payload columns,
 * handling table variations gracefully.
 */
export async function saveOrderToSupabase(order: Order): Promise<SupabaseSaveResult> {
  if (!supabase) {
    return {
      success: false,
      error: 'Supabase client is not initialized',
    };
  }

  // 1. Prepare structured payload matching standard Supabase PostgreSQL tables
  const orderPayload = {
    order_number: order.orderNumber,
    customer_name: order.customer?.fullName || 'Guest Customer',
    customer_email: order.customer?.email || '',
    customer_phone: order.customer?.phone || '',
    shipping_address: order.shippingAddress,
    items: order.items,
    subtotal: order.subtotal,
    discount: order.discount || 0,
    shipping: order.shipping || 0,
    total: order.total,
    payment_method: order.paymentMethod,
    payment_status: order.paymentStatus || 'Pending',
    status: order.status || 'Confirmed - Preparing Shipment',
    order_data: order,
    created_at: order.createdAt || new Date().toISOString(),
  };

  try {
    // Attempt insert into 'orders' table
    const { data, error } = await supabase
      .from('orders')
      .insert([orderPayload])
      .select();

    if (error) {
      console.warn('[Supabase] Insert to "orders" returned warning/error:', error.message, error.code);

      // If the error indicates missing table (PGRST205 / 404), return informative status
      if (error.code === 'PGRST205') {
        return {
          success: false,
          table: 'orders',
          code: error.code,
          error: `Table "orders" does not exist yet in Supabase schema cache. Run the provided SQL schema in Supabase Dashboard to create it.`,
        };
      }

      // Try fallback to camelCase columns if custom table was created with camelCase
      const fallbackCamelPayload = {
        orderNumber: order.orderNumber,
        customerName: order.customer?.fullName,
        customerEmail: order.customer?.email,
        customerPhone: order.customer?.phone,
        shippingAddress: order.shippingAddress,
        items: order.items,
        subtotal: order.subtotal,
        discount: order.discount,
        shipping: order.shipping,
        total: order.total,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        status: order.status,
        orderData: order,
        createdAt: order.createdAt,
      };

      const fallbackResult = await supabase
        .from('orders')
        .insert([fallbackCamelPayload])
        .select();

      if (!fallbackResult.error) {
        return {
          success: true,
          table: 'orders',
          data: fallbackResult.data,
        };
      }

      return {
        success: false,
        table: 'orders',
        code: error.code,
        error: error.message,
      };
    }

    console.log('[Supabase] Successfully saved order to Supabase:', order.orderNumber);
    return {
      success: true,
      table: 'orders',
      data,
    };
  } catch (err: any) {
    console.error('[Supabase] Exception while saving order:', err);
    return {
      success: false,
      error: err?.message || 'Network exception saving order to Supabase',
    };
  }
}

/**
 * Save customer contact/consultation inquiry to Supabase
 */
export async function saveInquiryToSupabase(inquiry: {
  fullName: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  createdAt?: string;
}): Promise<SupabaseSaveResult> {
  if (!supabase) {
    return { success: false, error: 'Supabase client not initialized' };
  }

  const payload = {
    full_name: inquiry.fullName,
    email: inquiry.email,
    phone: inquiry.phone || '',
    subject: inquiry.subject || 'Consultation Inquiry',
    message: inquiry.message,
    created_at: inquiry.createdAt || new Date().toISOString(),
  };

  try {
    const { data, error } = await supabase
      .from('inquiries')
      .insert([payload])
      .select();

    if (error) {
      return {
        success: false,
        table: 'inquiries',
        code: error.code,
        error: error.message,
      };
    }

    return { success: true, table: 'inquiries', data };
  } catch (err: any) {
    return { success: false, error: err?.message || 'Failed to save inquiry to Supabase' };
  }
}

/**
 * Test Supabase Backend status and check if tables exist
 */
export async function checkSupabaseStatus(): Promise<{
  connected: boolean;
  projectId: string;
  url: string;
  hasOrdersTable: boolean;
  hasInquiriesTable: boolean;
  error?: string;
}> {
  try {
    const ordersRes = await supabase.from('orders').select('id').limit(1);
    const hasOrdersTable = !ordersRes.error || ordersRes.error.code !== 'PGRST205';

    const inqRes = await supabase.from('inquiries').select('id').limit(1);
    const hasInquiriesTable = !inqRes.error || inqRes.error.code !== 'PGRST205';

    return {
      connected: true,
      projectId: SUPABASE_PROJECT_ID,
      url: SUPABASE_URL,
      hasOrdersTable,
      hasInquiriesTable,
      error: ordersRes.error && ordersRes.error.code !== 'PGRST205' ? ordersRes.error.message : undefined,
    };
  } catch (err: any) {
    return {
      connected: false,
      projectId: SUPABASE_PROJECT_ID,
      url: SUPABASE_URL,
      hasOrdersTable: false,
      hasInquiriesTable: false,
      error: err?.message || 'Could not connect to Supabase',
    };
  }
}
