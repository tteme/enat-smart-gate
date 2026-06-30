import {
  getAllPaymentsService,
  getPaymentByIdService,
  createPaymentService,
  updatePaymentByIdService,
  deletePaymentByIdService,
} from "../services/payment.services.js";

// Get all payments
export const getAllPaymentsController = async (req, res) => {
  try {
    const result = await getAllPaymentsService();

    res.status(200).json({
      success: true,
      message: "Payments retrieved successfully.",
      data: result,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get payment by ID
export const getPaymentByIdController = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const result = await getPaymentByIdService(payment_id);

    res.status(200).json({
      success: true,
      message: "Payment retrieved successfully.",
      data: result,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Create payment(s)
export const createPaymentController = async (req, res) => {
  try {
    const result = await createPaymentService(req.body);

    res.status(201).json({
      success: true,
      message: "Payment recorded successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update payment
export const updatePaymentByIdController = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const result = await updatePaymentByIdService(payment_id, req.body);

    res.status(200).json({
      success: true,
      message: "Payment updated successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete payment
export const deletePaymentByIdController = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const result = await deletePaymentByIdService(payment_id);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
