

import React from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";

const UserTable = ({ userdata, onEdit, onDelete }) => {
  return (
    <Table striped bordered hover responsive>
      <thead>
        <tr>
          <th>#</th>
          <th>Full Name</th>
          <th>Address</th>
          <th>Email</th>
          <th>Contact Number</th>
          <th>Role</th>
          <th>Password</th>
          <th>Actions</th>
          
        </tr>
      </thead>
      <tbody>
        {userdata && userdata.length > 0 ? (
          userdata.map((user, index) => (
            <tr key={user.id || index}>
              <td>{index + 1}</td>
              <td>{user.fullname}</td>
              <td>{user.address}</td>
              <td>{user.email}</td>
              <td>{user.contactnumber}</td>
              <td>{user.role}</td>
             <td>••••••••</td>
              
              <td>
                <Button
                  variant="primary"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(user)}
                >
                  Edit
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => onDelete(user.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="text-center">
              No users found.
            </td>
          </tr>
        )}
      </tbody>
    </Table>
  );
};

export default UserTable;

