//dependencies
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql');

//define the express opration
const app = express();
const port = 3000;

//define the cors options - cross origin for recieving the data i the json format
app.use(cors());
app.use(bodyParser.json());

//establish the connection to the database
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',  //db mysql username
    password: '', // db mysql password
    database: 'angcrud'
});

//connect to the database
db.connect(err => {
    if (err) { 
        console.error('Error connecting to the database:', err);
        return;
    }
    //start the server with port number
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
});


//define the routes for the CRUD operations
app.get('/getproducts', (req,res)=>{

    const sql = 'SELECT * FROM product';
    db.query(sql, (err, results)=>{
        if(err) {
            console.error('Error fetching products:', err);
            res.status(500).json({ error: 'Failed to fetch products' });
            return;
        }
        res.json(results);
    });
});