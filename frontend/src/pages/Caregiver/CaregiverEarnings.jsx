
import { useState } from "react";
import {
  IndianRupee,
  Wallet,
  TrendingUp,
  Calendar,
  CheckCircle,
  Clock,
  Download,
} from "lucide-react";

function CaregiverEarnings() {
  const [period, setPeriod] = useState("All");

  const transactions = [
    {
      id: 1,
      client: "Ramesh Kumar",
      service: "Daily Elderly Care",
      date: "02 Dec 2026",
      amount: 1500,
      status: "Paid",
    },
    {
      id: 2,
      client: "Lakshmi Devi",
      service: "Medication Assistance",
      date: "28 Nov 2026",
      amount: 1000,
      status: "Paid",
    },
    {
      id: 3,
      client: "Suresh Rao",
      service: "Personal Care",
      date: "25 Nov 2026",
      amount: 1800,
      status: "Pending",
    },
    {
      id: 4,
      client: "Annapurna",
      service: "Daily Assistance",
      date: "20 Nov 2026",
      amount: 1200,
      status: "Paid",
    },
  ];

  const filteredTransactions =
    period === "All"
      ? transactions
      : transactions.filter((item) =>
          period === "Paid"
            ? item.status === "Paid"
            : item.status === "Pending"
        );

  const totalEarnings = transactions
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + item.amount, 0);

  const pendingAmount = transactions
    .filter((item) => item.status === "Pending")
    .reduce((sum, item) => sum + item.amount, 0);

  const downloadReport = () => {
    const rows = [
      ["Client", "Service", "Date", "Amount", "Status"],
      ...filteredTransactions.map((item) => [
        item.client,
        item.service,
        item.date,
        item.amount,
        item.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "caregiver-earnings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const cards = [
    {
      title: "Total Earnings",
      amount: totalEarnings,
      icon: Wallet,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Pending Payments",
      amount: pendingAmount,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Completed Jobs",
      amount: transactions.filter((item) => item.status === "Paid").length,
      icon: CheckCircle,
      color: "text-blue-600",
      bg: "bg-blue-50",
      suffix: "jobs",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F3EE] p-5 md:p-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-[#171A1F]">
              My Earnings
            </h1>
            <p className="mt-2 text-gray-600">
              Track your income and payment history.
            </p>
          </div>

          <button
            onClick={downloadReport}
            className="flex items-center gap-2 rounded-lg bg-[#087F8C] px-5 py-3 text-white hover:bg-[#066b76]"
          >
            <Download size={18} />
            Download Report
          </button>
        </div>

        <div className="mb-6 rounded-2xl bg-[#242A31] p-7 text-white">
          <div className="flex items-center gap-3 text-gray-300">
            <TrendingUp size={22} />
            <span>Paid Earnings</span>
          </div>

          <h2 className="mt-3 flex items-center text-4xl font-bold">
            <IndianRupee size={30} />
            {totalEarnings.toLocaleString("en-IN")}
          </h2>

          <p className="mt-2 text-sm text-gray-300">
            Based on the sample transactions shown below
          </p>
        </div>

        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-gray-500">{card.title}</p>
                  <div className={`rounded-xl p-3 ${card.bg}`}>
                    <Icon className={card.color} size={22} />
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#171A1F]">
                  {card.suffix
                    ? `${card.amount} ${card.suffix}`
                    : `₹${card.amount.toLocaleString("en-IN")}`}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-[#171A1F]">
                Transaction History
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View your recent payments.
              </p>
            </div>

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-[#087F8C]"
            >
              <option value="All">All Transactions</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left">
              <thead>
                <tr className="border-b bg-gray-50 text-sm text-gray-500">
                  <th className="p-4">Client</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.map((item) => (
                  <tr key={item.id} className="border-b last:border-0">
                    <td className="p-4 font-medium text-[#171A1F]">
                      {item.client}
                    </td>
                    <td className="p-4 text-gray-600">{item.service}</td>
                    <td className="p-4 text-gray-600">{item.date}</td>
                    <td className="p-4 font-semibold text-[#171A1F]">
                      ₹{item.amount.toLocaleString("en-IN")}
                    </td>
                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          item.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td
                      colSpan="5"
                      className="p-8 text-center text-gray-500"
                    >
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CaregiverEarnings;
