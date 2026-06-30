import {
  getAllVehiclesService,
  getVehicleByIdService,
  createVehicleService,
  updateVehicleByIdService,
  deleteVehicleByIdService,
} from "../services/vehicle.services.js";

// Get all vehicles
export const getAllVehiclesController = async (req, res) => {
  try {
    const vehicles = await getAllVehiclesService();

    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully.",
      data: vehicles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get vehicle by ID
export const getVehicleByIdController = async (req, res) => {
  try {
    const { vehicle_id } = req.params;

    const vehicle = await getVehicleByIdService(vehicle_id);

    res.status(200).json({
      success: true,
      message: "Vehicle retrieved successfully.",
      data: vehicle,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Create vehicle
export const createVehicleController = async (req, res) => {
  try {
    const result = await createVehicleService(req.body);

    res.status(201).json({
      success: true,
      message: "Vehicle created successfully.",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Update vehicle by ID
export const updateVehicleByIdController = async (req, res) => {
  try {
    const { vehicle_id } = req.params;

    const result = await updateVehicleByIdService(vehicle_id, req.body);

    res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete vehicle by ID
export const deleteVehicleByIdController = async (req, res) => {
  try {
    const { vehicle_id } = req.params;

    const result = await deleteVehicleByIdService(vehicle_id);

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
