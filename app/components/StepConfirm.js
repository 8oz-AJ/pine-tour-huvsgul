import { TOURS } from "./tours";

export default function StepConfirm({ booking, passport, onEdit }) {
  const tour = TOURS.find((item) => item.id === booking.tourId);
  const peopleCount = Number(booking.people) || 1;
  const totalPrice = tour ? tour.price * peopleCount : 0;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-semibold uppercase text-slate-400">
            Picked trip
          </div>
          {tour && (
            <div className="font-bold text-slate-900 flex items-center gap-2">
              <span>{tour.emoji}</span>
              <span>
                {tour.name} ({tour.days} days)
              </span>
            </div>
          )}
          <div className="text-sm text-slate-600">
            📅 Trip date: {booking.date}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onEdit(1)}
          className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer shrink-0"
        >
          Edit
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-semibold uppercase text-slate-400">
            Traveller information
          </div>
          <div className="font-bold text-slate-900">👤 {booking.fullName}</div>
          <div className="text-sm text-slate-600">📞 {booking.phone}</div>
          <div className="text-sm text-slate-600">👥 {peopleCount} people</div>
          {passport && (
            <div className="pt-1">
              <img
                src={passport}
                alt="passport"
                className="w-24 h-16 object-cover rounded-lg border border-slate-200"
              />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => onEdit(2)}
          className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer shrink-0"
        >
          Edit
        </button>
      </div>

      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-emerald-800">Total payment</div>
          {tour && (
            <div className="text-xs text-emerald-700">
              {tour.price.toLocaleString("en-US")}₮ × {peopleCount} people
            </div>
          )}
        </div>
        <div className="text-xl font-extrabold text-emerald-900">
          {totalPrice.toLocaleString("en-US")}₮
        </div>
      </div>
    </div>
  );
}
