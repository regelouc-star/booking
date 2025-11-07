import React from "react";
import Table from "react-bootstrap/Table";
import { Button, Spinner } from "react-bootstrap";

const ScheduleTable = ({ data = [], onEdit, onDelete, loading }) => {
  return (
    <div className="mt-3">
      {loading && (
        <div className="text-center my-3">
          <Spinner animation="border" role="status" variant="light" />
          <p className="mt-2 text-white-50">Loading schedules...</p>
        </div>
      )}

      <Table responsive striped bordered hover variant="dark" className="shadow">
        <thead>
          <tr style={{ textAlign: "center" }}>
            <th>#</th>
            <th>Date</th>
            <th>Time</th>
            <th>Availability</th>
            <th>Assigned Tour Guide</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {!loading && data.length > 0 ? (
            data.map((schedule, index) => (
              <tr key={schedule._id ?? index}>
                <td>{index + 1}</td>
                <td>{schedule.Date || "—"}</td>
                <td>{schedule.time || "—"}</td>
                <td>{schedule.availability || "—"}</td>
                <td>{schedule.assigntourguide || "—"}</td>
                <td className="text-center">
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-2"
                    onClick={() => onEdit(schedule)}
                    disabled={loading}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(schedule._id)}
                    disabled={loading}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="text-center text-muted py-3">
                No schedules found.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default ScheduleTable;
