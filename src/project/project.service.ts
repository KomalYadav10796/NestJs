import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Project } from './schemas/project.schema';
import { Developer } from './schemas/developer.schema';
import { Model } from 'mongoose';

@Injectable()
export class ProjectService {
    constructor(
        @InjectModel(Project.name) private projectModel: Model<Project>,
        @InjectModel(Developer.name) private developerModel: Model<Developer>
    ) {}

    async createProject(project: any): Promise<Project> {
        // Create project first
        const newProject = new this.projectModel({
            name: project.name,
            description: project.description,
            developers: []
        });
        const savedProject = await newProject.save();

        // Create developers with project reference
        let developerIds: any[] = [];
        if (project.developers && project.developers.length > 0) {
            for (const devData of project.developers) {
                const developer = new this.developerModel({
                    name: devData.name,
                    email: devData.email,
                    projects: [savedProject._id] // Add project reference
                });
                const savedDeveloper = await developer.save();
                developerIds.push(savedDeveloper._id);
            }
        }

        // Update project with developer references
        savedProject.developers = developerIds;
        return savedProject.save();
    }

    async getProjects(): Promise<Project[]> {
        return this.projectModel.find().populate('developers').exec();
    }

    async getProjectById(id: string): Promise<Project | null> {
        return this.projectModel.findById(id).populate('developers').exec();
    }

    async createDeveloper(developer: any): Promise<Developer> {
        // Create developer first
        const newDeveloper = new this.developerModel({
            name: developer.name,
            email: developer.email,
            projects: []
        });
        const savedDeveloper = await newDeveloper.save();

        // Create projects with developer reference
        let projectIds: any[] = [];
        if (developer.projects && developer.projects.length > 0) {
            for (const projectData of developer.projects) {
                const project = new this.projectModel({
                    name: projectData.name,
                    description: projectData.description,
                    developers: [savedDeveloper._id] // Add developer reference
                });
                const savedProject = await project.save();
                projectIds.push(savedProject._id);
            }
        }

        // Update developer with project references
        savedDeveloper.projects = projectIds;
        return savedDeveloper.save();
    }

    async getDevelopers(): Promise<Developer[]> {
        return this.developerModel.find().populate('projects').exec();
    }

    async getDeveloperById(id: string): Promise<Developer | null> {
        return this.developerModel.findById(id).populate('projects').exec();
    }
}
