export enum EActionType {
  SEARCH_REPOSITORIES = 'search_repositories',
  SEARCH_REPOSITORIES_SUCCESS = 'search_repositories_success',
  SEARCH_REPOSITORIES_ERROR = 'search_repositories_error',
}

interface ISearchRepositoriesAction {
  type: EActionType.SEARCH_REPOSITORIES;
}

interface ISearchRepositoriesSuccessAction {
  type: EActionType.SEARCH_REPOSITORIES_SUCCESS;
  payload: string[];
}

interface ISearchRepositoriesErrorAction {
  type: EActionType.SEARCH_REPOSITORIES_ERROR;
  payload: string;
}

export type TAction =
  | ISearchRepositoriesAction
  | ISearchRepositoriesSuccessAction
  | ISearchRepositoriesErrorAction;
