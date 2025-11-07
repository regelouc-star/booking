import React from "react";
import { Table, Button } from "react-bootstrap";

const TouristSpotsTable = ({ data, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Location</th>
          <th>Description</th>
          <th>Entrance Fee</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.length > 0 ? (
          data.map((spot) => (
            <tr key={spot.id}>
              <td>{spot.id}</td>
              <td>{spot.name}</td>
              <td>{spot.location}</td>
              <td>{spot.description}</td>
              <td>{spot.entrancefee}</td>
              <td>
                <Button
                  variant="warning"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(spot)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(spot.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="6" className="text-center">
              No tourist spots available.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default TouristSpotsTable;
