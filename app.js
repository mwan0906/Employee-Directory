import express from "express";
const app = express();
export default app;

import employees from "./db/employees.js";

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.get("/employees", (req, res) => {
  res.send(employees);
});

app.get("/employees/random", (req, res) => {
  const i = Math.floor(Math.random() * employees.length);
  res.send(employees[i]);
});

app.get("/employees/:id", (req, res) => {
  const { id } = req.params;

  let employee;
  let i = 0;
  while (i < employees.length && !employee) {
    const e = employees[i];
    if (e.id === Number(id)) {
      employee = e;
    }
    i++;
  }
  if (!employee) {
    res.status(404).send("There is no employee with that ID.");
  }
  res.send(employee);
});
