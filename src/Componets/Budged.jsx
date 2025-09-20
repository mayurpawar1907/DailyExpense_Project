// src/Pages/BudgetPlanner.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "../Componets/Sidebar";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Wallet, TrendingDown, PiggyBank, PlusCircle, Edit, Trash, Search, Calendar, FileDown, XCircle 
} from "lucide-react";
import { 
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Legend 
} from "recharts";

const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#facc15", "#a855f7", "#14b8a6"];

const BudgetPlanner = () => {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("budgetItems")) || []);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("General");
  const [date, setDate] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showClearModal, setShowClearModal] = useState(false);

  const rowsPerPage = 5;

  useEffect(() => {
    localStorage.setItem("budgetItems", JSON.stringify(items));
  }, [items]);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newItem = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      type,
      category,
      date: date || new Date().toISOString().split("T")[0],
    };

    if (editIndex !== null) {
      const updated = [...items];
      updated[editIndex] = newItem;
      setItems(updated);
      setEditIndex(null);
    } else {
      setItems([...items, newItem]);
    }

    setTitle(""); setAmount(""); setType("expense"); setCategory("General"); setDate("");
  };

  const handleDelete = (id) => setItems(items.filter(i => i.id !== id));
  const handleEdit = (index) => {
    const item = items[index];
    setTitle(item.title);
    setAmount(item.amount);
    setType(item.type);
    setCategory(item.category);
    setDate(item.date);
    setEditIndex(index);
  };

  const handleClearAll = () => setShowClearModal(true);
  const confirmClearAll = () => { setItems([]); setShowClearModal(false); };
  const cancelClearAll = () => setShowClearModal(false);

  const handleExport = () => {
    const csv = [
      ["Title","Amount","Type","Category","Date"].join(","),
      ...items.map(i => [i.title, i.amount, i.type, i.category, i.date].join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "budget_items.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const totalIncome = items.filter(i => i.type === "income").reduce((acc, i) => acc + i.amount, 0);
  const totalExpense = items.filter(i => i.type === "expense").reduce((acc, i) => acc + i.amount, 0);
  const balance = totalIncome - totalExpense;

  const filteredItems = items.filter(
    i => (filter === "all" || i.type === filter) && i.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredItems.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentItems = filteredItems.slice(startIndex, startIndex + rowsPerPage);
  const handlePageChange = (page) => { if(page >= 1 && page <= totalPages) setCurrentPage(page); };

  const pieData = [{ name: "Income", value: totalIncome }, { name: "Expense", value: totalExpense }];
  const categoryData = Object.values(filteredItems.reduce((acc, i) => {
    if(!acc[i.category]) acc[i.category] = { category: i.category, amount: 0 };
    acc[i.category].amount += i.amount;
    return acc;
  }, {}));

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <div className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">💰 Budget Planner</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
          {[{title:"Total Income", value:totalIncome, icon:<Wallet />, color:"green"},
            {title:"Total Expenses", value:totalExpense, icon:<TrendingDown />, color:"red"},
            {title:"Balance", value:balance, icon:<PiggyBank />, color:"blue"}].map((card, idx)=>(
            <motion.div key={idx} initial={{opacity:0, y:50}} animate={{opacity:1, y:0}} whileHover={{scale:1.05}} transition={{delay:idx*0.2}} className={`p-5 bg-${card.color}-100 rounded-2xl shadow`}>
              <div className="flex items-center gap-3">
                <span className={`text-${card.color}-600`}>{card.icon}</span>
                <h2 className="text-lg font-semibold">{card.title}</h2>
              </div>
              <p className={`text-2xl font-bold mt-2 text-${card.color}-700`}>₹{card.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Add Budget Form */}
        <motion.form onSubmit={handleAdd} initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{duration:0.4}} className="bg-white p-6 rounded-2xl shadow mb-6 grid grid-cols-1 sm:grid-cols-6 gap-4">
          <input type="text" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} className="p-2 border rounded-lg focus:outline-none"/>
          <input type="number" placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} className="p-2 border rounded-lg focus:outline-none"/>
          <select value={type} onChange={e=>setType(e.target.value)} className="p-2 border rounded-lg">
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
          <select value={category} onChange={e=>setCategory(e.target.value)} className="p-2 border rounded-lg">
            <option>General</option><option>Food</option><option>Rent</option><option>Bills</option><option>Salary</option><option>Shopping</option>
          </select>
          <div className="flex items-center border rounded-lg px-2">
            <Calendar size={18} className="text-gray-500"/>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="ml-2 outline-none"/>
          </div>
          <button type="submit" className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow">
            <PlusCircle size={20}/>{editIndex !== null ? "Update" : "Add"}
          </button>
        </motion.form>

        {/* Filters + Search + Export */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-3">
          <div className="flex gap-2">
            {["all","income","expense"].map(f=>(
              <button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1 rounded-lg ${filter===f ? (f==="income"?"bg-green-600 text-white":f==="expense"?"bg-red-600 text-white":"bg-indigo-600 text-white"):"bg-gray-200"}`}>
                {f.charAt(0).toUpperCase()+f.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center border px-2 py-1 rounded-lg bg-white">
              <Search size={18} className="text-gray-500"/>
              <input type="text" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} className="ml-2 outline-none"/>
            </div>
            <button onClick={handleExport} className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"><FileDown size={18}/> Export</button>
            <button onClick={handleClearAll} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"><XCircle size={18}/> Clear All</button>
          </div>
        </div>

        {/* Items Table */}
        <motion.div initial={{opacity:0}} animate={{opacity:1}} className="bg-white p-6 rounded-2xl shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">📋 Budget Items</h2>
          {currentItems.length===0 ? <p className="text-gray-500">No items found</p> : (
            <>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100 text-left">
                    <th className="p-3">Title</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Type</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {currentItems.map((item, idx)=>(
                      <motion.tr key={item.id} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-30}} transition={{duration:0.3}} className="border-t hover:bg-gray-50">
                        <td className="p-3">{item.title}</td>
                        <td className="p-3">₹{item.amount}</td>
                        <td className={`p-3 font-semibold ${item.type==="income"?"text-green-600":"text-red-600"}`}>{item.type}</td>
                        <td className="p-3"><span className="bg-gray-200 px-2 py-1 rounded-lg text-sm">{item.category}</span></td>
                        <td className="p-3">{item.date}</td>
                        <td className="p-3 flex gap-2">
                          <button onClick={()=>handleEdit(startIndex+idx)} className="text-blue-600 hover:text-blue-800"><Edit size={18}/></button>
                          <button onClick={()=>handleDelete(item.id)} className="text-red-600 hover:text-red-800"><Trash size={18}/></button>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex justify-between items-center mt-4">
                <button onClick={()=>handlePageChange(currentPage-1)} disabled={currentPage===1} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Prev</button>
                <div className="flex gap-2">{Array.from({length:totalPages},(_,i)=>(
                  <button key={i+1} onClick={()=>handlePageChange(i+1)} className={`px-3 py-1 rounded ${currentPage===i+1?"bg-indigo-600 text-white":"bg-gray-200"}`}>{i+1}</button>
                ))}</div>
                <button onClick={()=>handlePageChange(currentPage+1)} disabled={currentPage===totalPages} className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50">Next</button>
              </div>
            </>
          )}
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div initial={{opacity:0,x:-50}} animate={{opacity:1,x:0}} transition={{duration:0.5}} className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-4">📊 Income vs Expense</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
                  {pieData.map((_, index)=><Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip/>
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} transition={{duration:0.5}} className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-4">📈 Expenses by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <XAxis dataKey="category"/>
                <YAxis/>
                <Tooltip/>
                <Legend/>
                <Bar dataKey="amount" fill="#ef4444"/>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Clear Modal */}
        <AnimatePresence>
          {showClearModal && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0  bg-opacity-40 flex items-center justify-center z-50">
              <motion.div initial={{scale:0.8, opacity:0}} animate={{scale:1, opacity:1}} exit={{scale:0.8, opacity:0}} transition={{duration:0.3}} className="bg-white p-6 rounded-2xl shadow-lg w-80 text-center">
                <h2 className="text-xl font-bold mb-4">⚠️ Confirm Clear All</h2>
                <p className="mb-6 text-gray-600">Are you sure you want to delete all budget items? This action cannot be undone.</p>
                <div className="flex justify-center gap-4">
                  <button onClick={confirmClearAll} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">Yes, Clear All</button>
                  <button onClick={cancelClearAll} className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">Cancel</button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default BudgetPlanner;
