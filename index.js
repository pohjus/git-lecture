const express = require("express")

const app = express()

// http://localhost/index.html

app.use(express.static("frontend-build"))

// http://localhost/api/customers
//
// <=== customers
app.get("/api/customers", (req, res) => {
  res.json([
    { id: 1, name: "jack" },
    { id: 2, name: "tina" },
    { id: 3, name: "hannah"}
  ]);
})

const port = Number(process.env.PORT ?? 3000)
app.listen(port, () => {
  console.log("backend is running: " + port)
})
