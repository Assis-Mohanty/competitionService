import express from 'express';
import pingRouter from './ping.router';
import competitionRouter from './compitition.router';

const v1Router = express.Router();



v1Router.use('/ping',  pingRouter);
v1Router.use('/competitions', competitionRouter);
export default v1Router;