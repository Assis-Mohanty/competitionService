import express from 'express';
import { createCompetition, getCompetition, getAllCompetitions, deleteCompetition, createCompetitionParticipant, getCompetitionParticipants, deleteCompetitionParticipant, submitInCompetition } from '../../controllers/competition.controller';

const competitionRouter = express.Router();

competitionRouter.post('/', createCompetition);
competitionRouter.get('/:id', getCompetition);
competitionRouter.get('/', getAllCompetitions);
competitionRouter.delete('/:id', deleteCompetition);
competitionRouter.post('/:id/participants', createCompetitionParticipant);
competitionRouter.get('/:id/participants', getCompetitionParticipants);
competitionRouter.delete('/:id/participants', deleteCompetitionParticipant);
competitionRouter.post('/:id/submit', submitInCompetition);
export default competitionRouter;