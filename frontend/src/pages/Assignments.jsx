import { useEffect, useState } from "react";
import api from "../api/axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClipboardList, faCheck } from "@fortawesome/free-solid-svg-icons";

const Assignments = () => {
  const [assets, setAssets] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ assetId: "", assignedTo: "", quantity: 1, type: "assigned" });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const [assetsRes, assignmentsRes] = await Promise.all([api.get("/assets"), api.get("/assignments")]);
      setAssets(assetsRes.data);
      setAssignments(assignmentsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load assignments.");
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
      await api.post("/assignments", { ...form, quantity: Number(form.quantity) });
      setForm({ assetId: "", assignedTo: "", quantity: 1, type: "assigned" });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Assignment operation failed.");
    }
  };

  if (loading) return <p>Loading assignments...</p>;

  return (
    <section className="page">
      <h2><FontAwesomeIcon icon={faClipboardList} className="fa-icon" />Assignments</h2>
      <p className="muted">Issue assets to units/personnel and log operational expenditure.</p>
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
        <input placeholder="Assigned To" value={form.assignedTo} onChange={(e) => setForm((f) => ({ ...f, assignedTo: e.target.value }))} required />
        <input type="number" min="1" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} required />
        <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
          <option value="assigned">Assigned</option>
          <option value="expended">Expended</option>
        </select>
        <button><FontAwesomeIcon icon={faCheck} className="fa-icon" />Submit</button>
      </form>

      <div className="card">
        <h3>Assignment/Expenditure Log</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Asset</th><th>Assigned To</th><th>Qty</th><th>Type</th><th>Date</th></tr>
            </thead>
            <tbody>
              {assignments.map((record) => (
                <tr key={record._id}>
                  <td>{record.assetId?.assetName || "N/A"}</td>
                  <td>{record.assignedTo}</td>
                  <td>{record.quantity}</td>
                  <td>{record.type}</td>
                  <td>{new Date(record.date).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Assignments;
