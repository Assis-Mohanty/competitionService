import { ICompetition } from "../models/competition.model";
import { Request, Response } from "express";
import { CompetitionService } from "../services/competition.services";
import { CompetitionRepository } from "../repositories/competition.repositroy";

const competitionService = new CompetitionService(new CompetitionRepository())
export async function createCompetition(req: Request, res: Response): Promise<void> {
    const competitionData: ICompetition = req.body;
    await competitionService.createCompetition(competitionData)
    res.status(201).json({ message: "Competition created successfully" })
}

export async function getCompetition(req: Request, res: Response): Promise<void> {
    const competitionId: string = req.params.id;
    const competition = await competitionService.getCompetition(competitionId)
    res.status(200).json(competition)
}

export async function getAllCompetitions(req: Request, res: Response): Promise<void> {
    const competitions = await competitionService.getAllCompetitions()
    res.status(200).json(competitions)
}

export async function deleteCompetition(req: Request, res: Response): Promise<void> {
    const competitionId: string = req.params.id;
    await competitionService.deleteCompetition(competitionId)
    res.status(200).json({ message: "Competition deleted successfully" })
}

export async function createCompetitionParticipant(req: Request, res: Response): Promise<void> {
    const competitionId: string = req.params.id;
    const participantId: string = req.body.participantId;
    await competitionService.createCompetitionParticipant(competitionId, participantId)
    res.status(201).json({ message: "Competition participant created successfully" })
}

export async function getCompetitionParticipants(req: Request, res: Response): Promise<void> {
    const competitionId: string = req.params.id;
    const participants = await competitionService.getCompetitionParticipants(competitionId)
    res.status(200).json(participants)
}

export async function deleteCompetitionParticipant(req: Request, res: Response): Promise<void> {
    const competitionId: string = req.params.id;
    const participantId: string = req.body.participantId;
    await competitionService.deleteCompetitionParticipant(competitionId, participantId)
    res.status(200).json({ message: "Competition participant deleted successfully" })
}