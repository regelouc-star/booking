module.exports = (sequelize, DataTypes) => {
  const Review = sequelize.define("Review", {
    rating: {
      type: DataTypes.STRING,
      allowNull: false
    },
    comment: {
      type: DataTypes.STRING,
      allowNull: false
    },
    ReviewDate: {
      type: DataTypes.STRING,
      allowNull: false
    },
    
  })
    Review.associate = (models) => {
    Review.belongsTo(models.User)
    Review.belongsTo(models.TouristSpots)
  }

  return Review
}