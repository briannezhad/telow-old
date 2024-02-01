import { AssistantCreateParams } from 'openai/resources/beta/assistants/assistants';

const Tools: (
  | AssistantCreateParams.AssistantToolsCode
  | AssistantCreateParams.AssistantToolsFunction
)[] = [
  {
    type: 'code_interpreter',
  },
  {
    type: 'function',
    function: {
      name: 'instance',
      description: 'Get Instance Information',
      parameters: {
        type: 'object',
        properties: {
          instance: {
            type: 'string',
            description: 'A unique identifier for the instance.',
          },
          bugs: {
            type: 'string',
            description: 'List of reported items.',
          },
        },
        required: ['instance'],
      },
    },
  },
];

export default Tools;
