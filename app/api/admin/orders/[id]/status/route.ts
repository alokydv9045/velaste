import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import OrderModel from '@/lib/models/OrderModel';
import { requireAdminSession } from '@/lib/requireAdminSession';
import { emitAdminEvent } from '@/lib/eventBus';
import WebSocketManager from '@/lib/websocket';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Verify admin session
    const session = await requireAdminSession();
    if (!session || !(session as any).user?.isAdmin) {
      return NextResponse.json(
        { message: 'Unauthorized access' },
        { status: 401 }
      );
    }

    await dbConnect();

    const { id } = params;
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json(
        { message: 'Status is required' },
        { status: 400 }
      );
    }

    // Update order status
    const updatedOrder = await OrderModel.findByIdAndUpdate(
      id,
      {
        $set: {
          status: status,
          orderStatus: status,
          updatedAt: new Date(),
          ...(status === 'delivered' && { deliveredAt: new Date() })
        }
      },
      { new: true }
    );

    if (!updatedOrder) {
      return NextResponse.json(
        { message: 'Order not found' },
        { status: 404 }
      );
    }

    // Emit Real-time Events

    // 1. SSE for Admin Dashboard
    emitAdminEvent({
      type: 'ORDER_STATUS_CHANGE',
      orderId: id,
      newStatus: status,
      updatedBy: (session as any).user?.name || 'Admin',
    });

    // 2. WebSocket for Customer Order Tracking
    const wsManager = WebSocketManager.getInstance();
    wsManager.emitOrderStatusUpdate(id, {
      orderId: id,
      status: status,
      timestamp: new Date().toISOString(),
      updatedBy: (session as any).user?.name || 'Admin',
      message: `Order status updated to ${status}`
    });

    return NextResponse.json({
      success: true,
      message: 'Order status updated successfully',
      order: updatedOrder
    });

  } catch (error) {
    console.error('Error updating order status:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}