// API endpoint to update order status
import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import dbConnect from '@/lib/dbConnect';
import OrderModel, { ORDER_STATUS } from '@/lib/models/OrderModel';
import { orderNotificationHook } from '@/lib/hooks/orderNotifications';

// PUT /api/orders/[id]/status - Update order status
export const PUT = auth(async (...args: any[]) => {
  const [req, { params }] = args;
  if (!req.auth || !req.auth.user?.isAdmin) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();

    const { id } = params;
    const { status, notes } = await req.json();

    // Validate status
    if (!Object.values(ORDER_STATUS).includes(status)) {
      return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
    }

    // Get current order
    const order = await OrderModel.findById(id);
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    const oldStatus = order.status;

    // Update order status
    order.status = status;
    if (notes) {
      order.notes = notes;
    }

    // Add timeline event
    await order.addTimelineEvent(
      status,
      notes || `Order status updated to ${status.replace('_', ' ')}`,
      {
        updatedBy: req.auth.user.id,
        location: order.shippingAddress?.city || '',
      }
    );

    await order.save();

    // Trigger automatic notification if status changed
    if (oldStatus !== status) {
      try {
        await orderNotificationHook.onOrderStatusChange({
          orderId: id,
          previousStatus: oldStatus,
          newStatus: status,
          updatedBy: req.auth.user.id,
        });
      } catch (notificationError) {
        console.error('Notification hook error:', notificationError);
        // Continue with order update - don't fail the request if notification fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Order status updated successfully',
      order: {
        _id: order._id,
        status: order.status,
        timeline: order.timeline,
      },
    });

  } catch (error: any) {
    console.error('Error updating order status:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}) as any;