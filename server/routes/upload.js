const router = require('express').Router();
const auth = require('../middleware/auth');
const upload = require('../config/cloudinary');
const ctrl = require('../controllers/uploadController');

router.post('/', auth, upload.array('images', 10), ctrl.uploadImages);

module.exports = router;