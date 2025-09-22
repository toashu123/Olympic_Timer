import React, { useState, useEffect } from "react";

const Year = () => {
  const targetDate = new Date("July 21, 2028 00:00:00");

  function getCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      return { years: 0, months: 0, days: 0, hours: 0, min: 0, sec: 0 };
    }

    let cursor = new Date(now.getTime());
    let years = 0;
    while (true) {
      const next = new Date(cursor.getFullYear() + 1, cursor.getMonth(), cursor.getDate(), cursor.getHours(), cursor.getMinutes(), cursor.getSeconds(), cursor.getMilliseconds());
      if (next > targetDate) break;
      cursor = next;
      years += 1;
    }

    let months = 0;
    while (true) {
      const next = new Date(cursor.getFullYear(), cursor.getMonth() + 1, cursor.getDate(), cursor.getHours(), cursor.getMinutes(), cursor.getSeconds(), cursor.getMilliseconds());
      if (next > targetDate) break;
      cursor = next;
      months += 1;
    }

    const msRem = targetDate - cursor;
    const days = Math.floor(msRem / (1000 * 60 * 60 * 24));
    const hours = Math.floor((msRem / (1000 * 60 * 60)) % 24);
    const min = Math.floor((msRem / (1000 * 60)) % 60);
    const sec = Math.floor((msRem / 1000) % 60);

    return { years, months, days, hours, min, sec };
  }

  const [timeLeft, setTimeLeft] = useState(getCountdown());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getCountdown());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="ml-2 sm:ml-4 md:ml-8 lg:ml-16 xl:ml-32 ">
        <div className="flex flex-col items-center">
          <div
            className="font-extrabold text-9xl text-white"
            style={{ textShadow: "4px 4px 4px rgba(0,0,0,0.8)" }}
          >
            {timeLeft.years}
          </div>
          <div
            className="text-3xl font-medium text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            Years
          </div>
        </div>

        <div className="flex items-center justify-center mt-4 gap-8">
          <div className="flex flex-col justify-center items-center">
            <span
              className="text-2xl font-medium text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {timeLeft.months}
            </span>
            <span
              className="text-xl text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              months
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span
              className="text-2xl font-medium text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {timeLeft.days}
            </span>
            <span
              className="text-xl text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              days
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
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

          <div className="flex flex-col justify-center items-center">
            <span
              className="text-2xl font-medium text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {timeLeft.min}
            </span>
            <span
              className="text-xl text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              minutes
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span
              className="text-2xl font-medium text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              {timeLeft.sec}
            </span>
            <span
              className="text-xl text-white"
              style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
            >
              seconds
            </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Year;
