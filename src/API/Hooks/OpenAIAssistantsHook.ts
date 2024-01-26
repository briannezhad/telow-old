import { OpenAIAssistant } from "../Model/OpenAIAssistantModel"
import { useQuery } from "@apollo/client";
import { GET_OpenAI_Assistant } from "../GraphQL/OpenAIAssistantsGraphQL";


export const useGetOpenAIAssistant = (instance_id: string): OpenAIAssistant | undefined => {
    const {data } = useQuery(GET_OpenAI_Assistant, {variables: {id: instance_id}})
    return data?.openai_assistants[0]
}