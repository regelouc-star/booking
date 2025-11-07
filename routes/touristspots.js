const express = require("express");
const router = express.Router();

//import model
const { TouristSpots} = require("../models");

//routes
//add new touristspots
router.post("/new", async(req, res) => {
    try{
        //add new touristspots
        const touristspots = req.body;
        await TouristSpots.create(touristspots);
        res.status(200).send({
            message: "seccessfully created",
        });
    } catch (error){
        res.status(500).send({
            message: "an error accured during new touristspots",
            error,
        });
    }
});
   //get all touristspots
   router.get("/", async (req, res)=>{
    try{
        const listOfTouristSpots = await TouristSpots.findAll();
        res.status(200).json(listOfTouristSpots);
    } catch (error) {
        res.status(500).send({
            message: "an error accured while retrieving touristspots data",
            error,
        })
    }
   })
     //update a touristspots
     router.put("/:id", async(req, res)=>{
        try{
            // get the id
            const id = req.params.id;
            const { name, description, entrancefee, location } = req.body;
            const updateTouristSpots = await TouristSpots.update(
                {
                  name: name,
                  description: description,
                  entrancefee: entrancefee,
                  location:location,
                  

                },
                {where: {id:id}}
            );
            res.status(200).send({
                message: "successfully updated",
                data: updateTouristSpots,
            });

        } catch (error) {
            res.status(500).send({
                message: "an error aacured when updating touristspots record",
                error,
            })
        }
     })

     // delete
     router.delete("/:id", async (req, res) => {
        try{
            const id = req.params.id;
            const delelteTSpots = await TouristSpots.destroy({
                where: {id:id},
            })
            res.status(200).send({
            message: "Delete Successfully",
            Pig: delelteTSpots,
        })
    }catch(error){
        res.status(500).send({
            message: "An error occured while deleting data in Pig Table",
            error,
        })
        }
     })
     module.exports = router;