module.exports = (sequelize, DataTypes) => {
  const Schedule = sequelize.define("Schedule", {
    Date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    time: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    availability: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    assigntourguide: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

  Schedule.associate = (models) => {
    Schedule.belongsTo(models.TouristSpots, {
      foreignKey: { allowNull: true },
    });
  };

  return Schedule;
};
