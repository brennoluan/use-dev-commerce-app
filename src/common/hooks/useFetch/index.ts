import { useEffect, useState } from "react";
import Http from "../../../common/lib/httpClient";
import { IHttp } from "../../../common/lib/httpClient/http.interface";

type fetchResult<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
};

const useFetch = <T>(url: string): fetchResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const http: IHttp = Http();

  useEffect(() => {
    setIsLoading(true);
    http
      .get<T>(url)
      .then((response) => {
        setData(response);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, [url]);

  return { data, isLoading, error };
};

export default useFetch;
