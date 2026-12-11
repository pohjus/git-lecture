const express = require("express")

const app = express()

app.use(express.static("frontend-build"))

app.get("/api/customers", (req, res) => {
  res.json([
    { id: 1, name: "Jussi" },
    { id: 2, name: "Tina" },
  ])
})

module.exports = { app }

