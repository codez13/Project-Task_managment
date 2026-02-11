import { prisma } from "../config/db.js";

// Create a new team (ADMIN only)
const createTeam = async (req, res) => {
  try {
    const { name } = req.body;

    const team = await prisma.team.create({
      data: { name }
    });

    res.status(201).json({ message: "Team created", team });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all teams (ADMIN only)
const getAllTeams = async (req, res) => {
  try {
    const teams = await prisma.team.findMany({
      include: {
        users: {
          select: { id: true, name: true, email: true, role: true },
        },
        projects: true
      }
    });

    res.json(teams);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Optional: Assign user to team
const assignUserToTeam = async (req, res) => {
  try {
    const { userId } = req.body;
    const { teamId } = req.params;

    const user = await prisma.user.update({
      where: { id: Number(userId) },
      data: { teamId: Number(teamId) },
    });

    res.json({ message: "User assigned to team", user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export { createTeam, getAllTeams, assignUserToTeam };
