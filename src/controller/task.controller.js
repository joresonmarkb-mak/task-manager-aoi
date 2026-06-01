import Task from '../model/Task.js'


export const getTask = async (req,res) => {
    try {
        const tasks = await Task.find({ project: req.params.projectId})
        .populate('assignee', 'name email');
        return res.json(tasks);
    } catch (error) {
        return res.status(500).json({ message:error.message})
    }
    
}

export const createTask = async (req, res) => {
    const {title, assignee} = req.body;

    try {
        const task = await Task.create({
            title, project: req.params.projectId,
            assignee: assignee || req.user.id
        });
        return res.status(201).json(task);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
    
}
export const updateTask= async (req, res) => {
    try {
        const task = await Task.findById (req.params.id);

        if (!task) return res.status(404).json({ message: 'Task not found'})
            
        if (req.user.role === 'member' && task.assignee.toString() !== req.user.id){
            return res.status(403).json({ message: 'Not authorized'})
        }

        const updated =await Task.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true,
        })
        return res.json(updated);

    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
    
}

export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if(!task) return res.status(404).json({ message: 'Task not found'});
        return res.json({ message : 'Task deleted'})
    } catch (error) {
        return res.status(500).json({ message: error.message})
    }
}