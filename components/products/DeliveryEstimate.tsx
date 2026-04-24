'use client';

import { Truck, Clock } from 'lucide-react';

export default function DeliveryEstimate() {
    const today = new Date();
    const minDays = 3;
    const maxDays = 7;

    const minDate = new Date(today);
    minDate.setDate(today.getDate() + minDays);

    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + maxDays);

    const format = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

    return (
        <div className="flex items-start gap-3 p-4 bg-base-200/50 rounded-xl border border-base-300 mt-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Truck className="w-5 h-5" />
            </div>
            <div className="space-y-1">
                <p className="text-sm font-semibold">Estimated Delivery</p>
                <p className="text-xs opacity-70">
                    Expected between <span className="font-bold text-base-content">{format(minDate)}</span> - <span className="font-bold text-base-content">{format(maxDate)}</span>
                </p>
                <div className="flex items-center gap-1.5 pt-1 text-[10px] uppercase tracking-wider font-bold text-success">
                    <Clock className="w-3 h-3" />
                    <span>Fast Shipping Available</span>
                </div>
            </div>
        </div>
    );
}
