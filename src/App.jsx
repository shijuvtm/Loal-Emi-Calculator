import React, { useState, useMemo } from 'react';

export default function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [tenureType, setTenureType] = useState('years');

  const errors = useMemo(() => {
    const errs = {};
    const numAmount = Number(amount);
    const numRate = Number(rate);
    const numTenure = Number(tenure);

    if (!amount || isNaN(numAmount) || numAmount < 1000 || numAmount > 100000000) {
      errs.amount = 'Enter a valid amount between ₹1,000 and ₹10 Cr';
    }
    if (!rate || isNaN(numRate) || numRate <= 0 || numRate > 50) {
      errs.rate = 'Enter a valid interest rate between 0.1% and 50%';
    }
    if (!tenure || isNaN(numTenure) || numTenure <= 0) {
      errs.tenure = 'Tenure must be greater than 0';
    } else if (tenureType === 'years' && numTenure > 40) {
      errs.tenure = 'Maximum tenure is 40 years';
    } else if (tenureType === 'months' && numTenure > 480) {
      errs.tenure = 'Maximum tenure is 480 months';
    }

    return errs;
  }, [amount, rate, tenure, tenureType]);

  const results = useMemo(() => {
    if (Object.keys(errors).length > 0) {
      return { emi: 0, totalInterest: 0, totalPayment: 0 };
    }

    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = tenureType === 'years' ? Number(tenure) * 12 : Number(tenure);

    const emiValue =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayable = emiValue * months;
    const interestPayable = totalPayable - principal;

    return {
      emi: Math.round(emiValue),
      totalInterest: Math.round(interestPayable),
      totalPayment: Math.round(totalPayable),
    };
  }, [amount, rate, tenure, tenureType, errors]);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleReset = () => {
    setAmount('500000');
    setRate('8.5');
    setTenure('5');
    setTenureType('years');
  };

  const principalPercentage =
    results.totalPayment > 0
      ? Math.round((Number(amount) / results.totalPayment) * 100)
      : 0;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200">
        <div className="bg-indigo-600 px-6 py-5 text-white flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight">Loan EMI Calculator</h1>
            <p className="text-indigo-100 text-sm mt-0.5">
              Plan your monthly repayments and interest breakdown
            </p>
          </div>
          <button
            onClick={handleReset}
            className="text-xs bg-indigo-500 hover:bg-indigo-400 text-white font-medium px-3 py-1.5 rounded-lg transition"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8">
          <div className="md:col-span-7 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Loan Amount (₹)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 500000"
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-medium focus:outline-none focus:ring-2 transition ${
                  errors.amount
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              {errors.amount && (
                <p className="text-red-500 text-xs mt-1 font-medium">{errors.amount}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Annual Interest Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                placeholder="e.g. 8.5"
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-medium focus:outline-none focus:ring-2 transition ${
                  errors.rate
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              {errors.rate && (
                <p className="text-red-500 text-xs mt-1 font-medium">{errors.rate}</p>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-sm font-semibold text-slate-700">
                  Loan Tenure
                </label>
                <div className="inline-flex rounded-lg bg-slate-100 p-0.5 border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setTenureType('years')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition ${
                      tenureType === 'years'
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Years
                  </button>
                  <button
                    type="button"
                    onClick={() => setTenureType('months')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition ${
                      tenureType === 'months'
                        ? 'bg-white text-indigo-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Months
                  </button>
                </div>
              </div>
              <input
                type="number"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                placeholder={tenureType === 'years' ? 'e.g. 5' : 'e.g. 60'}
                className={`w-full px-4 py-2.5 rounded-lg border text-slate-900 font-medium focus:outline-none focus:ring-2 transition ${
                  errors.tenure
                    ? 'border-red-400 focus:ring-red-200'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
                }`}
              />
              {errors.tenure && (
                <p className="text-red-500 text-xs mt-1 font-medium">{errors.tenure}</p>
              )}
            </div>
          </div>

          <div className="md:col-span-5 bg-slate-50 rounded-xl p-6 border border-slate-200 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Monthly EMI
              </p>
              <p className="text-3xl font-extrabold text-indigo-600 mt-1">
                {formatCurrency(results.emi)}
              </p>

              <div className="mt-6 space-y-3 border-t border-slate-200 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Principal Amount</span>
                  <span className="font-semibold text-slate-800">
                    {Object.keys(errors).length === 0 ? formatCurrency(Number(amount)) : '₹0'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Total Interest</span>
                  <span className="font-semibold text-amber-600">
                    {formatCurrency(results.totalInterest)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3">
                  <span className="font-semibold text-slate-700">Total Payable</span>
                  <span className="font-bold text-slate-900">
                    {formatCurrency(results.totalPayment)}
                  </span>
                </div>
              </div>
            </div>

            {results.totalPayment > 0 && (
              <div className="mt-6">
                <div className="flex justify-between text-xs font-medium text-slate-500 mb-1.5">
                  <span>Principal ({principalPercentage}%)</span>
                  <span>Interest ({100 - principalPercentage}%)</span>
                </div>
                <div className="w-full h-2.5 bg-amber-400 rounded-full overflow-hidden flex">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${principalPercentage}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
