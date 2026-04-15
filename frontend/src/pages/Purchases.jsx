import { useEffect, useState } from "react";
import api from "../api/axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus, faFloppyDisk, faTrashCan } from "@fortawesome/free-solid-svg-icons";

const Purchases = () => {
  const [form, setForm] = useState({ assetName: "", category: "Vehicle", quantity: 1, base: "" });
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [assetsLoading, setAssetsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadAssets = async () => {
    try {
      const { data } = await api.get("/assets");
      setAssets(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch assets.");
    } finally {
      setAssetsLoading(false);
    }
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");
    try {
      await api.post("/assets", { ...form, quantity: Number(form.quantity) });
      setMessage("Asset added successfully.");
      setForm({ assetName: "", category: "Vehicle", quantity: 1, base: "" });
      await loadAssets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to add asset.");
    } finally {
      setLoading(false);
    }
  };

  const deleteAsset = async (assetId) => {
    const confirmed = window.confirm("Delete this asset record?");
    if (!confirmed) return;

    setError("");
    setMessage("");
    try {
      await api.delete(`/assets/${assetId}`);
      setMessage("Asset deleted successfully.");
      await loadAssets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete asset.");
    }
  };

  return (
    <section className="page">
      <h2><FontAwesomeIcon icon={faCartPlus} className="fa-icon" />Purchases</h2>
      <p className="muted">Admin-only: create new asset inventory records.</p>
      <form className="card form-grid" onSubmit={submit}>
        {message && <p className="success">{message}</p>}
        {error && <p className="error">{error}</p>}
        <input placeholder="Asset Name" value={form.assetName} onChange={(e) => setForm((f) => ({ ...f, assetName: e.target.value }))} required />
        <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammo">Ammo</option>
        </select>
        <input type="number" min="1" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))} required />
        <input placeholder="Base" value={form.base} onChange={(e) => setForm((f) => ({ ...f, base: e.target.value }))} required />
        <button disabled={loading}>
          {loading ? "Saving..." : <><FontAwesomeIcon icon={faFloppyDisk} className="fa-icon" />Add Asset</>}
        </button>
      </form>

      <div className="card">
        <h3>Purchased Assets</h3>
        {assetsLoading ? (
          <p className="muted">Loading assets...</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Base</th>
                  <th>Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <tr key={asset._id}>
                    <td>{asset.assetName}</td>
                    <td>{asset.category}</td>
                    <td>{asset.base}</td>
                    <td>{asset.quantity}</td>
                    <td>
                      <button className="danger-btn" onClick={() => deleteAsset(asset._id)}>
                        <FontAwesomeIcon icon={faTrashCan} className="fa-icon" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default Purchases;
