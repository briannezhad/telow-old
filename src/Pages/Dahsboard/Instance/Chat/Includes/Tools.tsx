import { AssistantCreateParams } from 'openai/resources/beta/assistants/assistants';
import GA from './AI:Tools/GA';
import Instance from './AI:Tools/Instance';

const Tools: (
  | AssistantCreateParams.AssistantToolsCode
  | AssistantCreateParams.AssistantToolsFunction
)[] = [Instance(), GA()];

export default Tools;
