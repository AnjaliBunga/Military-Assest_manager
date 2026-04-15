import { useEffect, useMemo, useState } from "react";
import api from "../api/axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartLine, faBoxesStacked, faRightLeft, faClipboardCheck, faEye, faXmark, faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [assets, setAssets] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [filters, setFilters] = useState({ base: "", category: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAsset, setSelectedAsset] = useState(null);

  const loadDashboard = async () => {
    setLoading(true);
    setError("");
    try {
      const [assetsRes, transfersRes, assignmentsRes] = await Promise.all([
        api.get("/assets"),
        api.get("/transfers"),
        api.get("/assignments"),
      ]);
      setAssets(assetsRes.data);
      setTransfers(transfersRes.data);
      setAssignments(assignmentsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const deleteAsset = async (assetId) => {
    const confirmed = window.confirm("Delete this asset?");
    if (!confirmed) return;

    setError("");
    try {
      await api.delete(`/assets/${assetId}`);
      await loadDashboard();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete asset.");
    }
  };

  const filteredAssets = useMemo(
    () =>
      assets.filter(
        (asset) =>
          (!filters.base || asset.base === filters.base) &&
          (!filters.category || asset.category === filters.category)
      ),
    [assets, filters]
  );

  const totalAssets = filteredAssets.reduce((sum, a) => sum + a.quantity, 0);
  const movementByAssetId = useMemo(() => {
    const map = new Map();
    transfers.forEach((t) => map.set(String(t.assetId?._id || t.assetId), (map.get(String(t.assetId?._id || t.assetId)) || 0) + t.quantity));
    assignments.forEach((a) => map.set(String(a.assetId?._id || a.assetId), (map.get(String(a.assetId?._id || a.assetId)) || 0) - a.quantity));
    return map;
  }, [transfers, assignments]);

  const uniqueBases = [...new Set(assets.map((a) => a.base))];

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section className="page">
      <h2><FontAwesomeIcon icon={faChartLine} className="fa-icon" />Dashboard</h2>
      <p className="muted">Track stock levels, movement, and distribution across all bases.</p>
      <div className="card filters">
        <select value={filters.base} onChange={(e) => setFilters((f) => ({ ...f, base: e.target.value }))}>
          <option value="">All Bases</option>
          {uniqueBases.map((base) => (
            <option key={base} value={base}>
              {base}
            </option>
          ))}
        </select>
        <select value={filters.category} onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}>
          <option value="">All Categories</option>
          <option value="Vehicle">Vehicle</option>
          <option value="Weapon">Weapon</option>
          <option value="Ammo">Ammo</option>
        </select>
      </div>

      <div className="stats">
        <div className="card"><h3><FontAwesomeIcon icon={faBoxesStacked} className="fa-icon" />Total Asset Units</h3><p>{totalAssets}</p></div>
        <div className="card"><h3><FontAwesomeIcon icon={faRightLeft} className="fa-icon" />Total Transfers</h3><p>{transfers.length}</p></div>
        <div className="card"><h3><FontAwesomeIcon icon={faClipboardCheck} className="fa-icon" />Total Assignments/Expenditure</h3><p>{assignments.length}</p></div>
      </div>

      <div className="card">
        <h3>Assets Overview</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Category</th><th>Base</th><th>Quantity</th><th>Net Movement</th><th>Details</th>{user?.role === "Admin" && <th>Delete</th>}
              </tr>
            </thead>
            <tbody>
              {filteredAssets.map((asset) => (
                <tr key={asset._id}>
                  <td>{asset.assetName}</td>
                  <td>{asset.category}</td>
                  <td>{asset.base}</td>
                  <td>{asset.quantity}</td>
                  <td>{movementByAssetId.get(asset._id) || 0}</td>
                  <td><button onClick={() => setSelectedAsset(asset)}><FontAwesomeIcon icon={faEye} className="fa-icon" />View</button></td>
                  {user?.role === "Admin" && (
                    <td>
                      <button className="danger-btn" onClick={() => deleteAsset(asset._id)}>
                        <FontAwesomeIcon icon={faTrashCan} className="fa-icon" />
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedAsset && (
        <div className="modal-backdrop" onClick={() => setSelectedAsset(null)}>
          <div className="modal card" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedAsset.assetName} Movement Details</h3>
            <p>Category: {selectedAsset.category}</p>
            <p>Base: {selectedAsset.base}</p>
            <p>Current Quantity: {selectedAsset.quantity}</p>
            <p>Net Movement: {movementByAssetId.get(selectedAsset._id) || 0}</p>
            <button onClick={() => setSelectedAsset(null)}><FontAwesomeIcon icon={faXmark} className="fa-icon" />Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Dashboard;
