import React, { useEffect, useState } from "react";
import { Breadcrumb, Row, Col, Button } from "react-bootstrap";
import axios from "axios";
import TouristSpotsTable from "../components/TouristSpotsTable";
import TouristSpotsModal from "../components/TouristSpotsModal";

const TouristSpots = () => {
  const [show, setShow] = useState(false);
  const [listOfTouristSpots, setListOfTouristSpots] = useState([]);
  const [selectedSpot, setSelectedSpot] = useState(null);

  const handleClose = () => {
    setShow(false);
    setSelectedSpot(null);
  };
  const handleShow = () => setShow(true);

  // Fetch all tourist spots
  const fetchTouristSpots = async () => {
    const res = await axios.get("http://localhost:3005/api/touristspots");
    setListOfTouristSpots(res.data);
  };

  useEffect(() => {
    fetchTouristSpots();
  }, []);

  // Save (add or update)
  const handleSave = async (spot) => {
    if (spot.id) {
      await axios.put(`http://localhost:3005/api/touristspots/${spot.id}`, spot);
    } else {
      await axios.post("http://localhost:3005/api/touristspots/new", spot);
    }
    fetchTouristSpots();
    handleClose();
  };

  // Edit
  const handleEdit = (spot) => {
    setSelectedSpot(spot);
    setShow(true);
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this spot?")) {
      await axios.delete(`http://localhost:3005/api/touristspots/${id}`);
      fetchTouristSpots();
    }
  };

  return (
    <div className="mb-3 mx-3">
      <Breadcrumb>
        <Breadcrumb.Item href="Home">Home</Breadcrumb.Item>
        <Breadcrumb.Item active>Tourist Spots</Breadcrumb.Item>
      </Breadcrumb>

      <div className="mb-1">
        <h1>List of Tourist Spots</h1>
      </div>

      <Row>
        <Col md={{ span: 4, offset: 8 }}>
          <div className="d-grid mb-1">
            <Button variant="success" onClick={handleShow}>
              + Add Tourist Spot
            </Button>
          </div>
        </Col>
      </Row>

      <TouristSpotsTable
        data={listOfTouristSpots}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <TouristSpotsModal
        show={show}
        handleClose={handleClose}
        handleSave={handleSave}
        selectedSpot={selectedSpot}
      />
    </div>
  );
};

export default TouristSpots;
