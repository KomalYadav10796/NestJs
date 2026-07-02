import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectService } from './project.service';
import { Project } from './schemas/project.schema';
import { Developer } from './schemas/developer.schema';

@Controller('project')
export class ProjectController {
    constructor(private readonly projectService: ProjectService) {}

    @Post()
    async createProject(@Body() project: any): Promise<Project> {
        return this.projectService.createProject(project);
    }

    @Get()
    async getProjects(): Promise<Project[]> {
        return this.projectService.getProjects();
    }

    @Get(':id')
    async getProjectById(@Param('id') id: string): Promise<Project | null> {
        return this.projectService.getProjectById(id);
    }
}

@Controller('developer')
export class DeveloperController {
    constructor(private readonly projectService: ProjectService) {}

    @Post()
    async createDeveloper(@Body() developer: any): Promise<Developer> {
        return this.projectService.createDeveloper(developer);
    }

    @Get()
    async getDevelopers(): Promise<Developer[]> {
        return this.projectService.getDevelopers();
    }

    @Get(':id')
    async getDeveloperById(@Param('id') id: string): Promise<Developer | null> {
        return this.projectService.getDeveloperById(id);
    }
}
