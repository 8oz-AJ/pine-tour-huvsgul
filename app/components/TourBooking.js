"use client";

import { useState, useEffect } from "react";
import { TOURS } from "./tours";
import StepTour from "./StepTour";
import StepTraveler from "./StepTraveler";
import StepConfirm from "./StepConfirm";

const STEPS = ["Аялал", "Аялагч", "Баталгаажуулах"];

const INITIAL_BOOKING = {
  tourId: "",
  date: "",
  fullName: "",
  phone: "",
  people: "1",
};

const validate = (step, booking) => {
  const errors = {};

  if (step === 1) {
    if (!booking.tourId) {
      errors.tourId = "Choose your trip";
    }
    if (!booking.date) {
      errors.date = "Choose leaving date";
    }
  }

  if (step === 2) {
    if (!booking.fullName.trim()) {
      errors.fullName = "Enter fullname";
    }
    if (!/^\d{8}$/.test(booking.phone.trim())) {
      errors.phone = "Phone number should be 8 digits";
    }
    const count = Number(booking.people);
    if (!booking.people || Number.isNaN(count) || count < 1 || count > 10) {
      errors.people = "1–10 people";
    }
  }

  return errors;
};

export default function TourBooking() {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState(INITIAL_BOOKING);
  const [errors, setErrors] = useState({});
  const [passport, setPassport] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("tour-booking");
    if (saved) {
      try {
        setBooking({ ...INITIAL_BOOKING, ...JSON.parse(saved) });
      } catch {
        localStorage.removeItem("tour-booking");
      }
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const updatedBooking = { ...booking, [name]: value };
    setBooking(updatedBooking);
    localStorage.setItem("tour-booking", JSON.stringify(updatedBooking));

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handlePassport = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setPassport(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (step === 1 || step === 2) {
      const newErrors = validate(step, booking);
      if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
      }
      setErrors({});
      setStep(step + 1);
      return;
    }

    if (step === 3) {
      localStorage.removeItem("tour-booking");
      setIsBooked(true);
    }
  };

  const handleNewBooking = () => {
    localStorage.removeItem("tour-booking");
    setBooking(INITIAL_BOOKING);
    setErrors({});
    setPassport("");
    setIsBooked(false);
    setStep(1);
  };

  const selectedTour = TOURS.find((item) => item.id === booking.tourId);

  if (isBooked) {
    return (
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-8 text-center space-y-5">
        <div className="text-5xl">{selectedTour?.emoji || "🎉"}</div>
        <h2 className="text-2xl font-extrabold text-slate-900">Order!</h2>
        <p className="text-slate-600">
          {booking.fullName}, {booking.date}-нд {selectedTour?.name} руу аялна.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={handleNewBooking}
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-3 transition cursor-pointer"
          >
            New order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2">
          {STEPS.map((label, index) => {
            const stepNumber = index + 1;
            const active = stepNumber <= step;
            const current = stepNumber === step;

            return (
              <div key={label} className="space-y-1.5">
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    active ? "bg-emerald-600" : "bg-slate-200"
                  }`}
                />
                <div
                  className={`text-xs truncate ${
                    current
                      ? "font-bold text-emerald-700"
                      : active
                        ? "font-medium text-slate-700"
                        : "text-slate-400"
                  }`}
                >
                  {stepNumber}. {label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {step === 1 && (
          <StepTour booking={booking} errors={errors} onChange={handleChange} />
        )}

        {step === 2 && (
          <StepTraveler
            booking={booking}
            errors={errors}
            onChange={handleChange}
            passport={passport}
            onPassportChange={handlePassport}
          />
        )}

        {step === 3 && (
          <StepConfirm
            booking={booking}
            passport={passport}
            onEdit={(targetStep) => {
              setErrors({});
              setStep(targetStep);
            }}
          />
        )}

        <div className="pt-2 flex items-center justify-between border-t border-slate-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setErrors({});
                setStep(step - 1);
              }}
              className="rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold px-5 py-2.5 transition cursor-pointer"
            >
              ← Буцах
            </button>
          ) : (
            <div />
          )}

          <button
            type="submit"
            className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-6 py-2.5 transition cursor-pointer"
          >
            {step === 3 ? "Захиалах ✓" : "Дараах →"}
          </button>
        </div>
      </form>
    </div>
  );
}
