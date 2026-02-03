import { Router } from "express";

const router = Router();

router.post("/login", (req, res) => {
  const { email } = req.body;

  res.json({
    user: { id: "1", email },
    token: "fake-jwt-token",
  });
});

export default router;
