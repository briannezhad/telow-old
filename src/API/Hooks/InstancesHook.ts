import { Instances } from "../Model/InstancesModel"
import { useQuery } from "@apollo/client";
import {GET_Instances, GET_Single_Instance} from '../GraphQL/InstancesGraphQL'

export const useGetInstances = (): Instances[] | undefined => {
    const { data }  = useQuery(GET_Instances)
    return data?.instances
}

export const useGetSingleInstance = (id: string): Instances | undefined => {
    const {data } = useQuery(GET_Single_Instance, {variables: {id: id}})
    return data?.instances[0]
}