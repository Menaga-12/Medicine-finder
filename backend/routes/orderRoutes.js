const router = require("express").Router();
const ctrl = require("../controllers/orderController");
const { requireAuth, requireRole } = require("../middleware/auth");

router.post("/", requireAuth, ctrl.create);
router.get("/", requireAuth, ctrl.myOrders);
router.get("/:id", requireAuth, ctrl.getOne);
router.patch("/:id/status", requireAuth, requireRole("pharmacy", "admin"), ctrl.updateStatus);

module.exports = router;
