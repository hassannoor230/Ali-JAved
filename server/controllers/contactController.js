import Contact from "../models/Contact.js";

export const createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ message: "Name, email and message are required" });
    }
    const contact = await Contact.create(req.body);
    res.status(201).json({ message: "Thanks — I'll get back to you within 24 hours.", contact });
  } catch (err) {
    res.status(400).json({ message: "Failed to send message", error: err.message });
  }
};

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: "Failed to load messages", error: err.message });
  }
};
