import { useEffect, useState } from "react";

type Props = {
  endTime: Date;
  label?: string;
};

export const CountdownTimer = ({ endTime, label = "OFERTA ACABA EM:" }: Props) => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(endTime));

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(endTime)), 1000);
    return () => clearInterval(timer);
  }, [endTime]);

  return (
    <div className="flex flex-col items-center gap-2">
      <span className="font-body font-bold text-sm text-deal-hot tracking-wider uppercase">
        {label}
      </span>
      <div className="flex gap-2">
        {[
          { value: timeLeft.hours, label: "H" },
          { value: timeLeft.minutes, label: "M" },
          { value: timeLeft.seconds, label: "S" },
        ].map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center bg-foreground text-card rounded-md px-3 py-2 min-w-[50px]"
          >
            <span className="font-display text-2xl leading-none">
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="font-body text-[10px] text-card/70 uppercase">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

function getTimeLeft(endTime: Date) {
  const diff = Math.max(0, endTime.getTime() - Date.now());
  return {
    hours: Math.floor(diff / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}
