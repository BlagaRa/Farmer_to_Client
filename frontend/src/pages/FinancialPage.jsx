import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";


function FinancialPage({ user }) {
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  // State pentru sume
  const [amountToAdd, setAmountToAdd] = useState("");
  const [amountToWithdraw, setAmountToWithdraw] = useState("");
  const handleDeposit = async (e) => {
    e.preventDefault();
    try {
        
        await axios.put("http://localhost:3000/api/money/adauga",{
            amount:amountToAdd*100
        },{withCredentials:true})
        toast.success("You added money with success");
        window.location.reload();
    } catch (error) {
        toast.error(error.message)
    }

    
  };

  const handleWithdraw = async(e) => {
    e.preventDefault();
    try {
        
        await axios.put("http://localhost:3000/api/money/scoate",{
            amount:amountToAdd*100
        },{withCredentials:true})
        toast.success("You widraw money with success");
        window.location.reload();

    } catch (error) {
        toast.error(error.message)
    }
  };

  return (
    <div className="w-full min-h-screen p-8 flex flex-col items-center">
      {/* Card de sus */}
      <div className="mt-20 w-full max-w-3xl bg-white border border-gray-300 rounded-2xl shadow-md p-6 flex items-center gap-6">
        <img
          src={
            user?.avatarImage ||
            "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
          }
          alt="User Avatar"
          className="w-20 h-20 rounded-full border border-gray-300"
        />
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold text-gray-800">
            {user.firstName} {user.lastName}
          </h2>
          <p className="text-gray-500"> {user.email}</p>

          <p className="text-gray-500">Role: {user.role}</p>
          <p className="text-lg font-semibold text-[#00ADB5] mt-1">
            Balance: {(user?.amountOfMoney / 100).toFixed(2) || 0} RON
          </p>
        </div>
      </div>

      {/* Detalii */}
      <div className="w-full max-w-3xl mt-6 bg-white border border-gray-300 rounded-2xl shadow-sm p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">
          How Payments Work
        </h3>
        <p className="text-gray-600 leading-relaxed">
          Here you can manage your account balance. You can add money securely
          through your bank account or withdraw funds anytime. All transactions
          are processed with bank-level security.
        </p>
      </div>

      {/* Butoane */}
      <div className="w-full max-w-3xl mt-6 flex gap-4">
        <button
          onClick={() => {
            setShowAddMoney(!showAddMoney);
            setShowWithdraw(false);
          }}
          className="flex-1 bg-[#00ADB5] text-white py-3 rounded-xl hover:bg-[#008B8F] transition font-semibold"
        >
          Add Money
        </button>
        <button
          onClick={() => {
            setShowWithdraw(!showWithdraw);
            setShowAddMoney(false);
          }}
          className="flex-1 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition font-semibold"
        >
          Withdraw
        </button>
      </div>

      {/* Formular Add Money */}
      {showAddMoney && (
        <div className="w-full max-w-3xl mt-4 bg-white border border-gray-300 rounded-2xl shadow-sm p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Add Money</h4>
          <form className="flex flex-col gap-4" onSubmit={handleDeposit}>
            <input
            required
              type="text"
              placeholder="Account Holder Name"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
            <input
            required
              type="text"
              placeholder="Account Number / IBAN"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
            <input
            required
              type="text"
              placeholder="Bank Name"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
            <input
            required
              type="number"
              placeholder="Amount to Add (RON)"
              value={amountToAdd}
              onChange={(e) => setAmountToAdd(e.target.value)}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00ADB5]"
            />
            <button
              type="submit"
              className="bg-[#00ADB5] text-white py-3 rounded-xl hover:bg-[#008B8F] transition font-semibold"
            >
              Confirm Deposit
            </button>
          </form>
        </div>
      )}

      {/* Formular Withdraw */}
      {showWithdraw && (
        <div className="w-full max-w-3xl mt-4 bg-white border border-gray-300 rounded-2xl shadow-sm p-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-3">Withdraw</h4>
          <form className="flex flex-col gap-4" onSubmit={handleWithdraw}>
            <input
            required
              type="text"
              placeholder="Account Holder Name"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
            required
              type="text"
              placeholder="Account Number / IBAN"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
            required
              type="text"
              placeholder="Bank Name"
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <input
            required
              type="number"
              placeholder="Amount to Withdraw (RON)"
              value={amountToWithdraw}
              onChange={(e) => setAmountToWithdraw(e.target.value)}
              className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            />
            <button
              type="submit"
              className="bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition font-semibold"
            >
              Confirm Withdrawal
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default FinancialPage;
