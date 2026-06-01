import Project from '../model/Project.js'

export const getProject = async (reqn,res) => {
    try {
        const projects = await Project.find()
            .populate('owner', 'name email')
            .populate('members', 'name email');
        return res.json(projects);

    } catch (error) {
        return res.status(500).json({ message: error.message})
    }
}


export const createProject = async (req, res) => {
    const {name} = req.body;

    try{
        const project = await Project.create({name, owner: req.user.id, member: [req.user.id]})
        return res.status(201).json(project);
    }catch (error){
        return res.status(400).json({ message: error.message });
    }
    
}

export const addMember = async (req, res) => {
    const {userId} = req.body;
    try {
        const project = await Project.findById(req.params.id);
        if (!project) return res.status(404).json({ message: 'Project not found'});

        if(project.members.includes(userId)){
            return res.status(400).json({message: 'User already a member'})

        }
        project.members.push(userId);
        await project.save();
        return res.json(project);
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

export const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if(!project) return res.status(404).json({message :'Project not found'});
        res.json({ message:'Project deleted'})
    } catch (error) {
        return res.status(500).json({ message:error.message})
    }
}