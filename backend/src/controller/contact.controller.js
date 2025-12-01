import Contact from "../models/contact.model.js";

export const saveContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const newContact = await Contact.create({ name, email, message });

    res.status(201).json({
      message: "Your message has been submitted!",
      data: newContact
    });
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
};
