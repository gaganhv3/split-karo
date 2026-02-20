import React from 'react';
import { Wallet, Users, ArrowUpRight, ArrowDownLeft, Plus } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <nav className="bg-teal-600 text-white p-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">Split Karo</h1>
          <button className="bg-teal-500 hover:bg-teal-400 px-4 py-2 rounded-lg transition">Log Out</button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-6">
        {/* Balance Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 flex justify-around border border-gray-100">
          <div className="text-center">
            <p className="text-gray-500 text-sm uppercase font-semibold">Total Balance</p>
            <p className="text-2xl font-bold text-gray-800">₹2,450</p>
          </div>
          <div className="border-l border-gray-100"></div>
          <div className="text-center">
            <p className="text-gray-500 text-sm uppercase font-semibold">You Owe</p>
            <p className="text-2xl font-bold text-red-500">₹400</p>
          </div>
          <div className="border-l border-gray-100"></div>
          <div className="text-center">
            <p className="text-gray-500 text-sm uppercase font-semibold">You are Owed</p>
            <p className="text-2xl font-bold text-green-500">₹2,850</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2">
            <Users size={20} /> Your Groups
          </h2>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-md transition">
            <Plus size={18} /> Add an expense
          </button>
        </div>

        {/* Group List (Mockup) */}
        <div className="grid gap-4">
          {['Trip to Goa', 'Flatmates', 'Dinner Party'].map((group) => (
            <div key={group} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center hover:bg-gray-50 cursor-pointer transition">
              <span className="font-medium text-gray-800">{group}</span>
              <span className="text-teal-600 font-semibold text-sm">View Details →</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
