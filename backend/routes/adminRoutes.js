const router = require("express").Router();
const ctrl = require("../controllers/adminController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.use(requireAuth, requireRole("admin"));
router.get("/analytics", ctrl.analytics);
router.get("/users", ctrl.listUsers);
router.get("/orders", ctrl.listOrders);
router.post("/pharmacies", ctrl.createPharmacy);
router.delete("/pharmacies/:id", ctrl.removePharmacy);

module.exports = router;
