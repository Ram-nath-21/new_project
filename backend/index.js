// const express = require('express');
// const cors = require('cors');
// const mongoose = require('mongoose');
// const FormDataModel = require('./models/FormData');


// const app = express();
// app.use(cors());
// app.use(express.json());

// mongoose.connect("mongodb+srv://ramnathkisku:ramnath@cluster0.5mdbsp9.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0",);

// app.post('/register',(req, res) => {
    
//     const { email, password } = req.body;
//     FormDataModel.findOne({email: email })
//     .then(user => {
//         if(user) {
//             res.json("Already Registered");

//         } else {
//             FormDataModel.create(req.body)
//             .then(stu_reg => res.json(stu_reg))
//             .catch(err => res.json(err));
//         }
//     })
// })



// app.post('/login', (req, res)=>{

// 	const {email, password} = req.body;
// 	FormDataModel.findOne({email: email})
// 	.then(user => {
// 		if(user) {

// 			if(user.password === password) {
// 				res.json('Success');
// 			} else {
// 				res.json("Wrong password");
// 			}
// 		} 
//         else {
// 			res.json("User not found");
// 		}
// 	})
// })

// app.listen(3001, () => {
//     console.log("Server listening on http://127.0.0.1:3001");
// });
    


