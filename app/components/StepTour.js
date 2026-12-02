import { TOURS } from "./tours";

export default function StepTour({ booking, errors, onChange }) {
  return (
    <div className="space-y-6">
      <div className="space-y-2.5">
        <label className="block text-sm font-semibold text-slate-700">
          Choose trip
        </label>

        <div className="grid grid-cols-1 gap-3">
          {TOURS.map((tour) => {
            const isSelected = booking.tourId === tour.id;
            return (
              <label
                key={tour.id}
                className={`flex items-center justify-between rounded-2xl border p-4 cursor-pointer transition ${
                  isSelected
                    ? "border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <input
                    type="radio"
                    name="tourId"
                    value={tour.id}
                    checked={isSelected}
                    onChange={onChange}
                    className="accent-emerald-600 w-4 h-4"
                  />
                  <span className="text-2xl">{tour.emoji}</span>
                  <div>
                    <div className="font-bold text-slate-900">{tour.name}</div>
                    <div className="text-xs text-slate-500">
                      {tour.days} days
                    </div>
                  </div>
                </div>

                <div className="font-bold text-emerald-700">
                  {tour.price.toLocaleString("en-US")}₮
                </div>
              </label>
            );
          })}
        </div>

        {errors.tourId && (
          <p className="text-xs font-medium text-red-600">{errors.tourId}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="date"
          className="block text-sm font-semibold text-slate-700"
        >
          Trip day
        </label>
        <input
          id="date"
          type="date"
          name="date"
          value={booking.date}
          onChange={onChange}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
            errors.date
              ? "border-red-500 bg-red-50/30"
              : "border-slate-200 focus:border-emerald-600"
          }`}
        />
        {errors.date && (
          <p className="text-xs font-medium text-red-600">{errors.date}</p>
        )}
      </div>
    </div>
  );
}
