const router = require('express').Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/messageController');

router.post('/', ctrl.create);                    // public contact form
router.get('/', auth, ctrl.list);                 // admin
router.patch('/:id/read', auth, ctrl.markRead);   // admin
router.delete('/:id', auth, ctrl.remove);         // admin

module.exports = router;