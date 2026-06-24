const express = require("express");
const cors = require("cors");

const bfhlRoutes = require("./routes/bfhl");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", bfhlRoutes);

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok"
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});