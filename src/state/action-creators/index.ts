import axios from 'axios';
import type { Dispatch } from 'redux';
import { EActionType, type TAction } from '../actions';

export const searchRepositories = (term: string) => {
  return async (dispatch: Dispatch<TAction>) => {
    dispatch({
      type: EActionType.SEARCH_REPOSITORIES,
    });

    try {
      const { data } = await axios.get(
        'https://registry.npmjs.org/-/v1/search',
        {
          params: {
            text: term,
          },
        }
      );

      const names = data.objects.map((result: any) => {
        return result.package.name;
      });

      dispatch({
        type: EActionType.SEARCH_REPOSITORIES_SUCCESS,
        payload: names,
      });
    } catch (err: any) {
      dispatch({
        type: EActionType.SEARCH_REPOSITORIES_ERROR,
        payload: err.message,
      });
    }
  };
};
