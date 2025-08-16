import { EActionType, type TAction } from '../actions';

interface RepositoriesState {
  loading: boolean;
  error: string | null;
  data: string[];
}

const reducer = (
  state: RepositoriesState,
  action: TAction
): RepositoriesState => {
  switch (action.type) {
    case EActionType.SEARCH_REPOSITORIES:
      return { loading: true, error: null, data: [] };
    case EActionType.SEARCH_REPOSITORIES_SUCCESS:
      return { loading: false, error: null, data: action.payload };
    case EActionType.SEARCH_REPOSITORIES_ERROR:
      return { loading: false, error: action.payload, data: [] };
    default:
      return state;
  }
};

export default reducer;
