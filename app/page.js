import TourBooking from "./components/TourBooking";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 py-10 px-4">
      <div className="max-w-xl mx-auto space-y-6">
        <header className="text-center space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight">
            ✈️ PineTour захиалга
          </h1>
          <p className="text-sm text-slate-500">
            Монголын үзэсгэлэнт газруудаар аялах захиалгаа 3 алхмаар хийнэ үү
          </p>
        </header>

        <TourBooking />
      </div>
    </main>
  );
}
