const router = require("express").Router();
const ctrl = require("../controllers/wishlistController");
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);
router.get("/", ctrl.list);
router.post("/", ctrl.add);
router.delete("/:medicineId", ctrl.remove);

module.exports = router;
