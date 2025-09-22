import React, { useState, useEffect } from "react";

const TimeFormat = () => {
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
        </div>

        <div className="flex items-center justify-center mt-4 gap-8">
          <div className="flex flex-col items-center h-10 w-20">
            <span
              className="text-2xl font-medium text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {timeLeft.hours}
            </span>
            <span
              className="text-xl text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              hours
            </span>
          </div>

          <div
            className="flex flex-col items-center w-20 h-10 text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            <span className="text-2xl font-medium">{timeLeft.minutes}</span>
            <span className="text-xl">minutes</span>
            <span className="text-xl font-extralight">to go</span>
          </div>

          <div
            className="flex flex-col items-center w-20 h-10 text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            <span className="text-2xl font-medium">{timeLeft.seconds}</span>
            <span className="text-xl">seconds</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default TimeFormat;
