import axios from "axios";
import { serverConfig } from "../config";

export async function submitSolution(problemId: string, competitionId: string, code: string, language: string, userId: string): Promise<void> {
    const response = await axios.post(`${serverConfig.SUBMISSION_SERVICE_URL}/`, {
        problemId,
        competitionId,
        code,
        language,
    }, {
        headers: {
            'x-user-id': userId
        }
    })
    return response.data
}
export async function getSubmissionResult(submissionId: string): Promise<void> {
    const response = await axios.get(`${serverConfig.SUBMISSION_SERVICE_URL}/submissions/${submissionId}`)
    return response.data
}