import connection from "../config/db.js";

// Get all vehicles
export const getAllVehiclesService = async () => {
  const vehicles = await connection.query(`
    SELECT
      v.*,
      r.full_name AS resident_name,
      r.house_number
    FROM vehicles v
    JOIN residents r
      ON v.resident_id = r.id
    ORDER BY v.id DESC
  `);

  return vehicles;
};

// Get vehicle by ID
export const getVehicleByIdService = async (vehicleId) => {
  const vehicles = await connection.query(
    `
    SELECT
      v.*,
      r.full_name AS resident_name,
      r.house_number
    FROM vehicles v
    JOIN residents r
      ON v.resident_id = r.id
    WHERE v.id = ?
    `,
    [vehicleId],
  );

  if (vehicles.length === 0) {
    throw new Error("Vehicle not found.");
  }

  return vehicles[0];
};

// Create vehicle
export const createVehicleService = async (data) => {
  const {
    resident_id,
    plate_number,
    vehicle_model,
    vehicle_color,
    vehicle_type,
    rfid_tag,
  } = data;

  // Check resident exists
  const residents = await connection.query(
    "SELECT id FROM residents WHERE id = ?",
    [resident_id],
  );

  if (residents.length === 0) {
    throw new Error("Resident not found.");
  }

  // Check duplicate plate number
  const existingPlate = await connection.query(
    "SELECT id FROM vehicles WHERE plate_number = ?",
    [plate_number],
  );

  if (existingPlate.length > 0) {
    throw new Error("Plate number already exists.");
  }

  // Check duplicate RFID tag
  const existingRfid = await connection.query(
    "SELECT id FROM vehicles WHERE rfid_tag = ?",
    [rfid_tag],
  );

  if (existingRfid.length > 0) {
    throw new Error("RFID tag already exists.");
  }

  // Insert vehicle
  const result = await connection.query(
    `
    INSERT INTO vehicles (
      resident_id,
      plate_number,
      vehicle_model,
      vehicle_color,
      vehicle_type,
      rfid_tag
    )
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      resident_id,
      plate_number,
      vehicle_model,
      vehicle_color,
      vehicle_type,
      rfid_tag,
    ],
  );

  const vehicles = await connection.query(
    `
  SELECT
    v.*,
    r.full_name AS resident_name,
    r.house_number
  FROM vehicles v
  JOIN residents r
    ON v.resident_id = r.id
  WHERE v.id = ?
  `,
    [result.insertId],
  );

  return vehicles[0];
};

// Update vehicle by ID
export const updateVehicleByIdService = async (vehicleId, data) => {
  const vehicles = await connection.query(
    "SELECT * FROM vehicles WHERE id = ?",
    [vehicleId],
  );

  if (vehicles.length === 0) {
    throw new Error("Vehicle not found.");
  }

  const currentVehicle = vehicles[0];

  const updatedVehicle = {
    resident_id: data.resident_id ?? currentVehicle.resident_id,
    plate_number: data.plate_number ?? currentVehicle.plate_number,
    vehicle_model: data.vehicle_model ?? currentVehicle.vehicle_model,
    vehicle_color: data.vehicle_color ?? currentVehicle.vehicle_color,
    vehicle_type: data.vehicle_type ?? currentVehicle.vehicle_type,
    rfid_tag: data.rfid_tag ?? currentVehicle.rfid_tag,
    status: data.status ?? currentVehicle.status,
  };

  // Check duplicate plate number
  const plate = await connection.query(
    `
    SELECT id
    FROM vehicles
    WHERE plate_number = ?
    AND id != ?
    `,
    [updatedVehicle.plate_number, vehicleId],
  );

  if (plate.length > 0) {
    throw new Error("Plate number already exists.");
  }

  // Check duplicate RFID tag
  const rfid = await connection.query(
    `
    SELECT id
    FROM vehicles
    WHERE rfid_tag = ?
    AND id != ?
    `,
    [updatedVehicle.rfid_tag, vehicleId],
  );

  if (rfid.length > 0) {
    throw new Error("RFID tag already exists.");
  }

  await connection.query(
    `
    UPDATE vehicles
    SET
      resident_id = ?,
      plate_number = ?,
      vehicle_model = ?,
      vehicle_color = ?,
      vehicle_type = ?,
      rfid_tag = ?,
      status = ?
    WHERE id = ?
    `,
    [
      updatedVehicle.resident_id,
      updatedVehicle.plate_number,
      updatedVehicle.vehicle_model,
      updatedVehicle.vehicle_color,
      updatedVehicle.vehicle_type,
      updatedVehicle.rfid_tag,
      updatedVehicle.status,
      vehicleId,
    ],
  );

const updatedVehicleData = await connection.query(
  `
  SELECT
    v.*,
    r.full_name AS resident_name,
    r.house_number
  FROM vehicles v
  JOIN residents r
    ON v.resident_id = r.id
  WHERE v.id = ?
  `,
  [vehicleId],
);

return updatedVehicleData[0];
};

// Delete vehicle by ID
export const deleteVehicleByIdService = async (vehicleId) => {
  const vehicles = await connection.query(
    "SELECT * FROM vehicles WHERE id = ?",
    [vehicleId],
  );

  if (vehicles.length === 0) {
    throw new Error("Vehicle not found.");
  }

  await connection.query("DELETE FROM vehicles WHERE id = ?", [vehicleId]);

  return {
    message: "Vehicle deleted successfully.",
  };
};
