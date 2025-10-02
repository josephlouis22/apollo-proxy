const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Example route V0 can call
app.get('/', (req, res) => {
  res.send('Apollo Proxy is running!'); // this confirms the service works
});

// You can add a route for generating leads
app.get('/leads', (req, res) => {
  // Here you would fetch 50 leads from your data or API
  const leads = [
    { firstName: "John", lastName: "Doe", email: "john@example.com", company: "CompanyA", title: "Manager" },
    // ...repeat 50 times or fetch dynamically
  ];
  res.json(leads);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});