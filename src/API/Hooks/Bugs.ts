import { Bug } from "../Model/Bugs.model"
import { useQuery } from "@apollo/client";
import {GET_Bugs_Per_Instance, GET_Single_Bug} from '../GraphQL/Bugs.ql'

export const useGetInstanceBugs = (instance_id?: string): Bug[] | undefined => {
    const { data }  = useQuery(GET_Bugs_Per_Instance, {variables: {instance_id: instance_id}})
    return data?.reports
}


export const useGetSingleBug = (id: number): Bug => {
    const {data } = useQuery(GET_Single_Bug, {variables: {id: id}})
    return data?.reports[0]
}