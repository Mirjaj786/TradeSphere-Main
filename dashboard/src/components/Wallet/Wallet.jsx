import React, { useState } from "react";
import useWallet from "../../hooks/useWallet";
import WalletCard from "./WalletCard";
import TransactionTable from "./TransactionTable";
import AddFundsModal from "./AddFundsModal";
import WithdrawModal from "./WithdrawModal";
import "../../styles/wallet.css";

const Wallet = () => {
  const { balance, transactions, loading, isSubmitting, addFunds, withdrawFunds } =
    useWallet();

  // Unified modal state: null | "add" | "withdraw"
  const [activeModal, setActiveModal] = useState(null);

  const openAddModal = () => setActiveModal("add");
  const openWithdrawModal = () => setActiveModal("withdraw");
  const closeModal = () => setActiveModal(null);

  if (loading) {
    return (
      <div className="orders text-center p-5">
        <div className="spinner-border text-primary me-2" role="status"></div>
        <span className="text-muted fw-semibold">
          Loading wallet & funds details...
        </span>
      </div>
    );
  }

  return (
    <div className="wallet-page container-fluid py-4 px-2 px-md-4">
      {/* Wallet Balance Header Card */}
      <WalletCard
        balance={balance}
        onOpenAddModal={openAddModal}
        onOpenWithdrawModal={openWithdrawModal}
        isSubmitting={isSubmitting}
      />

      {/* Transaction History Table */}
      <TransactionTable transactions={transactions} />

      {/* Deposit Funds Modal */}
      {activeModal === "add" && (
        <AddFundsModal
          onClose={closeModal}
          onSubmit={addFunds}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Withdraw Funds Modal */}
      {activeModal === "withdraw" && (
        <WithdrawModal
          balance={balance}
          onClose={closeModal}
          onSubmit={withdrawFunds}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
};

export default React.memo(Wallet);
