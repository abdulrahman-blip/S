import React from 'react';

export function ActivityCard({ title, location, rating, reviewsCount, duration, groupSize, pricePerPerson }) {
  return (
    <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden shadow-sm">
      <div className="h-40 sm:h-52 w-full bg-slate-800"></div>

      <div className="p-4 sm:p-5 space-y-3 text-slate-50">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-semibold flex-1">🎟️ {title}</h3>
            <span className="text-xs sm:text-sm text-slate-300 whitespace-nowrap">
              ⭐ {rating?.toFixed(1)} ({reviewsCount} reviews)
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">📍 {location}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-slate-300">
          <span>⏱️ {duration}</span>
          <span>👥 {groupSize}</span>
        </div>

        <div className="space-y-2">
          <p className="text-xs sm:text-sm text-slate-300">🗓️ اختر التاريخ:</p>
          <div className="flex flex-wrap gap-2">
            <button className="px-3 py-1.5 rounded-full border border-slate-700 text-xs sm:text-sm hover:border-indigo-500">اليوم</button>
            <button className="px-3 py-1.5 rounded-full border border-slate-700 text-xs sm:text-sm hover:border-indigo-500">بكرا</button>
            <button className="px-3 py-1.5 rounded-full border border-slate-700 text-xs sm:text-sm hover:border-indigo-500">
              اختر تاريخ 📅
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="text-sm sm:text-base">
            <span className="text-slate-300">السعر بدءًا من </span>
            <span className="font-semibold">${pricePerPerson}</span>
            <span className="text-slate-300 text-xs sm:text-sm"> للشخص</span>
          </div>

          <button className="w-full sm:w-auto px-4 py-2.5 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition">
            أضِف للرحلة
          </button>
        </div>
      </div>
    </div>
  );
}
