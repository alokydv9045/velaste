'use client';

import { Ruler } from 'lucide-react';

export default function SizeChart({ category, sizeChart }: { category: string; sizeChart?: string }) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <p className="text-sm font-bold">Select Size</p>
                <button
                    className="flex items-center gap-1.5 text-xs text-primary font-bold hover:underline"
                    onClick={() => (window as any).size_chart_modal.showModal()}
                >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide
                </button>
            </div>

            <dialog id="size_chart_modal" className="modal modal-bottom sm:modal-middle">
                <div className="modal-box max-w-2xl">
                    <form method="dialog">
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                    <h3 className="font-bold text-lg mb-4">Size Guide - {category}</h3>
                    <div className="overflow-x-auto">
                        {sizeChart ? (
                            <div className="relative w-full min-h-[400px] flex items-center justify-center bg-base-200 rounded-lg overflow-hidden">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={sizeChart}
                                    alt={`${category} Size Chart`}
                                    className="max-w-full h-auto object-contain"
                                />
                            </div>
                        ) : (
                            <table className="table bg-base-200">
                                <thead>
                                    <tr>
                                        <th>Size</th>
                                        <th>Chest (in)</th>
                                        <th>Length (in)</th>
                                        <th>Shoulder (in)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr><td>S</td><td>38</td><td>27</td><td>17.5</td></tr>
                                    <tr className="bg-base-100"><td>M</td><td>40</td><td>28</td><td>18.0</td></tr>
                                    <tr><td>L</td><td>42</td><td>29</td><td>18.5</td></tr>
                                    <tr className="bg-base-100"><td>XL</td><td>44</td><td>30</td><td>19.0</td></tr>
                                </tbody>
                            </table>
                        )}
                    </div>
                    <p className="text-xs opacity-60 mt-4 leading-relaxed">
                        * All measurements are in inches. Standard deviation of +/- 0.5 inches is possible.
                    </p>
                </div>
                <form method="dialog" className="modal-back">
                    <button>close</button>
                </form>
            </dialog>
        </div>
    );
}
