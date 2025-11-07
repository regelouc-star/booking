module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking", {
    BookedDate: {
      type: DataTypes.STRING,
      allowNull: false
    },
    PaymentStatus: {
      type: DataTypes.STRING,
      allowNull: false
    },
    VisitDate: {
      type: DataTypes.STRING,
      allowNull: false
    },
    NumberofGuest: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    PaymentMethod: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
  })
    Booking.associate = (models) => {
    Booking.hasMany(models.TouristSpots)
    Booking.belongsTo(models.User)
  }

  return Booking
}