module.exports = (sequelize, DataTypes) => {
  const TouristSpots = sequelize.define("TouristSpots", {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false
    },
    entrancefee: {
      type: DataTypes.STRING,
      allowNull: false
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false
    },
    
  })
    TouristSpots.associate = (models) => {
    TouristSpots.belongsTo(models.Booking)
    TouristSpots.hasMany(models.Review)
    TouristSpots.hasOne(models.Schedule)
  }

  return TouristSpots
}