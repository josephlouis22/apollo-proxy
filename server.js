// server.js
import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

// Allow your V0 site to call this server
app.use(cors());
app.use(express.json());

// Your Apollo API key
const APOLLO_KEY = "aC1zFjaIlpXGWwwsRlxFdA";

app.post("/fetch-leads", async (req, res) => {
  try {
    const response = await fetch("https://api.apollo.io/v1/leads", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${APOLLO_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: "industry:tourism AND location:Egypt",
        limit: 10
      })
    });

    if (!response.ok) throw new Error(`Apollo API error: ${response.statusText}`);

    const data = await response.json();

    // Only send back the fields you need
    const leads = data.leads.map((lead) => ({
      first_name: lead.first_name,
      last_name: lead.last_name,
      email: lead.email,
      company: lead.company?.name,
      title: lead.title,
    }));

    res.json({ leads });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running on port ${PORT}`);
});