import { Instances } from "../../Model/Instances/Instances.model"
import { useQuery } from "@apollo/client";
import {GET_Instances} from '../../GraphQL/Instances/Instances.ql'

export const useGetInstances = (): Instances[] | undefined => {
    const { data }  = useQuery(GET_Instances)
    return data?.instances
}