// import React, { useEffect, useState } from "react";
// import { Modal, Button, Form } from "react-bootstrap";

// const TouristSpotsModal = ({ show, handleClose, handleSave, selectedSpot }) => {
//   const [spot, setSpot] = useState({
//     id: "",
//     name: "",
//     description: "",
//     location: "",
//     entrancefee: "",
//   });

//   useEffect(() => {
//     if (selectedSpot) {
//       setSpot(selectedSpot);
//     } else {
//       setSpot({ id: "", name: "", description: "", location: "", entrancefee: "" });
//     }
//   }, [selectedSpot]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setSpot((prev) => ({ ...prev, [name]: value }));
//   };

//   const onSave = () => {
//     handleSave(spot);
//   };

//   return (
//     <Modal show={show} onHide={handleClose}>
//       <Modal.Header closeButton>
//         <Modal.Title>{spot.id ? "Edit Tourist Spot" : "Add Tourist Spot"}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <Form>
//           <Form.Group className="mb-3">
//             <Form.Label>Name</Form.Label>
//             <Form.Control name="name" value={spot.name} onChange={handleChange} />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Description</Form.Label>
//             <Form.Control
//               as="textarea"
//               rows={3}
//               name="description"
//               value={spot.description}
//               onChange={handleChange}
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Location</Form.Label>
//             <Form.Control name="location" value={spot.location} onChange={handleChange} />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Entrance Fee</Form.Label>
//             <Form.Control
//               type="number"
//               name="entrancefee"
//               value={spot.entrancefee}
//               onChange={handleChange}
//             />
//           </Form.Group>
//         </Form>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={handleClose}>Cancel</Button>
//         <Button variant="primary" onClick={onSave}>Save</Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default TouristSpotsModal;


import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";

const UserModal = ({ showModal, handleModalClose, onUserAdded, editData }) => {
  const [formData, setFormData] = useState({
    fullname: "",
    address: "",
    email: "",
    contactnumber: "",
    password: "",
    role: "user",
  });

  const baseURL = "http://localhost:3005/api/user";

  useEffect(() => {
    if (editData) {
      setFormData({
        fullname: editData.fullname || "",
        address: editData.address || "",
        email: editData.email || "",
        contactnumber: editData.contactnumber || "",
        password: "",
        role: editData.role || "user",
      });
    } else {
      setFormData({
        fullname: "",
        address: "",
        email: "",
        contactnumber: "",
        password: "",
        role: "user",
      });
    }
  }, [editData, showModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fullname, address, email, contactnumber, role, password } = formData;

    // Basic validation
    if (!fullname || !address || !email || !contactnumber || !role) {
      alert("Please fill in all required fields!");
      return;
    }

    try {
      if (editData && editData.id) {
        // ✅ Update existing user
        await axios.put(`${baseURL}/${editData.id}`, formData);
        alert("User updated successfully!");
      } else if (editData && editData._id) {
        // ✅ Handle Mongo-style _id
        await axios.put(`${baseURL}/${editData._id}`, formData);
        alert("User updated successfully!");
      } else {
        // ✅ Add new user
        if (!password) {
          alert("Password is required for new users!");
          return;
        }
        await axios.post(`${baseURL}/new`, formData);
        alert("User added successfully!");
      }

      onUserAdded();
      handleModalClose();
    } catch (err) {
      console.error("Error saving user:", err);
      if (err.response) {
        alert("Failed to save user: " + (err.response.data.message || "Unknown server error"));
      } else {
        alert("Failed to save user: " + err.message);
      }
    }
  };

  return (
    <Modal show={showModal} onHide={handleModalClose} centered>
      <Form onSubmit={handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{editData ? "Edit User" : "Add User"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contact Number</Form.Label>
            <Form.Control
              type="text"
              name="contactnumber"
              value={formData.contactnumber}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Role</Form.Label>
            <Form.Select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="user">User</option>
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </Form.Select>
          </Form.Group>

          {/* Only show password field when adding new user */}
          {!editData && (
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
          <Button variant="primary" type="submit">
            Save
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default UserModal;

