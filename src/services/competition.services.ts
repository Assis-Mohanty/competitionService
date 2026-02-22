import { CompetitionParticipant, ICompetition } from "../models/competition.model";
import { IcompetitionRepository } from "../repositories/competition.repositroy";
import { submitSolution } from "../utils/submissionService.utils";

export interface IcompetitionService{
    createCompetition(competitionData: ICompetition):Promise<void>
    getCompetition(id:string):Promise<ICompetition|null>
    getAllCompetitions():Promise<ICompetition[]>
    deleteCompetition(id:string):Promise<boolean>
    createCompetitionParticipant(competitionId:string, participantId:string):Promise<void>
    getCompetitionParticipants(competitionId:string):Promise<CompetitionParticipant[]>
    deleteCompetitionParticipant(competitionId:string, participantId:string):Promise<boolean>
    submitInCompetition(problemId:string, competitionId:string, code:string, language:string, userId:string):Promise<void>
}

export class CompetitionService implements IcompetitionService{
    constructor(private competitionRepository: IcompetitionRepository){}
    async createCompetition(competitionData: ICompetition): Promise<void> {
        await this.competitionRepository.createCompetition(competitionData)
    }
    async getCompetition(id:string): Promise<ICompetition|null> {
        return await this.competitionRepository.getCompetition(id)
    }
    async getAllCompetitions(): Promise<ICompetition[]> {
        return await this.competitionRepository.getAllCompetitions()
    }
    async deleteCompetition(id:string): Promise<boolean> {
        return await this.competitionRepository.deleteCompetitions(id)
    }
    async getProblems(competitionId:string): Promise<string[]> {
        const competition = await this.competitionRepository.getCompetition(competitionId)
        return competition?.problemIds || []
    }
    async createCompetitionParticipant(competitionId:string, participantId:string): Promise<void> {
        return await this.competitionRepository.createCompetitionParticipant(competitionId, participantId)
    }
    async getCompetitionParticipants(competitionId:string): Promise<CompetitionParticipant[]> {
        return await this.competitionRepository.getCompetitionParticipants(competitionId)
    }
    async deleteCompetitionParticipant(competitionId:string, participantId:string): Promise<boolean> {
        return await this.competitionRepository.deleteCompetitionParticipant(competitionId, participantId)
    }
    async submitInCompetition(problemId:string, competitionId:string, code:string, language:string, userId:string): Promise<void> {
        try{
            const competition = await this.getCompetition(competitionId);
            if (!competition) throw new Error("Competition not found");
         
            const now = new Date();
         
            if (now < competition.startTime)
               throw new Error("Competition not started");
         
            if (now > competition.endTime)
               throw new Error("Competition ended");
         
            const exists = await this.competitionRepository.existsParticipant(competitionId, userId)
            if (!exists) throw new Error("User not joined");
            await submitSolution(problemId, competitionId, code, language, userId)
        } catch (error) {
            throw error;
        }
    }
}