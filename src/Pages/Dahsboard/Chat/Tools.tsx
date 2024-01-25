export const Tools = () => {
    return [
        {
            'type': 'code_interpreter'
        },
        {
            "type": "function",
            "function": {
              "name": "instance",
              "description": "Get Instance Information",
              "parameters": {
                "type": "object",
                "properties": {
                    "instance_id": {
                        "type": "string",
                        "description": "A unique identifier for the instance."
                    },
                    "reports": {
                        "type": "string",
                        "description": "List of reported items."
                    },
                    
                },
                "required": [
                    "instance_id",
                ]
              }
            }
        }
    ]
}