'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import UnifiedOrderFilters, { OrderFilters } from '@/components/admin/UnifiedOrderFilters';
import UnifiedOrderList from '@/components/admin/UnifiedOrderList';
import { formatPrice } from '@/lib/utils';

interface Order {
  _id: string;
  userId: string;
  user?: {
    name: string;
    email: string;
  };
  orderItems: Array<{
    name: string;
    quantity: number;
    price: number;
    image?: string;
  }>;
  shippingAddress: {
    fullName: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
    email?: string;
  };
  paymentMethod: string;
  paymentResult?: {
    id: string;
    status: string;
  };
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  status: string;
  orderStatus: string;
  createdAt: string;
  updatedAt: string;
}

interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalOrders: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  limit: number;
}

interface OrderStats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  deliveredOrders: number;
  averageOrderValue: number;
}

export default function ProfessionalOrderManagement() {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrders, setSelectedOrders] = useState<Set<string>>(new Set());
  const [pagination, setPagination] = useState<PaginationInfo>({
    currentPage: 1,
    totalPages: 0,
    totalOrders: 0,
    hasNextPage: false,
    hasPrevPage: false,
    limit: 20,
  });
  const [stats, setStats] = useState<OrderStats>({
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
    averageOrderValue: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const getCurrentFiltersFromURL = useCallback((): OrderFilters => {
    if (!searchParams) return { search: '', status: '', page: 1, limit: 20, sortBy: 'createdAt', sortOrder: 'desc' };

    return {
      search: searchParams.get('search') ?? '',
      status: searchParams.get('status') ?? '',
      dateFrom: searchParams.get('dateFrom') ?? '',
      dateTo: searchParams.get('dateTo') ?? '',
      minAmount: searchParams.get('minAmount') ? Number(searchParams.get('minAmount')) : undefined,
      maxAmount: searchParams.get('maxAmount') ? Number(searchParams.get('maxAmount')) : undefined,
      paymentMethod: searchParams.get('paymentMethod') ?? '',
      sortBy: searchParams.get('sortBy') ?? 'createdAt',
      sortOrder: (searchParams.get('sortOrder') as 'asc' | 'desc') ?? 'desc',
      page: Number(searchParams.get('page') ?? '1') || 1,
      limit: Number(searchParams.get('limit') ?? '20') || 20,
    };
  }, [searchParams]);

  const fetchOrders = useCallback(async (filters: OrderFilters) => {
    setLoading(true);
    setError('');

    try {
      const sp = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== '' && value !== undefined && value !== null) {
          sp.set(key, value.toString());
        }
      });

      const response = await fetch(`/api/admin/orders?${sp.toString()}`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      if (data.success) {
        setOrders(data.data.orders);
        setPagination(data.data.pagination);
        setStats(data.data.stats);
      } else {
        throw new Error(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleFiltersChange = useCallback((filters: OrderFilters) => {
    const sp = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== '' && value !== undefined && value !== null) {
        sp.set(key, value.toString());
      }
    });
    router.push(`/admin/orders?${sp.toString()}`);
    fetchOrders(filters);
  }, [router, fetchOrders]);

  const handleBulkAction = useCallback(async (action: string, status?: string) => {
    if (selectedOrders.size === 0) return;

    if (action === 'bulkDelete' && !confirm(`Are you sure you want to delete ${selectedOrders.size} orders?`)) return;

    try {
      const response = await fetch('/api/admin/orders', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          orderIds: Array.from(selectedOrders),
          status,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to perform action');

      setSelectedOrders(new Set());
      const currentFilters = getCurrentFiltersFromURL();
      await fetchOrders(currentFilters);
      alert(data.message);
    } catch (err) {
      console.error('Bulk action error:', err);
      alert(err instanceof Error ? err.message : 'Failed to perform bulk action');
    }
  }, [selectedOrders, fetchOrders, getCurrentFiltersFromURL]);

  const handleOrderStatusUpdate = useCallback(async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${orderId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Failed to update status');
      }

      setOrders(prev => prev.map(order =>
        order._id === orderId ? { ...order, status: newStatus, orderStatus: newStatus } : order
      ));
    } catch (err) {
      console.error('Status update error:', err);
      alert(err instanceof Error ? err.message : 'Failed to update order status');
    }
  }, []);

  useEffect(() => {
    const filters = getCurrentFiltersFromURL();
    fetchOrders(filters);
  }, [getCurrentFiltersFromURL, fetchOrders]);

  if (!session?.user || !(session.user as any).isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600">You need admin privileges to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-[1600px]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
          <p className="text-base-content/70">Professional oversight of all business orders</p>
        </div>

        {/* Bulk Action Controls */}
        {selectedOrders.size > 0 && (
          <div className="flex items-center gap-2 p-2 bg-primary/10 rounded-lg border border-primary/20 animate-in fade-in slide-in-from-top-4">
            <span className="text-sm font-semibold px-2">{selectedOrders.size} selected</span>
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-sm btn-primary">Status</label>
              <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-48">
                <li><a onClick={() => handleBulkAction('bulkStatusUpdate', 'processing')}>Processing</a></li>
                <li><a onClick={() => handleBulkAction('bulkStatusUpdate', 'shipped')}>Shipped</a></li>
                <li><a onClick={() => handleBulkAction('bulkStatusUpdate', 'delivered')}>Delivered</a></li>
                <li><a onClick={() => handleBulkAction('bulkStatusUpdate', 'cancelled')}>Cancelled</a></li>
              </ul>
            </div>
            <button className="btn btn-sm btn-error" onClick={() => handleBulkAction('bulkDelete')}>Delete</button>
            <button className="btn btn-sm btn-ghost" onClick={() => setSelectedOrders(new Set())}>Cancel</button>
          </div>
        )}
      </div>

      {/* Quick Stats Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: stats.totalOrders, color: 'primary' },
          { label: 'Revenue', value: formatPrice(stats.totalRevenue), color: 'success' },
          { label: 'Pending', value: stats.pendingOrders, color: 'warning' },
          { label: 'Delivered', value: stats.deliveredOrders, color: 'info' },
          { label: 'Avg. Value', value: formatPrice(stats.averageOrderValue), color: 'accent' }
        ].map((stat, i) => (
          <div key={i} className={`stat bg-${stat.color}/10 rounded-xl border border-${stat.color}/20 p-4`}>
            <div className={`stat-title text-${stat.color} font-medium`}>{stat.label}</div>
            <div className="stat-value text-2xl mt-1">{stat.value}</div>
          </div>
        ))}
      </div>

      {error && (
        <div className="alert alert-error mb-6 shadow-sm">
          <span>{error}</span>
        </div>
      )}

      {/* Filters Section */}
      <div className="mb-6 bg-base-100 rounded-xl shadow-sm border p-1">
        <UnifiedOrderFilters
          onFiltersChange={handleFiltersChange}
          totalOrders={pagination.totalOrders}
          currentPage={pagination.currentPage}
          isLoading={loading}
        />
      </div>

      {/* View Toggle */}
      <div className="flex justify-end gap-2 mb-4">
        <div className="join">
          <button
            className={`join-item btn btn-sm ${viewMode === 'table' ? 'btn-active' : 'btn-ghost'}`}
            onClick={() => setViewMode('table')}
          >
            Table
          </button>
          <button
            className={`join-item btn btn-sm ${viewMode === 'cards' ? 'btn-active' : 'btn-ghost'}`}
            onClick={() => setViewMode('cards')}
          >
            Cards
          </button>
        </div>
      </div>

      {/* List Section */}
      <UnifiedOrderList
        orders={orders}
        loading={loading}
        viewMode={viewMode}
        selectedOrders={selectedOrders}
        onSelectionChange={setSelectedOrders}
        onStatusUpdate={handleOrderStatusUpdate}
      />

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center mt-10">
          <div className="join shadow-sm">
            <button
              className="join-item btn btn-md"
              disabled={!pagination.hasPrevPage || loading}
              onClick={() => handleFiltersChange({ ...getCurrentFiltersFromURL(), page: pagination.currentPage - 1 })}
            >
              «
            </button>
            <button className="join-item btn btn-md no-animation">
              Page {pagination.currentPage} of {pagination.totalPages}
            </button>
            <button
              className="join-item btn btn-md"
              disabled={!pagination.hasNextPage || loading}
              onClick={() => handleFiltersChange({ ...getCurrentFiltersFromURL(), page: pagination.currentPage + 1 })}
            >
              »
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
