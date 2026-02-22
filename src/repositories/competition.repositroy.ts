import { ComepetitionParticipant, Competition, CompetitionParticipant, ICompetition} from "../models/competition.model";

export interface IcompetitionRepository{
    createCompetition(competitionData : ICompetition):Promise<void>
    getCompetition(id : string):Promise<ICompetition|null>
    getAllCompetitions():Promise<ICompetition[]>
    deleteCompetitions(id:string):Promise<boolean>
    createCompetitionParticipant(competitionId:string, participantId:string):Promise<void>
    getCompetitionParticipants(competitionId:string):Promise<CompetitionParticipant[]>
    deleteCompetitionParticipant(competitionId:string, participantId:string):Promise<boolean>
}

export class CompetitionRepository implements IcompetitionRepository{
    async createCompetition(competitionData: ICompetition): Promise<void> {
        const competition = await new Competition(competitionData)
        competition.save()
    }
    async getCompetition(id: string): Promise<ICompetition | null> {
        return await Competition.findById(id)
    }
    async getAllCompetitions(): Promise<ICompetition[]> {
        return await Competition.find()
    }
    async deleteCompetitions(id: string): Promise<boolean> {
        const result = await Competition.findByIdAndDelete(id);
        return result !=null
    }
    async createCompetitionParticipant(competitionId:string, participantId:string): Promise<void> {
        const competitionParticipant = await new ComepetitionParticipant({competitionId, participantId, joinedAt:new Date()})
        await competitionParticipant.save()
    }
    async getCompetitionParticipants(competitionId:string): Promise<CompetitionParticipant[]> {
        return await ComepetitionParticipant.find({competitionId})
    }
    async deleteCompetitionParticipant(competitionId:string, participantId:string): Promise<boolean> {
        const result = await ComepetitionParticipant.findByIdAndDelete({competitionId, participantId})
        return result !=null
    }
}