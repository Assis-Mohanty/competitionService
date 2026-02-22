import mongoose, { Schema } from "mongoose";

export interface CompetitionModel{
    title:string
    startTime:Date;
    endTime:Date;
    freezeTime?:Date;
    problemIds:string[];
    createdAt:Date;
}

export interface CompetitionParticipant {
  competitionId: string;
  userId: string;
  joinedAt: Date;
}

const competitionSchema= new Schema<CompetitionModel>({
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

export const Competition = mongoose.model<CompetitionModel>('Competition',competitionSchema)
export const ComepetitionParticipant = mongoose.model<CompetitionParticipant>('CompetitionParticipant',competitionParticipantSchema)

