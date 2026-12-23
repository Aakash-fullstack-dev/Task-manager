
import { useEffect, useState } from "react";

const TimeTracker = () => {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [running]);

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const formattedTime =
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(secs).padStart(2, "0")}`;

  const stopTimer = () => {
    setRunning(false);
    setSeconds(0);
  };

  return (
    <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-5 max-w-[660px] min-h-86">

      <h2 className="text-xl font-semibold text-gray-800">
        Time Tracker
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        Working on your task
      </p>

      <div className="text-5xl font-bold text-center text-gray-800 mt-10 tracking-wider">
        {formattedTime}
      </div>

      <div className="flex justify-center gap-4 mt-9">

        {!running ? (
          <button
            onClick={() => setRunning(true)}
            className="bg-purple-600 text-white px-8 py-3 rounded-xl text-base font-medium hover:bg-purple-700"
          >
            Start
          </button>
        ) : (
          <button
            onClick={() => setRunning(false)}
            className="bg-purple-600 text-white px-8 py-3 rounded-xl text-base font-medium hover:bg-purple-700"
          >
            Pause
          </button>
        )}

        <button
          onClick={stopTimer}
          className="border border-gray-300 px-8 py-3 rounded-xl text-base font-medium hover:bg-gray-100"
        >
          Stop
        </button>

      </div>

    </div>
  );
};

export default TimeTracker;
