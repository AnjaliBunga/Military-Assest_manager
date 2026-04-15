import { useEffect, useState } from "react";
import api from "../api/axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRightLeft, faPaperPlane, faTrashCan } from "@fortawesome/free-solid-svg-icons";

const Transfers = () => {
  const [assets, setAssets] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ assetId: "", fromBase: "", toBase: "", quantity: 1 });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const [assetsRes, transfersRes] = await Promise.all([api.get("/assets"), api.get("/transfers")]);
      setAssets(assetsRes.data);
      setTransfers(transfersRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load transfers.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/transfers", { ...form, quantity: Number(form.quantity) });
      setForm({ assetId: "", fromBase: "", toBase: "", quantity: 1 });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Transfer failed.");
    }
  };

  const deleteTransfer = async (transferId) => {
    const confirmed = window.confirm("Delete this transfer and rollback quantities?");
    if (!confirmed) return;

    setError("");
    try {
      await api.delete(`/transfers/${transferId}`);
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete transfer.");
    }
  };

  if (loading) return <p>Loading transfers...</p>;

  return (
    <section className="page">
      <h2><FontAwesomeIcon icon={faRightLeft} className="fa-icon" />Transfers</h2>
      <p className="muted">Move approved quantities between military bases with traceability.</p>
      {error && <p className="error">{error}</p>}
      <form className="card form-grid" onSubmit={submit}>
        <select value={form.assetId} onChange={(e) => setForm((f) => ({ ...f, assetId: e.target.value }))} required>
          <option value="">Select Asset</option>
          {assets.map((asset) => (
            <option key={asset._id} value={asset._id}>
              {asset.assetName} ({asset.base}) - {asset.quantity}
            </option>
          ))}
        </select>
        <input placeholder="From Base" value={form.fromBase} onChange={(e) => setForm((f) => ({ ...f, fromBase: e.target.value }))} required />
        <input placeholder="To Base" value={form.toBase} onChange={(e) => setForm((f) => ({ ...f, toBase: e.target.value }))} required />
        <input type="number" min="1" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} required />
        <button><FontAwesomeIcon icon={faPaperPlane} className="fa-icon" />Transfer Asset</button>
      </form>

      <div className="card">
        <h3>Transfer Log</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Asset</th><th>From</th><th>To</th><th>Qty</th><th>Date</th><th>Action</th></tr>
            </thead>
            <tbody>
              {transfers.map((transfer) => (
                <tr key={transfer._id}>
                  <td>{transfer.assetId?.assetName || "N/A"}</td>
                  <td>{transfer.fromBase}</td>
                  <td>{transfer.toBase}</td>
                  <td>{transfer.quantity}</td>
                  <td>{new Date(transfer.date).toLocaleString()}</td>
                  <td>
                    <button className="danger-btn" onClick={() => deleteTransfer(transfer._id)}>
                      <FontAwesomeIcon icon={faTrashCan} className="fa-icon" />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Transfers;
