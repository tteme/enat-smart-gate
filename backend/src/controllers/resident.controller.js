import {
  getAllResidentsService,
  getResidentByIdService,
  createResidentService,
  updateResidentByIdService,
  deleteResidentByIdService,
} from "../services/resident.services.js";

export const getAllResidentsController = async (req, res) => {
  try {
    const residents = await getAllResidentsService();

    res.status(200).json({
      success: true,
      message: "Residents retrieved successfully.",
      data: {
        residents,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getResidentByIdController = async (req, res) => {
  try {
    const { resident_id } = req.params;

    const resident = await getResidentByIdService(resident_id);

    res.status(200).json({
      success: true,
      message: "Resident retrieved successfully.",
      data: {
        resident,
      },
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

export const createResidentController = async (req, res) => {
  try {
    const resident = await createResidentService(req.body);

    res.status(201).json({
      success: true,
      message: "Resident created successfully.",
      data: {
        resident,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateResidentByIdController = async (req, res) => {
  try {
    const { resident_id } = req.params;

    const resident = await updateResidentByIdService(resident_id, req.body);

    res.status(200).json({
      success: true,
      message: "Resident updated successfully.",
      data: {
        resident,
      },
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteResidentByIdController = async (req, res) => {
  try {
    const { resident_id } = req.params;

    await deleteResidentByIdService(resident_id);

    res.status(200).json({
      success: true,
      message: "Resident deleted successfully.",
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
