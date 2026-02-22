import { CompetitionParticipant, ICompetition } from "../models/competition.model";
import { IcompetitionRepository } from "../repositories/competition.repositroy";

export interface IcompetitionService{
    createCompetition(competitionData: ICompetition):Promise<void>
    getCompetition(id:string):Promise<ICompetition|null>
    getAllCompetitions():Promise<ICompetition[]>
    deleteCompetition(id:string):Promise<boolean>
    createCompetitionParticipant(competitionId:string, participantId:string):Promise<void>
    getCompetitionParticipants(competitionId:string):Promise<CompetitionParticipant[]>
    deleteCompetitionParticipant(competitionId:string, participantId:string):Promise<boolean>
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
    async createCompetitionParticipant(competitionId:string, participantId:string): Promise<void> {
        await this.competitionRepository.createCompetitionParticipant(competitionId, participantId)
    }
    async getCompetitionParticipants(competitionId:string): Promise<CompetitionParticipant[]> {
        return await this.competitionRepository.getCompetitionParticipants(competitionId)
    }
    async deleteCompetitionParticipant(competitionId:string, participantId:string): Promise<boolean> {
        return await this.competitionRepository.deleteCompetitionParticipant(competitionId, participantId)
    }
}   