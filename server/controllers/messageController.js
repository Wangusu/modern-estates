const Message = require('../models/Message');

exports.create = async (req, res, next) => {
  try {
    const msg = await Message.create(req.body);
    res.status(201).json({ message: 'Message sent', id: msg._id });
  } catch (err) { next(err); }
};

exports.list = async (req, res, next) => {
  try { res.json(await Message.find().sort('-createdAt')); }
  catch (err) { next(err); }
};

exports.markRead = async (req, res, next) => {
  try {
    res.json(await Message.findByIdAndUpdate(req.params.id, { read: true }, { new: true }));
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Message.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};