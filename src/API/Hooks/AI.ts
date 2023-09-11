import { AI_Response } from "../Model/AI.model"
import { useQuery } from "@apollo/client";
import { GET_Single_AI_Response, GET_Single_AI_Response_By_Bug_ID } from "../GraphQL/AI.ql";


export const useGetSingleAIResponse = (id: string): AI_Response | undefined => {
    const {data } = useQuery(GET_Single_AI_Response, {variables: {id: id}})
    return data?.insert_ai_responses[0]
}

export const useGetSingleAIResponseByBugID = (bug_id?: string): AI_Response | undefined => {
    const {data } = useQuery(GET_Single_AI_Response_By_Bug_ID, {variables: {bug_id: bug_id}})
    return data?.ai_responses[0]
}