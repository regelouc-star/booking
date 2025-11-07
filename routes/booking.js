const express = require("express");
const router = express.Router();

//import model
const { Booking} = require("../models");

//routes
//add new booking
router.post("/new", async(req, res) => {
    try{
        //add new booking
        const booking = req.body;
        await Booking.create(booking);
        res.status(200).send({
            message: "seccessfully created",
        });
    } catch (error){
        res.status(500).send({
            message: "an error accured during new booking",
            error,
        });
    }
});
   //get all BOOKING
   router.get("/", async (req, res)=>{
    try{
        const listOfBooking = await Booking.findAll();
        res.status(200).json(listOfBooking);
    } catch (error) {
        res.status(500).send({
            message: "an error accured while retrieving booking data",
            error,
        })
    }
   })
     //update a user
     router.put("/:id", async(req, res)=>{
        try{
            // get the id
            const id = req.params.id;
            const { BookedDate, PaymentStatus, VisitDate, NumberofGuest, PaymentMethod} = req.body;
            const updateBooking = await Booking.update(
                {
                  BookedDate: BookedDate,
                  PaymentStatus: PaymentStatus,
                  VisitDate: VisitDate,
                  NumberofGuest:NumberofGuest,
                  PaymentMethod: PaymentMethod,

                },
                {where: {id:id}}
            );
            res.status(200).send({
                message: "successfully updated",
                data: updateBooking,
            });

        } catch (error) {
            res.status(500).send({
                message: "an error aacured when updating booking record",
                error,
            })
        }
     })
     module.exports = router;