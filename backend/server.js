import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Task from "./models/Task.js";
import user from "./models/user.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import authMiddleware from "./middleware/authmiddleware.js";
import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);


dotenv.config();

const app = express();

mongoose.connect(process.env.MONGO_URL)
.then(()=> {
    console.log("mongodb is connected")
}).catch ((error) =>{
   console.log("Mongodb connection erroe", error);
})

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("backend is working");
});

app.post("/api/tasks", authMiddleware, async(req, res) => {
    
  try{
     
     const newTask = await Task.create({
      task: req.body.task,
      priority: req.body.priority,
      assignedTo: req.body.assignedTo,
      user: req.userId
     });

     res.status(201).json(newTask);

  } catch(error){
    console.log(error)

    res.status(500).json({
      message: "failed to save task in serverjs"
    });
  }
    
  })

  app.get("/api/tasks", authMiddleware , async (req, res) =>{
   try{
    const tasks = await Task.find({
      user: req.userId
    })
    
    res.status(200).json(tasks)
   }
   catch (error){
    console.log(" Get task error:" ,error)

    res.status(500).json({
      message: "failed to get task"
    })
   }
  })

app.delete("/api/tasks/:id", authMiddleware, async (req, res) => {
  try {
    const deletedTask = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });

    if (!deletedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    console.log("Delete task error:", error);

    res.status(500).json({
      message: "Failed to delete task"
    });
  }
}); 

app.put("/api/tasks/:id", authMiddleware, async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      {
        task: req.body.task,
        priority: req.body.priority,
        assignedTo: req.body.assignedTo,
        dueDate: req.body.dueDate,
        status: req.body.status
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(updatedTask);

  } catch (error) {
    console.log("Update task error:", error);

    res.status(500).json({
      message: "Failed to update task"
    });
  }
});
 

app.patch("/api/tasks/:id", authMiddleware, async (req, res) => {
  try {
    const updatedTask = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.userId
      },
      {
        status: "completed"
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.status(200).json(updatedTask);

  } catch (error) {
    console.log("Complete task error:", error);

    res.status(500).json({
      message: "Failed to complete task"
    });
  }
});

 app.post("/api/auth/signup", async (req, res) => {

try{
  const {email , password} = req.body
 
  if (!email || !password){
    return res.status(400).json({
      message: "Email and password is required"
    })
  }
  if (password.length < 8) {
    return res.status(400).json({
      message: "password must be atleast 8 characters"
    })
  }

  const existuser = await user.findOne({
    email: email.trim().toLowerCase()
  })

  if (existuser){
    return res.status(409).json({
      message: "email already registered"
    })
  }

  const hashpassword = await bcrypt.hash(password, 12);

  const newUser = await 
    user.create({
      email: email.trim().toLowerCase(),
      passwordHash: hashpassword
    });

    return res.status(201).json({
      message: "account created sucesfully",

      user: {
        userid: newUser._id,
        email: newUser.email
      }
    });

  
 } catch(error){
   
  console.log("signup error", error)
  return res.status(500).json({
    message: "Something went wrong "
  })
}
});


app.post("/api/auth/login", async (req, res) => {
    try{
      const {email, password} = req.body

      const existingUser = await 
      user.findOne({
        email: email.trim().toLowerCase()
      });

    if(!existingUser){
     return res.status(404).json({
        message: "invalide email or password"
      });
    }

    const ispasswordcorrect = await 
  bcrypt.compare(
    password, existingUser.passwordHash
  )

  if(!ispasswordcorrect){
   return res.status(404).json({
      message: "invalid email or password"
    });
  }

  const token = jwt.sign(
    {userId: existingUser._id},
    process.env.JWT_SECRET,
   {expiresIn: "1d"}
  );

   return res.status(201).json({
    message: "Login  sucessful",
    token: token
  });

    } catch (error){
      console.log("login error", error)

      res.status(500).json({
        message: "Login failed"
      })
    }

  }
)

const PORT = process.env.PORT || 5000;

app.listen(PORT,() => { 
  console.log(`Server is running on port ${PORT}`)
} )