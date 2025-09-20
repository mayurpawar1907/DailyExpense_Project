// src/Components/Calendar.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const Calendar = () => {
  const [events, setEvents] = useState([
    { title: "Family Dinner", date: "2025-09-20", color: "#ef4444" },
    { title: "Office Meeting", date: "2025-09-21", color: "#3b82f6" },
    { title: "Doctor Appointment", date: "2025-09-22", color: "#22c55e" },
    { title: "Project Review", date: "2025-09-21", color: "#f97316" },
    { title: "Gym Session", date: "2025-09-21", color: "#14b8a6" },
    { title: "Friend's Party", date: "2025-09-21", color: "#a855f7" },
  ]);

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [newEventTitle, setNewEventTitle] = useState("");
  const [direction, setDirection] = useState(0);
  const [openEvents, setOpenEvents] = useState(null);

  const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
  const endOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0);

  const handlePrevMonth = () => {
    setDirection(-1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  const handleNextMonth = () => {
    setDirection(1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleMonthChange = (e) => {
    const newMonth = parseInt(e.target.value);
    setDirection(newMonth > currentMonth.getMonth() ? 1 : -1);
    setCurrentMonth(new Date(currentMonth.getFullYear(), newMonth, 1));
  };
  const handleYearChange = (e) => {
    const newYear = parseInt(e.target.value);
    setDirection(newYear > currentMonth.getFullYear() ? 1 : -1);
    setCurrentMonth(new Date(newYear, currentMonth.getMonth(), 1));
  };

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setModalOpen(true);
  };

  const handleAddEvent = () => {
    if (newEventTitle.trim() === "") return;
    const dateStr = selectedDate.toISOString().split("T")[0];
    setEvents([...events, { title: newEventTitle, date: dateStr, color: "#f59e0b" }]);
    setNewEventTitle("");
    setModalOpen(false);
  };

  const handleEventClick = (event) => {
    if (window.confirm(`Delete event '${event.title}'?`)) {
      setEvents(events.filter((e) => e !== event));
    }
  };

  const calendarDays = [];
  const startDay = startOfMonth.getDay();
  for (let i = 0; i < startDay; i++) calendarDays.push(null);
  for (let d = 1; d <= endOfMonth.getDate(); d++)
    calendarDays.push(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d));

  const currentYear = currentMonth.getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear - 10 + i);

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (direction) => ({ x: direction > 0 ? -300 : 300, opacity: 0 }),
  };

  // 🎨 Three alternating colors for events inside calendar boxes
  const bgColors = ["#3b82f6", "#22c55e", "#f97316"];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-6 relative bottom-[15px]">
        <motion.div
          className="bg-white shadow-2xl rounded-2xl p-6 max-w-7xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800">📅 Calendar</h2>
            <div className="flex items-center gap-2">
              <motion.button
                onClick={handlePrevMonth}
                whileTap={{ scale: 0.9 }}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 shadow"
              >
                Prev
              </motion.button>
              <motion.select
                value={currentMonth.getMonth()}
                onChange={handleMonthChange}
                whileTap={{ scale: 0.95 }}
                className="px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                {MONTHS.map((month, idx) => (
                  <option key={idx} value={idx}>{month}</option>
                ))}
              </motion.select>
              <motion.select
                value={currentMonth.getFullYear()}
                onChange={handleYearChange}
                whileTap={{ scale: 0.95 }}
                className="px-2 py-1 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
              >
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </motion.select>
              <motion.button
                onClick={handleNextMonth}
                whileTap={{ scale: 0.9 }}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 shadow"
              >
                Next
              </motion.button>
            </div>
          </div>

          {/* Calendar grid */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentMonth.getMonth() + "-" + currentMonth.getFullYear()}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4 }}
            >
              {/* Days */}
              <div className="grid grid-cols-7 gap-2 text-center font-semibold text-gray-600 mb-2">
                {DAYS.map((day) => (
                  <div key={day} className="py-1">{day}</div>
                ))}
              </div>

              {/* Dates */}
              <div className="grid grid-cols-7 gap-2 relative z-0">
                {calendarDays.map((date, idx) => {
                  const dayEvents = date
                    ? events.filter((e) => e.date === date.toISOString().split("T")[0])
                    : [];
                  const visibleEvents = dayEvents.slice(0, 3);
                  const hiddenEvents = dayEvents.slice(3);

                  return (
                    <motion.div
                      key={idx}
                      onClick={(e) => {
                        e.stopPropagation();
                        date && handleDateClick(date);
                      }}
                      className={`relative min-h-[90px] p-2 border rounded cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                        date && date.toDateString() === new Date().toDateString()
                          ? "bg-yellow-50"
                          : "bg-white"
                      }`}
                      whileHover={{ scale: 1.05 }}
                    >
                      {date && (
                        <>
                          <div className="font-semibold mb-1">{date.getDate()}</div>
                          <div className="flex flex-col gap-1">
                            {visibleEvents.map((ev, i) => (
                              <motion.div
                                key={i}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEventClick(ev);
                                }}
                                className="text-sm px-1 py-0.5 rounded text-white truncate shadow"
                                style={{ backgroundColor: bgColors[i % 3] }}
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                              >
                                {ev.title}
                              </motion.div>
                            ))}

                            {hiddenEvents.length > 0 && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenEvents(dayEvents);
                                }}
                                className="text-xs text-blue-600 hover:underline"
                              >
                                +{hiddenEvents.length} More
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-96 shadow-[0_20px_50px_rgba(0,0,0,0.3)] ring-1 ring-gray-200"
            >
              <h3 className="text-xl font-semibold mb-4">
                Add Event - {selectedDate?.toDateString()}
              </h3>
              <input
                type="text"
                placeholder="Event Title"
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                className="w-full p-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddEvent}
                  className="px-4 py-2 bg-yellow-400 rounded hover:bg-yellow-500 text-white"
                >
                  Add
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Events List Modal */}
      <AnimatePresence>
        {openEvents && (
          <motion.div
            className="fixed inset-0  bg-opacity-40 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-6 w-[400px] max-h-[70vh] overflow-y-auto 
                         shadow-[0_20px_50px_rgba(0,0,0,0.3)] ring-1 ring-gray-200"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-800">📌 Events</h3>
                <button
                  onClick={() => setOpenEvents(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✖
                </button>
              </div>

              <div className="space-y-2">
                {openEvents.map((ev, i) => (
                  <motion.div
                    key={i}
                    onClick={() => handleEventClick(ev)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-white shadow cursor-pointer hover:scale-[1.02] transition"
                    style={{ backgroundColor: ev.color }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="truncate">{ev.title}</span>
                    <span className="text-xs bg-white/20 px-2 py-0.5 rounded">
                      {ev.date}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Calendar;
