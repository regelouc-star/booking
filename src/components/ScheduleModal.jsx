import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";

const ScheduleModal = ({ show, handleClose, handleSave, selectedSchedule, loading }) => {
  const [formData, setFormData] = useState({
    Date: "",
    time: "",
    availability: "",
    assigntourguide: "",
  });
  const [formError, setFormError] = useState(null);

  useEffect(() => {
    if (selectedSchedule) {
      setFormData({
        _id: selectedSchedule._id,
        Date: selectedSchedule.Date || "",
        time: selectedSchedule.time || "",
        availability: selectedSchedule.availability || "",
        assigntourguide: selectedSchedule.assigntourguide || "",
      });
    } else {
      setFormData({
        Date: "",
        time: "",
        availability: "",
        assigntourguide: "",
      });
    }
    setFormError(null);
  }, [selectedSchedule]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.Date || !formData.time || !formData.availability || !formData.assigntourguide) {
      return "Please fill in all fields.";
    }
    return null;
  };

  const onSubmit = () => {
    const error = validateForm();
    if (error) {
      setFormError(error);
      return;
    }
    handleSave(formData);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton style={{ backgroundColor: "#222", color: "#fff" }}>
        <Modal.Title>{formData._id ? "Edit Schedule" : "Add Schedule"}</Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ backgroundColor: "#111", color: "#fff" }}>
        {formError && <Alert variant="danger">{formError}</Alert>}

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
              type="date"
              name="Date"
              value={formData.Date}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Time</Form.Label>
            <Form.Control
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Availability</Form.Label>
            <Form.Control
              type="text"
              name="availability"
              placeholder="Enter availability"
              value={formData.availability}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Assign Tour Guide</Form.Label>
            <Form.Control
              type="text"
              name="assigntourguide"
              placeholder="Enter tour guide name"
              value={formData.assigntourguide}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer style={{ backgroundColor: "#111" }}>
        <Button variant="secondary" onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button variant="success" onClick={onSubmit} disabled={loading}>
          {loading ? "Saving..." : formData._id ? "Update" : "Save"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ScheduleModal;
