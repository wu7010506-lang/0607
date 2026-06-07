import React, { useState } from 'react';

export default function DebtCalculator() {
  const [totalDebt, setTotalDebt] = useState(50000);
  const [currentInterest, setCurrentInterest] = useState(18);
  const [newInterest, setNewInterest] = useState(8);
  const [monthlyPayment, setMonthlyPayment] = useState(1000);

  const calculateSavings = () => {
    const currentMonthlyInterest = (totalDebt * (currentInterest / 100)) / 12;
    const newMonthlyInterest = (totalDebt * (newInterest / 100)) / 12;
    const monthlySavings = currentMonthlyInterest - newMonthlyInterest;
    return monthlySavings.toFixed(2);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-bold mb-4">債務整合省錢計算器</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium">總債務金額 ($)</label>
          <input type="number" value={totalDebt} onChange={(e) => setTotalDebt(Number(e.target.value))} className="w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">目前年利率 (%)</label>
          <input type="number" value={currentInterest} onChange={(e) => setCurrentInterest(Number(e.target.value))} className="w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm font-medium">整合後目標年利率 (%)</label>
          <input type="number" value={newInterest} onChange={(e) => setNewInterest(Number(e.target.value))} className="w-full border rounded p-2" />
        </div>
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-lg font-bold">每月預估省下: ${calculateSavings()}</p>
        </div>
      </div>
    </div>
  );
}
