import { useCallback, useEffect, useState } from "react";
import { employeeService } from "../services/employeeService";

export function useEmployees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await employeeService.getAll();
      setEmployees(data);
    } catch (err) {
      setError(err.response?.data?.error || "Could not connect to the TNS Workforce API.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  const createEmployee = async (payload) => {
    const created = await employeeService.create(payload);
    setEmployees((current) => [created, ...current]);
    return created;
  };

  const updateEmployee = async (id, payload) => {
    const updated = await employeeService.update(id, payload);
    setEmployees((current) =>
      current.map((employee) => (employee._id === id ? updated : employee))
    );
    return updated;
  };

  const deleteEmployee = async (id) => {
    await employeeService.remove(id);
    setEmployees((current) => current.filter((employee) => employee._id !== id));
  };

  return {
    employees,
    loading,
    error,
    reload: loadEmployees,
    createEmployee,
    updateEmployee,
    deleteEmployee,
  };
}
