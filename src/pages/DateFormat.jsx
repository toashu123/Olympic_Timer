import React, { useState, useEffect } from "react";

const DateFormat = () => {
  const targetDate = new Date("July 21, 2028 00:00:00");

  function getCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return { days, hours, minutes, seconds };
  }

  const [timeLeft, setTimeLeft] = useState(getCountdown());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []); // run once, cleanup on unmount

  return (
    <>
      <div className="ml-2 sm:ml-4 md:ml-8 lg:ml-16 xl:ml-32 ">
        <div className="flex flex-col items-center">
          <div
            className="font-extrabold text-9xl text-white"
            style={{ textShadow: "4px 4px 4px rgba(0,0,0,0.8)" }}
          >
            {timeLeft.days}
          </div>
          <div
            className="text-3xl font-medium text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            days
          </div>
          <div
            className="text-base font-extralight text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            to go
          </div>
        </div>
      </div>
    </>
  );
};

export default DateFormat;
