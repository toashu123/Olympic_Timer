// week days hours min and sec
// week and days

import React, { useState, useEffect } from "react";

const WeeksHours = () => {
  const targetDate = new Date("July 21, 2028 00:00:00");

  function getCountdown() {
    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
      return { week: 0, days: 0, hours: 0, min: 0, sec: 0 };
    }

    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    const week = Math.floor(totalDays / 7); // full weeks
    const days = totalDays % 7; // remaining days

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const min = Math.floor((diff / (1000 * 60)) % 60);
    const sec = Math.floor((diff / 1000) % 60); // remaining days

    return { week, days, hours, min, sec };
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
            {timeLeft.week}
          </div>
          <div
            className="text-3xl font-medium text-white"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            Weeks
          </div>
        </div>

        <div className="flex items-center justify-center mt-4 gap-8">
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

export default WeeksHours;
