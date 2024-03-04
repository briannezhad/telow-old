import { AssistantCreateParams } from 'openai/resources/beta/assistants/assistants';

const Tools: (
  | AssistantCreateParams.AssistantToolsCode
  | AssistantCreateParams.AssistantToolsFunction
)[] = [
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
  {
    type: 'function',
    function: {
      name: 'google_analytics',
      description: 'Google Analytics Information',
      parameters: {
        type: 'object',
        properties: {
          google_analytics: {
            type: 'string',
            description: 'Google Analytics information.',
          },
        },
        required: ['ga_connect'],
      },
    },
  },
];

export default Tools;
