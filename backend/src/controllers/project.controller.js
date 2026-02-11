// src/controllers/project.controller.js
import { prisma } from "../config/db.js"; // make sure prisma is exported from db.js

// Create a project (PROJECT_MANAGER only)
export const createProject = async (req, res) => {
  try {
    const { name, description, teamId, startDate, endDate } = req.body;
    const managerId = req.user.id;

    const project = await prisma.project.create({
      data: {
        name,
        description,
        status: "PLANNED",
        teamId: Number(teamId),
        managerId,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
      },
    });

    res.status(201).json({ message: "Project created", project });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all projects (ADMIN sees all, PROJECT_MANAGER sees own)
export const getAllProjects = async (req, res) => {
  try {
    let projects;
    if (req.user.role === "ADMIN") {
      projects = await prisma.project.findMany({
        include: {
          tasks: true,
          team: { select: { id: true, name: true } },
        },
      });
    } else if (req.user.role === "PROJECT_MANAGER") {
      projects = await prisma.project.findMany({
        where: { managerId: req.user.id },
        include: {
          tasks: true,
          team: { select: { id: true, name: true } },
        },
      });
    } else {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get single project by ID
export const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;
    const project = await prisma.project.findUnique({
      where: { id: Number(id) },
      include: { tasks: true, team: true },
    });

    if (!project) return res.status(404).json({ message: "Project not found" });

    if (req.user.role === "PROJECT_MANAGER" && project.managerId !== req.user.id) {
      return res.status(403).json({ message: "Forbidden" });
    }

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
