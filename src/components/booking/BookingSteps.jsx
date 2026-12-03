import { Check } from "lucide-react";

export default function BookingSteps({ current = 2 }) {
  const steps = [
    "Select Room",
    "Guest Details",
    "Confirmation"
  ];

  return (
    <div className="mx-auto mb-12 flex max-w-2xl items-start justify-between">

      {steps.map((step, index) => {
        const number = index + 1;

        return (
          <div
            key={step}
            className="relative flex flex-1 flex-col items-center text-center"
          >
            {index < steps.length - 1 && (
              <div
                className={`absolute left-1/2 top-5 h-px w-full ${
                  number < current
                    ? "bg-leaf"
                    : "bg-forest/20"
                }`}
              />
            )}

            <div
              className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold ${
                number <= current
                  ? "border-forest bg-forest text-white"
                  : "border-forest/20 bg-ivory text-forest/50"
              }`}
            >
              {number < current ? (
                <Check size={19} />
              ) : (
                number
              )}
            </div>

            <p
              className={`mt-3 text-xs font-medium sm:text-sm ${
                number <= current
                  ? "text-forest"
                  : "text-forest/50"
              }`}
            >
              {step}
            </p>
          </div>
        );
      })}

    </div>
  );
}