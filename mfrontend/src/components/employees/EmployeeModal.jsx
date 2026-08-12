import { useEffect, useState } from "react";
import { Plus, Save, UserRound } from "lucide-react";
import Modal from "../ui/Modal";

const empty = { name: "", email: "", role: "", department: "" };

export default function EmployeeModal({ open, employee, saving, onClose, onSubmit }) {
  const [form, setForm] = useState(empty);

  useEffect(() => {
    setForm(employee ? {
      name: employee.name || "",
      email: employee.email || "",
      role: employee.role || "",
      department: employee.department || "",
    } : empty);
  }, [employee, open]);

  const change = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
  };

  const editing = Boolean(employee);

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={editing ? "Edit employee" : "Add employee"}
      subtitle={editing ? "Update the employee record." : "Create a new TNS employee profile."}
    >
      <form onSubmit={submit} className="form-body">
        <div className="modal-avatar">
          <UserRound size={21} />
        </div>

        <div className="form-grid">
          <Field label="Full name" name="name" value={form.name} onChange={change} placeholder="John Doe" />
          <Field label="Email address" name="email" type="email" value={form.email} onChange={change} placeholder="john@tns.com" />
          <Field label="Job role" name="role" value={form.role} onChange={change} placeholder="Software Engineer" />
          <Field label="Department" name="department" value={form.department} onChange={change} placeholder="Engineering" />
        </div>

        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="button primary" disabled={saving}>
            {saving ? <span className="spinner small" /> : editing ? <Save size={16} /> : <Plus size={16} />}
            {saving ? "Saving..." : editing ? "Save changes" : "Add employee"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input required {...props} />
    </label>
  );
}
