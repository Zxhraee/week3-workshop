// Harcoded user data 
const users = [
    { email: "anamzahrakhan@gmail.com", password: "password" },
    { email: "zahraanamkhan@gmail.com", password: "password" },
    { email: "anam.khan@griffithuni.edu.au", password: "password" }
  ];
  
  function route(app, path) {
    // Login form route
    app.get('/', (req, res) => {
        let filepath = path.resolve(__dirname, '../www/form.html');
        res.sendFile(filepath);
    });
  
    // Account page route
    app.get('/account', (req, res) => {
        let filepath = path.resolve(__dirname, '../www/account.html');
        res.sendFile(filepath);
    });

    // Server Endpoint route
    app.post('/login', (req, res) => {
        if (!req.body) {
          return res.sendStatus(400);
        }
  
        let customer = {};
        customer.email = req.body.email;
        customer.password = req.body.password;
        customer.valid = false;
  
        for (let i = 0; i < users.length; i++) {
          if (
            req.body.email === users[i].email &&
            req.body.password === users[i].password
          ) {
            customer.valid = true;
          }
        }
  
        res.send(customer);
      });
    }
    
    module.exports = { route };