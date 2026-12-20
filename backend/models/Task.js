import mongoose from "mongoose";

const taskschema = new 
mongoose.Schema({
    task: {
        type: String,
        required: true
    },

    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    },

    startedDate: {
    type: Date,
    default: Date.now
    },
    
    assignedTo: {
        type : String,
        default: ""
    },

    dueDate:{
        type: Date
    },

    status: {
        type: String,
        default: "pending"
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        require: true
    }
    

})

const Task = mongoose.model("Task", taskschema);

export default Task;