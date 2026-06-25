import connection from "../config/db.js";

/**
 * Get all residents
 */
export const getAllResidentsService = async () => {
  const residents = await connection.query(`
    SELECT
      id,
      full_name,
      phone,
      email,
      house_number,
      status,
      created_at,
      updated_at
    FROM residents
    ORDER BY created_at DESC
  `);

  return residents;
};

/**
 * Get resident by ID
 */
export const getResidentByIdService = async (residentId) => {
  const residents = await connection.query(
    `
    SELECT
      id,
      full_name,
      phone,
      email,
      house_number,
      status,
      created_at,
      updated_at
    FROM residents
    WHERE id = ?
    `,
    [residentId],
  );

  if (residents.length === 0) {
    throw new Error("Resident not found.");
  }

  return residents[0];
};

/**
 * Create resident
 */
export const createResidentService = async (data) => {
  const { full_name, phone, email, house_number, status = "active" } = data;

  // check phone
  const existingPhone = await connection.query(
    "SELECT id FROM residents WHERE phone = ?",
    [phone],
  );

  if (existingPhone.length > 0) {
    throw new Error("Phone number already exists.");
  }

  // check email
  if (email) {
    const existingEmail = await connection.query(
      "SELECT id FROM residents WHERE email = ?",
      [email],
    );

    if (existingEmail.length > 0) {
      throw new Error("Email already exists.");
    }
  }

  const result = await connection.query(
    `
    INSERT INTO residents
    (
      full_name,
      phone,
      email,
      house_number,
      status
    )
    VALUES (?, ?, ?, ?, ?)
    `,
    [full_name, phone, email, house_number, status],
  );

  return {
    id: result.insertId,
    full_name,
    phone,
    email,
    house_number,
    status,
  };
};

/**
 * Update resident
 */
export const updateResidentByIdService = async (residentId, data) => {
  // Check if resident exists
  const residents = await connection.query(
    "SELECT * FROM residents WHERE id = ?",
    [residentId],
  );

  if (residents.length === 0) {
    throw new Error("Resident not found.");
  }

  const currentResident = residents[0];

  // Keep old values if fields are not provided
  const full_name = data.full_name ?? currentResident.full_name;

  const phone = data.phone ?? currentResident.phone;

  const email = data.email ?? currentResident.email;

  const house_number = data.house_number ?? currentResident.house_number;

  const status = data.status ?? currentResident.status;

  // Check phone uniqueness
  const existingPhone = await connection.query(
    `
    SELECT id
    FROM residents
    WHERE phone = ?
    AND id != ?
    `,
    [phone, residentId],
  );

  if (existingPhone.length > 0) {
    throw new Error("Phone number already exists.");
  }

  // Check email uniqueness
  if (email) {
    const existingEmail = await connection.query(
      `
      SELECT id
      FROM residents
      WHERE email = ?
      AND id != ?
      `,
      [email, residentId],
    );

    if (existingEmail.length > 0) {
      throw new Error("Email already exists.");
    }
  }

  // Update resident
  await connection.query(
    `
    UPDATE residents
    SET
      full_name = ?,
      phone = ?,
      email = ?,
      house_number = ?,
      status = ?
    WHERE id = ?
    `,
    [full_name, phone, email, house_number, status, residentId],
  );

  return {
    id: Number(residentId),
    full_name,
    phone,
    email,
    house_number,
    status,
  };
};

/**
 * Delete resident
 */
export const deleteResidentByIdService = async (residentId) => {
  const resident = await connection.query(
    "SELECT id FROM residents WHERE id = ?",
    [residentId],
  );

  if (resident.length === 0) {
    throw new Error("Resident not found.");
  }

  await connection.query("DELETE FROM residents WHERE id = ?", [residentId]);

  return;
};
