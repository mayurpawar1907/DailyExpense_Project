// src/Components/Calendar.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";
import { ChevronLeft, ChevronRight } from "lucide-react"; // prettier icons

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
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
            <h2 className="text-3xl font-bold  fonyt-[poppins]text-gray-800">📅 Calendar</h2>
            
            {/* Stylish Controls */}
            <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-full shadow-inner">
              <motion.button
                onClick={handlePrevMonth}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-1 px-3 py-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 text-white shadow hover:from-yellow-500 hover:to-orange-500"
              >
                <ChevronLeft size={18}/> Prev
              </motion.button>

              <motion.select
                value={currentMonth.getMonth()}
                onChange={handleMonthChange}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 rounded-lg border shadow focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
              >
                {MONTHS.map((month, idx) => (
                  <option key={idx} value={idx}>{month}</option>
                ))}
              </motion.select>

              <motion.select
                value={currentMonth.getFullYear()}
                onChange={handleYearChange}
                whileTap={{ scale: 0.95 }}
                className="px-3 py-2 rounded-lg border shadow focus:outline-none focus:ring-2 focus:ring-yellow-400 bg-white"
              >
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </motion.select>

              <motion.button
                onClick={handleNextMonth}
                whileTap={{ scale: 0.9 }}
                className="flex items-center gap-1 px-3 py-2 rounded-full bg-gradient-to-r from-orange-400 to-yellow-400 text-white shadow hover:from-orange-500 hover:to-yellow-500"
              >
                Next <ChevronRight size={18}/>
              </motion.button>
            </div>
          </div>

          {/* Calendar Grid */}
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
    </div>
  );
};

export default Calendar;
