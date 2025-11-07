import React, { useEffect, useState } from "react";
import axios from "axios";
import { Breadcrumb, Button, Row, Col, Alert, Spinner } from "react-bootstrap";
import ScheduleTable from "../components/ScheduleTable";
import ScheduleModal from "../components/ScheduleModal";

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🎨 Styles
  const pageStyle = {
    padding: "50px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ff0000, #000000)",
    fontFamily: "'Comic Sans MS', 'Chalkboard SE', 'Arial', sans-serif",
    color: "#fff",
    textAlign: "center",
  };

  const headerStyle = {
    fontSize: "3rem",
    fontWeight: "900",
    color: "#ff0000",
    textShadow: "2px 2px 4px #000000",
    marginBottom: "10px",
  };

  const cardStyle = {
    backgroundColor: "#1a1a1a",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.6)",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  // 🟢 Fetch schedules
  const fetchSchedules = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:3005/api/schedule");
      setSchedules(res.data || []);
    } catch (err) {
      console.error("Error fetching schedules:", err);
      // ❌ Removed: setError("Failed to load schedules.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedules();
  }, []);

  
  const handleSave = async (schedule) => {
    setLoading(true);
    try {
      if (schedule._id) {
        const res = await axios.put(
          `http://localhost:3005/api/schedule/${schedule._id}`,
          schedule
        );
        setSchedules((prev) =>
          prev.map((s) => (s._id === schedule._id ? res.data : s))
        );
      } else {
        const res = await axios.post("http://localhost:3005/api/schedule/new", schedule);
        setSchedules((prev) => [...prev, res.data]); 
      }
      handleClose();
    } catch (err) {
      console.error("Error saving schedule:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Delete schedule
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this schedule?")) return;
    setLoading(true);
    try {
      await axios.delete(`http://localhost:3005/api/schedule/${id}`);
      setSchedules((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error("Error deleting schedule:", err);
      setError("Failed to delete schedule.");
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Modal Controls
  const handleShow = () => setShow(true);
  const handleClose = () => {
    setShow(false);
    setSelectedSchedule(null);
  };
  const handleEdit = (schedule) => {
    setSelectedSchedule(schedule);
    setShow(true);
  };

  return (
    <div style={pageStyle}>
      <Breadcrumb>
        <Breadcrumb.Item href="/home">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Schedule</Breadcrumb.Item>
      </Breadcrumb>

      <h1 style={headerStyle}>Schedule Management</h1>

      <div style={cardStyle}>
        {/* Only show delete errors now */}
        {error && <Alert variant="danger">{error}</Alert>}

        {loading && <Spinner animation="border" className="d-block mx-auto mb-3" />}

        <Row>
          <Col md={{ span: 4, offset: 8 }}>
            <div className="d-grid mb-3">
              <Button variant="success" onClick={handleShow} disabled={loading}>
                + Add Schedule
              </Button>
            </div>
          </Col>
        </Row>

        <ScheduleTable
          data={schedules}
          onEdit={handleEdit}
          onDelete={handleDelete}
          loading={loading}
        />

        <ScheduleModal
          show={show}
          handleClose={handleClose}
          handleSave={handleSave}
          selectedSchedule={selectedSchedule}
          loading={loading}
        />
      </div>
    </div>
  );
};

export default Schedule;
