const { Router } = require('express');
const controller = require('../controllers/productController');
const validate = require('../middlewares/validate');
const { createProductSchema } = require('../validators/productValidator');

const router = Router();

router.get('/', controller.listProducts);
router.post('/', validate(createProductSchema), controller.createProduct);

module.exports = router;
