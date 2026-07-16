const router = require("express").Router();
const ctrl = require("../controllers/pharmacyController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.get("/", ctrl.list);
router.get("/:id", ctrl.getOne);
router.get("/:id/inventory", ctrl.inventory);
router.put("/:id/inventory/:medicineId", requireAuth, requireRole("pharmacy", "admin"), ctrl.updateInventoryItem);
router.get("/:id/orders", requireAuth, requireRole("pharmacy", "admin"), ctrl.orders);

module.exports = router;
