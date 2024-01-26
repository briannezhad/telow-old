import { Bug } from "../Model/BugsModel"
import { useQuery } from "@apollo/client";
import {GET_Bugs_Per_Instance, GET_Single_Bug} from '../GraphQL/BugsGraphQL'
import { useEffect, useState } from "react";

export const useGetInstanceBugs = (instance_id?: string): Bug[] | undefined => {
    const { data }  = useQuery(GET_Bugs_Per_Instance, {variables: {instance_id: instance_id}})
    return data?.bugs
}


export const useGetSingleBug = (id: number | undefined): Bug | null => {
    const [bug, setBug] = useState<Bug | null>(null);
  
    const { data, loading, error } = useQuery(GET_Single_Bug, {
      variables: { id: id },
      skip: id === undefined || id === null, // Skip the query if id is not valid
    });
  
    useEffect(() => {
      if (data && !loading && !error) {
        setBug(data.bugs[0]);
      }
    }, [data, loading, error]);
  
    return bug;
  };