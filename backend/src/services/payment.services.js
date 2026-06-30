import connection from "../config/db.js";

// Get all payments
export const getAllPaymentsService = async () => {
  return await connection.query(
    `
    SELECT
      p.*,
      r.full_name AS resident_name,
      r.house_number
    FROM payments p
    JOIN residents r
      ON p.resident_id = r.id
    ORDER BY p.payment_month DESC
    `,
  );
};

// Get payment by ID
export const getPaymentByIdService = async (paymentId) => {
  const payments = await connection.query(
    `
    SELECT
      p.*,
      r.full_name AS resident_name,
      r.house_number
    FROM payments p
    JOIN residents r
      ON p.resident_id = r.id
    WHERE p.id = ?
    `,
    [paymentId],
  );

  if (payments.length === 0) {
    throw new Error("Payment not found.");
  }

  return payments[0];
};

// Create payment(s)
export const createPaymentService = async (data) => {
  const { resident_id, months, payment_method } = data;

  // Check resident exists
  const residents = await connection.query(
    `
    SELECT
      id,
      full_name,
      house_number,
      status
    FROM residents
    WHERE id = ?
    `,
    [resident_id],
  );

  if (residents.length === 0) {
    throw new Error("Resident not found.");
  }

  const resident = residents[0];

  // Check resident status
  if (resident.status !== "active") {
    throw new Error("Payment can only be recorded for active residents.");
  }

  // Get monthly fee
  const settings = await connection.query(
    `
    SELECT monthly_fee
    FROM settings
    LIMIT 1
    `,
  );

  if (settings.length === 0) {
    throw new Error("Monthly fee is not configured.");
  }

  const monthlyFee = Number(settings[0].monthly_fee);

  // Generate transaction ID
  const transactionId = `TXN-${resident_id}-${Date.now()}`;

  const today = new Date();
  const paymentMonths = [];

  // Check duplicate payments first
  for (let i = 0; i < months; i++) {
    const paymentDate = new Date(today.getFullYear(), today.getMonth() + i, 1);

    const paymentMonth = paymentDate.toISOString().split("T")[0];

    const existing = await connection.query(
      `
      SELECT id
      FROM payments
      WHERE resident_id = ?
      AND payment_month = ?
      `,
      [resident_id, paymentMonth],
    );

    if (existing.length > 0) {
      throw new Error(`Payment already exists for ${paymentMonth}.`);
    }

    paymentMonths.push(paymentMonth);
  }

  // Insert payment records
  for (const paymentMonth of paymentMonths) {
    await connection.query(
      `
      INSERT INTO payments (
        resident_id,
        amount,
        payment_month,
        status,
        paid_at,
        payment_method,
        transaction_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
      [
        resident_id,
        monthlyFee,
        paymentMonth,
        "paid",
        new Date(),
        payment_method,
        transactionId,
      ],
    );
  }

  const totalAmount = monthlyFee * months;

  return {
    resident_id,
    resident_name: resident.full_name,
    house_number: resident.house_number,
    months_paid: months,
    payment_months: paymentMonths,
    monthly_fee: monthlyFee,
    total_amount: totalAmount,
    payment_method,
    transaction_id: transactionId,
  };
};

// Update payment
export const updatePaymentByIdService = async (paymentId, data) => {
  const payments = await connection.query(
    `
    SELECT *
    FROM payments
    WHERE id = ?
    `,
    [paymentId],
  );

  if (payments.length === 0) {
    throw new Error("Payment not found.");
  }

  const currentPayment = payments[0];

  const updatedPayment = {
    status: data.status ?? currentPayment.status,
    payment_method: data.payment_method ?? currentPayment.payment_method,
  };

  let paidAt = currentPayment.paid_at;

  if (updatedPayment.status === "paid") {
    paidAt = currentPayment.paid_at ?? new Date();
  } else {
    paidAt = null;
  }

  await connection.query(
    `
    UPDATE payments
    SET
      status = ?,
      payment_method = ?,
      paid_at = ?
    WHERE id = ?
    `,
    [updatedPayment.status, updatedPayment.payment_method, paidAt, paymentId],
  );

  const result = await connection.query(
    `
    SELECT
      p.*,
      r.full_name AS resident_name,
      r.house_number
    FROM payments p
    JOIN residents r
      ON p.resident_id = r.id
    WHERE p.id = ?
    `,
    [paymentId],
  );

  return result[0];
};

// Delete payment
export const deletePaymentByIdService = async (paymentId) => {
  const payments = await connection.query(
    `
    SELECT *
    FROM payments
    WHERE id = ?
    `,
    [paymentId],
  );

  if (payments.length === 0) {
    throw new Error("Payment not found.");
  }

  await connection.query(
    `
    DELETE FROM payments
    WHERE id = ?
    `,
    [paymentId],
  );

  return {
    message: "Payment deleted successfully.",
  };
};
