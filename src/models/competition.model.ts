import mongoose, { Schema } from "mongoose";

export interface ICompetition{
    title:string
    startTime:Date;
    endTime:Date;
    problemIds:string[];
    createdAt:Date;
}

export interface CompetitionParticipant {
  competitionId: string;
  userId: string;
  joinedAt: Date;
}

const competitionSchema= new Schema<ICompetition>({
    title:{
        type:String,
        required:true
    },
    startTime:{
        type: Date,
        required:true
    },
    endTime:{
        type:Date,
        required:true
    },
    problemIds:{
        type:[String],
        required:true
    },
    createdAt:{
        type:Date,
        required:true
    }
})

const competitionParticipantSchema = new Schema<CompetitionParticipant>({
    competitionId:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    },
    joinedAt:{
        type:Date,
        required:true
    }
})

export const Competition = mongoose.model<ICompetition>('Competition',competitionSchema)
export const CompetitionParticipant = mongoose.model<CompetitionParticipant>('CompetitionParticipant',competitionParticipantSchema)
competitionParticipantSchema.index({ competitionId: 1, userId: 1 }, { unique: true })
competitionSchema.index({ startTime: 1, endTime: 1 }, { unique: true })

export interface SubmitCompetition {
    problemId: string;
    competitionId: string;
    code: string;
    language: string;
    userId: string;
}   

const submitCompetitionSchema = new Schema<SubmitCompetition>({
    problemId:{
        type:String,
        required:true
    },
    competitionId:{
        type:String,
        required:true
    },
    code:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    userId:{
        type:String,
        required:true
    }
})

export const SubmitCompetition = mongoose.model<SubmitCompetition>('SubmitCompetition',submitCompetitionSchema)
submitCompetitionSchema.index({ problemId: 1, competitionId: 1 }, { unique: true })