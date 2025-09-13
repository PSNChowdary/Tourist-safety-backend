const User = require('./User');
const Employee = require('./Employee');
const Service = require('./Service');
const Booking = require('./Booking');
const Incident = require('./Incident');
const DigitalId = require('./DigitalId');
const SafetyZone = require('./SafetyZone');
const LocationTracking = require('./LocationTracking');

// Define associations

// User associations
User.hasOne(DigitalId, { foreignKey: 'user_id', as: 'digitalId' });
User.hasMany(Booking, { foreignKey: 'user_id', as: 'bookings' });
User.hasMany(Incident, { foreignKey: 'tourist_id', as: 'incidents' });
User.hasMany(LocationTracking, { foreignKey: 'user_id', as: 'locationTracking' });

// Employee associations
Employee.hasMany(Booking, { foreignKey: 'assigned_employee_id', as: 'assignedBookings' });
Employee.hasMany(Incident, { foreignKey: 'assigned_employee_id', as: 'assignedIncidents' });

// Service associations
Service.hasMany(Booking, { foreignKey: 'service_id', as: 'bookings' });

// Booking associations
Booking.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
Booking.belongsTo(Service, { foreignKey: 'service_id', as: 'service' });
Booking.belongsTo(Employee, { foreignKey: 'assigned_employee_id', as: 'assignedEmployee' });

// Incident associations
Incident.belongsTo(User, { foreignKey: 'tourist_id', as: 'tourist' });
Incident.belongsTo(Employee, { foreignKey: 'assigned_employee_id', as: 'assignedEmployee' });

// DigitalId associations
DigitalId.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// LocationTracking associations
LocationTracking.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  User,
  Employee,
  Service,
  Booking,
  Incident,
  DigitalId,
  SafetyZone,
  LocationTracking
};
