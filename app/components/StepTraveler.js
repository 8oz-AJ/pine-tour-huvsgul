export default function StepTraveler({
  booking,
  errors,
  onChange,
  passport,
  onPassportChange,
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <label
          htmlFor="fullName"
          className="block text-sm font-semibold text-slate-700"
        >
          Full name
        </label>
        <input
          id="fullName"
          type="text"
          name="fullName"
          placeholder="Azjargal"
          value={booking.fullName}
          onChange={onChange}
          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
            errors.fullName
              ? "border-red-500 bg-red-50/30"
              : "border-slate-200 focus:border-emerald-600"
          }`}
        />
        {errors.fullName && (
          <p className="text-xs font-medium text-red-600">{errors.fullName}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="phone"
            className="block text-sm font-semibold text-slate-700"
          >
            Phone number (8 digits)
          </label>
          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="99112233"
            value={booking.phone}
            onChange={onChange}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
              errors.phone
                ? "border-red-500 bg-red-50/30"
                : "border-slate-200 focus:border-emerald-600"
            }`}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-red-600">{errors.phone}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="people"
            className="block text-sm font-semibold text-slate-700"
          >
            People count (1–10)
          </label>
          <input
            id="people"
            type="number"
            name="people"
            min="1"
            max="10"
            value={booking.people}
            onChange={onChange}
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition ${
              errors.people
                ? "border-red-500 bg-red-50/30"
                : "border-slate-200 focus:border-emerald-600"
            }`}
          />
          {errors.people && (
            <p className="text-xs font-medium text-red-600">{errors.people}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-700">
          Passport picture
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={onPassportChange}
          className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
        />

        {passport && (
          <div className="pt-2">
            <img
              src={passport}
              alt="Passport picture"
              className="w-full max-h-48 object-cover rounded-xl border border-slate-200"
            />
          </div>
        )}
      </div>
    </div>
  );
}
