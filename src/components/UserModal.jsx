

// import React, { useEffect, useState } from "react";
// import { Modal, Button, Form } from "react-bootstrap";
// import axios from "axios";

// const UserModal = ({ showModal, handleModalClose, onUserAdded, editData }) => {
//   const [formData, setFormData] = useState({
//     fullname: "",
//     address: "",
//     email: "",
//     contactnumber: "",
//     password: "",
//     role: "user",
//   });

//   const baseURL = "http://localhost:3005/api/user";

 
//   useEffect(() => {
//     if (editData) {
//       setFormData({
//         fullname: editData.fullname || "",
//         address: editData.address || "",
//         email: editData.email || "",
//         contactnumber: editData.contactnumber || "",
//         password: "",
//         role: editData.role || "user",
//       });
//     } else {
//       setFormData({
//         fullname: "",
//         address: "",
//         email: "",
//         contactnumber: "",
//         password: "",
//         role: "user",
//       });
//     }
//   }, [editData, showModal]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const { fullname, address, email, contactnumber, role, password } = formData;

//     if (!fullname || !address || !email || !contactnumber || !role || (!editData && !password)) {
//       alert("Please fill in all required fields!");
//       return;
//     }

//     try {
//       if (editData) {
//         // ✅ UPDATE existing user
//         await axios.put(`${baseURL}/${editData.id}`, formData);
//         alert("User updated successfully!");
//       } else {
//         // ✅ ADD new user
//         await axios.post(`${baseURL}/new`, formData);
//         alert("User added successfully!");
//       }

//       onUserAdded();
//       handleModalClose();
//     } catch (err) {
//       console.error("Error saving user:", err);
//       const msg =
//         err.response?.data?.message ||
//         err.response?.data ||
//         err.message ||
//         "Unknown error";
//       alert("Failed to save user: " + msg);
//     }
//   };

//   return (
//     <Modal show={showModal} onHide={handleModalClose} centered>
//       <Form onSubmit={handleSubmit}>
//         <Modal.Header closeButton>
//           <Modal.Title>{editData ? "Edit User" : "Add User"}</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form.Group className="mb-3">
//             <Form.Label>Full Name</Form.Label>
//             <Form.Control
//               type="text"
//               name="fullname"
//               value={formData.fullname}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Address</Form.Label>
//             <Form.Control
//               type="text"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Email</Form.Label>
//             <Form.Control
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Contact Number</Form.Label>
//             <Form.Control
//               type="number"
//               name="contactnumber"
//               value={formData.contactnumber}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Role</Form.Label>
//             <Form.Select
//               name="role"
//               value={formData.role}
//               onChange={handleChange}
//               required
//             >
//               <option value="user">User</option>
//               <option value="staff">Staff</option>
//               <option value="admin">Admin</option>
//             </Form.Select>
//           </Form.Group>

//           {!editData && (
//             <Form.Group className="mb-3">
//               <Form.Label>Password</Form.Label>
//               <Form.Control
//                 type="••••••••"
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//               />
//             </Form.Group>
//           )}
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleModalClose}>
//             Close
//           </Button>
//           <Button variant="primary" type="submit">
//             Save
//           </Button>
//         </Modal.Footer>
//       </Form>
//     </Modal>
//   );
// };

// export default UserModal;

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

  // Load form data when editing
  useEffect(() => {
    if (editData) {
      setFormData({
        fullname: editData.fullname || "",
        address: editData.address || "",
        email: editData.email || "",
        contactnumber: editData.contactnumber || "",
        password: "", // user can enter new password if they want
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

    // Require password only for new users
    if (
      !fullname ||
      !address ||
      !email ||
      !contactnumber ||
      !role ||
      (!editData && !password)
    ) {
      alert("Please fill in all required fields!");
      return;
    }

    try {
      if (editData) {
        // ✅ If editing, only include password if filled in
        const updateData = { fullname, address, email, contactnumber, role };
        if (password) updateData.password = password;

        await axios.put(`${baseURL}/${editData.id}`, updateData);
        alert("User updated successfully!");
      } else {
        // ✅ Add new user
        await axios.post(`${baseURL}/new`, formData);
        alert("User added successfully!");
      }

      onUserAdded();
      handleModalClose();
    } catch (err) {
      console.error("Error saving user:", err);
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Unknown error";
      alert("Failed to save user: " + msg);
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
              type="number"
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

          {/* ✅ Show password field for both add and edit */}
          <Form.Group className="mb-3">
            <Form.Label>
              {editData ? "New Password (leave blank to keep current)" : "Password"}
            </Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={
                editData
                  ? "Enter new password if you want to change it"
                  : "Enter password"
              }
              required={!editData}
            />
          </Form.Group>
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
