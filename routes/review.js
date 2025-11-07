const express = require("express");
const router = express.Router();

//import model
const { Review} = require("../models");

//routes
//add new review
router.post("/new", async(req, res) => {
    try{
        //add new review
        const review = req.body;
        await Review.create(review);
        res.status(200).send({
            message: "seccessfully created",
        });
    } catch (error){
        res.status(500).send({
            message: "an error accured during new review",
            error,
        });
    }
});
   //get all review
   router.get("/", async (req, res)=>{
    try{
        const listOfReview = await Review.findAll();
        res.status(200).json(listOfReview);
    } catch (error) {
        res.status(500).send({
            message: "an error accured while retrieving review data",
            error,
        })
    }
   })
     //update a Review
     router.put("/:id", async(req, res)=>{
        try{
            // get the id
            const id = req.params.id;
            const { rating, comment, ReviewDate } = req.body;
            const updateReview = await Review.update(
                {
                  rating: rating,
                  comment: comment,
                  ReviewDate: ReviewDate,
                  

                },
                {where: {id:id}}
            );
            res.status(200).send({
                message: "successfully updated",
                data: updateReview,
            });

        } catch (error) {
            res.status(500).send({
                message: "an error aacured when updating review record",
                error,
            })
        }
     })
     module.exports = router;