import React from 'react';

export function HotelCard({ name, stars, rating, reviewsCount, location, rooms }) {
  return (
    <div className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden shadow-sm">
      <div className="h-40 sm:h-56 w-full bg-slate-800"></div>

      <div className="p-4 sm:p-5 space-y-4 text-slate-50">
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-semibold">🏨 {name}</h3>
          <p className="text-xs sm:text-sm text-slate-300">
            {"★".repeat(stars)} • ⭐ {rating?.toFixed(1)} ({reviewsCount} reviews)
          </p>
          <p className="text-xs sm:text-sm text-slate-400">📍 {location}</p>
        </div>

        <p className="text-xs sm:text-sm font-medium text-slate-200">الغرف المتاحة:</p>

        <div className="space-y-3">
          {rooms?.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      </div>
    </div>
  );
}

function RoomCard({ room }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 sm:p-4 flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <div className="space-y-1">
          <p className="text-sm sm:text-base font-semibold">{room.name}</p>
          <p className="text-xs sm:text-sm text-slate-300">🛏️ {room.bed} • 👥 {room.capacity}</p>
          <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs text-slate-300">
            {room.includesBreakfast && <span>🍳 إفطار مشمول</span>}
            {room.freeCancellation && <span>🔄 إلغاء مجاني</span>}
          </div>
        </div>

        <div className="text-right text-sm sm:text-base">
          <div className="font-semibold">${room.pricePerNight}/الليلة</div>
          <div className="text-xs sm:text-sm text-slate-400">الإجمالي ${room.totalPrice}</div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <button className="w-full sm:w-auto px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] transition">
          اختر هذه الغرفة
        </button>
        <button className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs sm:text-sm border border-slate-700 hover:border-indigo-500">
          عرض الصور ({room.photosCount})
        </button>
      </div>
    </div>
  );
}
