import { Bug } from "../Model/Bugs.model"
import { useQuery } from "@apollo/client";
import {GET_Bugs_Per_Instance} from '../GraphQL/Bugs.ql'

export const useGetInstanceBugs = (instance_id?: string): Bug[] | undefined => {
    const { data }  = useQuery(GET_Bugs_Per_Instance, {variables: {instance_id: instance_id}})
    return data?.bugs
}