const Property = require('../models/Property');

exports.list = async (req, res, next) => {
  try {
    const { status, type, featured, search } = req.query;
    const filter = { published: true };
    if (status) filter.status = status;
    if (type) filter.type = type;
    if (featured === 'true') filter.featured = true;
    if (search) {
      filter.$or = [
        { title: new RegExp(search, 'i') },
        { location: new RegExp(search, 'i') },
      ];
    }
    const properties = await Property.find(filter).sort('-createdAt');
    res.json(properties);
  } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
  try {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(req.params.id);
    const property = await Property.findOne(
      isObjectId ? { _id: req.params.id } : { slug: req.params.id }
    );
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const property = await Property.create(req.body);
    res.status(201).json(property);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const property = await Property.findByIdAndUpdate(req.params.id, req.body, {
      new: true, runValidators: true,
    });
    if (!property) return res.status(404).json({ message: 'Not found' });
    res.json(property);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};