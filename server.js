import Express from "express";

const app = Express();
app.use(Express.static("public"));
app.use(Express.urlencoded({ extended: true }));

const PORT = 3000;

app.post("/loan/calculate", (req, res) => {
  const principal = parseFloat(req.body.principal);
  const rate = parseFloat(req.body.rate);
  const years = parseFloat(req.body.years);
  if (isNaN(principal) || isNaN(rate) || isNaN(years)) {
    return res
      .status(400)
      .send({
        principal,
        rate,
        years,
        error: "Invalid input. Please provide numeric values.",
      });
  }
  const interest = (principal * rate * years) / 100;
  res.send({ interest });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
