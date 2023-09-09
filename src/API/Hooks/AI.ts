import { AI_Response } from "../Model/AI.model"
import { useQuery } from "@apollo/client";
import { GET_Single_AI_Response } from "../GraphQL/AI.ql";


export const useGetSingleAIResponse = (id: string): AI_Response | undefined => {
    const {data } = useQuery(GET_Single_AI_Response, {variables: {id: id}})
    return data?.insert_ai_responses[0]
}