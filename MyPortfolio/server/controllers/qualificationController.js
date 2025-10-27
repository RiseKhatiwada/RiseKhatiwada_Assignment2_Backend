import Qualification from "../models/qualificationModel.js";

export const getQualifications = async (req, res) => {
  const qualifications = await Qualification.find();
  res.json(qualifications);
};

export const getQualificationById = async (req, res) => {
  const qualification = await Qualification.findById(req.params.id);
  if (!qualification) return res.status(404).json({ message: "Qualification not found" });
  res.json(qualification);
};

export const createQualification = async (req, res) => {
  const qualification = new Qualification(req.body);
  await qualification.save();
  res.status(201).json(qualification);
};

export const updateQualification = async (req, res) => {
  const updated = await Qualification.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

export const deleteQualification = async (req, res) => {
  await Qualification.findByIdAndDelete(req.params.id);
  res.json({ message: "Qualification deleted" });
};

export const deleteAllQualifications = async (req, res) => {
  await Qualification.deleteMany();
  res.json({ message: "All qualifications deleted" });
};
