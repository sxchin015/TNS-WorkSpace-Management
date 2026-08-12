import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

import Sidebar from "./components/layout/Sidebar";
import Topbar from "./components/layout/Topbar";
import Toast from "./components/ui/Toast";
import Modal from "./components/ui/Modal";
import EmployeeModal from "./components/employees/EmployeeModal";
import EmployeeDetails from "./components/employees/EmployeeDetails";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import { useEmployees } from "./hooks/useEmployees";

function App() {
  const {
    employees,
    loading,
    error,
    createEmployee,
    updateEmployee,
    deleteEmployee,
  } = useEmployees();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState({ type: null, employee: null });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirming, setConfirming] = useState(null);

  const notify = (type, message) => {
    setToast({ type, message });
    window.setTimeout(() => setToast(null), 3500);
  };

  const openAdd = () => setModal({ type: "add", employee: null });
  const openEdit = (employee) => setModal({ type: "edit", employee });
  const openView = (employee) => setModal({ type: "view", employee });
  const closeModal = () => setModal({ type: null, employee: null });

  const saveEmployee = async (form) => {
    try {
      setSaving(true);
      if (modal.type === "edit") {
        await updateEmployee(modal.employee._id, form);
        notify("success", `${form.name} was updated successfully.`);
      } else {
        await createEmployee(form);
        notify("success", `${form.name} was added to TNS Workforce.`);
      }
      closeModal();
    } catch (err) {
      notify("error", err.response?.data?.error || "Unable to save employee.");
    } finally {
      setSaving(false);
    }
  };

  const requestDelete = (employee) => setConfirming(employee);

  const confirmDelete = async () => {
    if (!confirming) return;
    try {
      await deleteEmployee(confirming._id);
      notify("success", `${confirming.name} was removed from the directory.`);
      setConfirming(null);
    } catch (err) {
      notify("error", err.response?.data?.error || "Unable to delete employee.");
    }
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar onNavigate={() => setMobileOpen(false)} />

        {mobileOpen && (
          <>
            <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />
            <div className="mobile-sidebar">
              <button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={20} /></button>
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </div>
          </>
        )}

        <div className="app-main">
          <Topbar onMenu={() => setMobileOpen(true)} search={search} onSearch={setSearch} />

          {error && (
            <div className="api-banner">
              <span>{error}</span>
              <small>Start the backend with <code>npm run dev</code> inside <b>mbackend</b>.</small>
            </div>
          )}

          <Routes>
            <Route path="/" element={<Dashboard employees={employees} onAdd={openAdd} />} />
            <Route
              path="/employees"
              element={
                <Employees
                  employees={employees}
                  loading={loading}
                  onAdd={openAdd}
                  onEdit={openEdit}
                  onDelete={requestDelete}
                  onView={openView}
                  globalSearch={search}
                />
              }
            />
            <Route path="/departments" element={<Departments employees={employees} />} />
            <Route path="/analytics" element={<Analytics employees={employees} />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>

        <EmployeeModal
          open={modal.type === "add" || modal.type === "edit"}
          employee={modal.employee}
          saving={saving}
          onClose={closeModal}
          onSubmit={saveEmployee}
        />

        <EmployeeDetails
          employee={modal.type === "view" ? modal.employee : null}
          onClose={closeModal}
          onEdit={openEdit}
          onDelete={requestDelete}
        />

        <Modal
          open={Boolean(confirming)}
          onClose={() => setConfirming(null)}
          title="Delete employee?"
          subtitle="This action cannot be undone."
        >
          <div className="confirm-body">
            <div className="warning-icon"><TrashIcon /></div>
            <p>You are about to permanently remove <strong>{confirming?.name}</strong> from the TNS Workforce directory.</p>
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setConfirming(null)}>Cancel</button>
              <button className="button danger" onClick={confirmDelete}>Delete employee</button>
            </div>
          </div>
        </Modal>

        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    </BrowserRouter>
  );
}

function TrashIcon() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v5M14 11v5"/></svg>;
}

export default App;
