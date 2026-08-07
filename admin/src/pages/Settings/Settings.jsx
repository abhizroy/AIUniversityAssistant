import { useEffect, useState } from "react";
import { Search, Plus, Edit2, Trash2, ShieldCheck } from "lucide-react";

import AdminModal from "../../components/AdminModal/AdminModal";

import {
  getAdmins,
  addAdmin,
  updateAdmin,
  deleteAdmin,
} from "../../services/adminService";

import "./Settings.css";

function Settings() {
  const [admins, setAdmins] = useState([]);

  const [filteredAdmins, setFilteredAdmins] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedAdmin, setSelectedAdmin] = useState(null);

  const [openModal, setOpenModal] = useState(false);

  // ==========================================
  // Load Admins
  // ==========================================

  const loadAdmins = async () => {
    try {
      const data = await getAdmins();

      setAdmins(data);

      setFilteredAdmins(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  // ==========================================
  // Search
  // ==========================================

  const handleSearch = (value) => {
    setSearch(value);

    const filtered = admins.filter(
      (admin) =>
        admin.name.toLowerCase().includes(value.toLowerCase()) ||
        admin.email.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredAdmins(filtered);
  };

  // ==========================================
  // Add Admin
  // ==========================================

  const handleAdd = () => {
    setSelectedAdmin(null);

    setOpenModal(true);
  };

  // ==========================================
  // Update Admin
  // ==========================================

  const handleUpdate = (admin) => {

    if (admin.protected) {

      alert("Super Admin cannot be modified.");

      return;

    }

    setSelectedAdmin(admin);

    setOpenModal(true);

  };

  // ==========================================
  // Delete Admin
  // ==========================================

  const handleDelete = async (admin) => {

    if (admin.protected) {

      alert("Super Admin cannot be deleted.");

      return;

    }

    if (!window.confirm("Delete this administrator?")) return;

    try {

      await deleteAdmin(admin.id);

      loadAdmins();

    } catch (error) {

      console.log(error);

      alert("Unable to delete admin.");

    }

  };

  // ==========================================
  // Save Admin
  // ==========================================

  const saveAdmin = async (data) => {

    try {

      if (selectedAdmin) {

        await updateAdmin(selectedAdmin.id, data);

      } else {

        await addAdmin(data);

      }

      setOpenModal(false);

      loadAdmins();

    } catch (error) {

      console.log(error);

      alert("Unable to save admin.");

    }

  };

  return (
    <div className="settings-page">

      <div className="settings-header">

        <div>

          <h1>Admin Settings</h1>

          <p>Manage administrator accounts.</p>

        </div>

        <button className="add-btn" onClick={handleAdd}>

          <Plus size={18} />

          Add Admin

        </button>

      </div>

      <div className="toolbar">

        <div className="search-box">

          <Search size={18} />

          <input
            placeholder="Search Admin..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
          />

        </div>

      </div>

      <div className="settings-table">

        <table>

          <thead>

            <tr>

              <th>Name</th>

              <th>Email</th>

              <th>Role</th>

              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {filteredAdmins.map((admin) => (

              <tr key={admin.id}>

                <td>{admin.name}</td>

                <td>{admin.email}</td>

                <td>

                  <span className="role-badge">

                    <ShieldCheck size={16} />

                    {admin.protected ? "Super Admin" : "Admin"}

                  </span>

                </td>

                <td>

                  <div className="action-buttons">

                    {!admin.protected && (
                      <>
                        <button
                          className="update-btn"
                          onClick={() => handleUpdate(admin)}
                        >
                          <Edit2 size={17} />
                          Update
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(admin)}
                        >
                          <Trash2 size={17} />
                          Delete
                        </button>
                      </>
                    )}

                    {admin.protected && (
                      <span
                        style={{
                          color: "#16a34a",
                          fontWeight: "600",
                        }}
                      >
                        Protected
                      </span>
                    )}

                  </div>

                </td>

              </tr>

            ))}

            {filteredAdmins.length === 0 && (

              <tr>

                <td colSpan="4" style={{ textAlign: "center" }}>

                  No Admins Found

                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

      <AdminModal
        open={openModal}
        admin={selectedAdmin}
        onClose={() => setOpenModal(false)}
        onSave={saveAdmin}
      />

    </div>
  );
}

export default Settings;