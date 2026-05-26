const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());

const CMS_URL = process.env.CMS_URL || "http://localhost:1338";

app.get("/", (req, res) => {
    res.send("Backend toimii");
});

app.get("/api/articles", async (req, res) => {
    try {
        console.log("CMS_URL:", CMS_URL);

        const response = await axios.get(
            `${CMS_URL}/api/articles?populate[author][populate]=Avatar`
        );

        res.json(response.data);
    } catch (error) {
        console.error("Virhe CMS-datan haussa:", error.message);

        res.status(500).json({
            error: "CMS-datan haku epäonnistui"
        });
    }
});

app.listen(3000, () => {
    console.log("Server käynnissä portissa 3000");
});