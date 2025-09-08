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
        console.log('Connected to the database');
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


//Insert the product
app.post('/addProduct',(req,res)=>{

    const {id,name,orderdate,ordertime}=req.body;
    const sql='INSERT INTO product (id, name, orderdate, ordertime) VALUES (?, ?, ?, ?)';
    db.query(sql,[id,name, orderdate, ordertime], (err, result)=>{
        if(err){
            console.error('Error adding product:', err);
            req.status(500).json({ error: 'Failed to add product' });
        }
        else{
            req.status(200).json({ message: 'Product added successfully' });
        }
    });
});


//update the product
app.put('/updateProduct',(req,res)=>{

    const {id,name,orderdate,ordertime}=req.body;
    const sql='UPDATE product SET name=?, orderdate=?, ordertime=? WHERE id=?';
    db.query(sql,[name, orderdate, ordertime,id], (err, result)=>{
        if(err){
            console.error('Error in updating product:', err);
            req.statusCode(500).json({ error: 'Failed to add product' });
        }
        else{
            req.status(200).json({ message: 'Product Update successfully' });
        }
    });
});

//Delete the product
app.delete('/deleteProduct/:id',(req,res)=>{

    const id=req.params.id;
    const sql='DELETE FROM product WHERE id=?';
    db.query(sql,[id], (err, result)=>{
        if(err){
            console.error('Error in deleting product:', err);
            req.statusCode(500).json({ error: 'Failed to add product' });
        }
        else{
            req.status(200).json({ message: 'Product Delete successfully' });
        }
    });
});

//Get a product with id
app.get('/getProduct/:id',(req,res)=>{
    const id=req.params.id;
    const sql='SELECT * FROM product WHERE id=?';
    db.query(sql,[id], (err, result)=>{
        if(err){
            console.error('Error in fetching product:', err);
            req.statusCode(500).json({ error: 'Failed to add product' });
        }
        else{
            req.status(200).json(result);
        }
    });
});