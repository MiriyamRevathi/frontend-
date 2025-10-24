import { useEffect, useState } from "react";
import { fetchAccounts, fetchTransactions } from "../api";

function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const getData = async () => {
      try {
        const accRes = await fetchAccounts();
        setAccounts(accRes.data);
        const trxRes = await fetchTransactions();
        setTransactions(trxRes.data);
      } catch (err) {
        console.error("Error fetching data", err);
      }
    };
    getData();
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>
      <div>
        <h3>Accounts</h3>
        {accounts.map(acc => (
          <div key={acc._id}>{acc.name} - ${acc.balance}</div>
        ))}
      </div>
      <div>
        <h3>Transactions</h3>
        {transactions.map(trx => (
          <div key={trx._id}>{trx.date} | {trx.merchant} | ${trx.amount}</div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
