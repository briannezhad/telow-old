import axios from 'axios';
import { GAConnect, GAParams } from '../../../../../../API/Model/Connects/GAModel';
import { MessageModel } from '@chatscope/chat-ui-kit-react';
import OpenAI from 'openai';


type DimensionHeader = {
  name: string;
};

type MetricHeader = {
  name: string;
  type: string;
};

type Row = {
  dimensionValues: Array<{ value: string }>;
  metricValues: Array<{ value: string }>;
};

type Data = {
  dimensionHeaders: DimensionHeader[];
  metricHeaders: MetricHeader[];
  rows: Row[];
};

type TransformedRow = Record<string, string>;

const transformDataset: (data: Data) => TransformedRow[] = (data) => {
  return data.rows.map((row) => {
    const transformed: TransformedRow = {};

    row.dimensionValues.forEach((dimension, index) => {
      const headerName = data.dimensionHeaders[index]?.name;
      if (headerName) {
        transformed[headerName] = dimension.value;
      }
    });

    row.metricValues.forEach((metric, index) => {
      const headerName = data.metricHeaders[index]?.name;
      if (headerName) {
        transformed[headerName] = metric.value;
      }
    });

    return transformed;
  });
};

/**
 * Google Analytics API Query
 * @param gaConnect
 * @param message
 * @returns
 */
const queryGoogleAnalytics = async (
  gaConnect: GAConnect,
  message: MessageModel,
  previousMessages: MessageModel[] 
): Promise<string> => {
  console.log(previousMessages)
  if (!gaConnect) {
    return 'You must connect to Google Analytics first.';
  }

  const openAIKey = import.meta.env.VITE_OPENAI_API_KEY;
  const openai = new OpenAI({
    apiKey: openAIKey,
    dangerouslyAllowBrowser: true,
  });

  const parseChatMessageForGAParameters = async (message: MessageModel): Promise<GAParams> => {
    console.log('The Message: ', message.message);
    try {
      // Assuming message.message is the text content of the MessageModel
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo", // Adjust the model as needed
        messages: [
          {
            role: "system",
            content: `Extract Google Analytics 4 (GA4) query parameters from the user's request based on the API schema (https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema), considering any context from previous messages. Return only the parameters as a strictly valid JSON object, without any additional text or explanations. The JSON object must strictly follow JSON syntax, with keys and string values in double quotes, properly separated by commas. Include metrics, dimensions, startDate, and endDate.`,
          },
          {
            role: "user",
            content: message.message, // The current user's message
          },
          ...previousMessages.map((prevMessage) => ({
            role: 'user',
            content: prevMessage.message,
          })),
          {
            role: 'assistant',
            content: "Directly provide a JSON object in response to the user's latest message, considering the context of previous conversations. The JSON should only contain the extracted Google Analytics 4 query parameters, without any prefatory text, explanations, or markdown. Example structure: {\"metrics\":[\"activeUsers\"],\"dimensions\":[\"date\"],\"startDate\":\"2023-01-01\",\"endDate\":\"2024-03-25\"}.",
          },
        ],              
        temperature: 0.5,
        max_tokens: 200,
        top_p: 1.0,
        frequency_penalty: 0.0,
        presence_penalty: 0.0,
      });
  
      // Assuming the response is correctly formatted as JSON in the expected structure
      const parsedResponse = JSON.parse(response.choices[0].message.content);
      console.log('OpenAI Response: ', parsedResponse);
  
      // Basic validation to ensure necessary fields are present
      if (!parsedResponse.metrics || !parsedResponse.dimensions) {
        throw new Error("Parsed response is missing required fields.");
      }
  
      return parsedResponse;
    } catch (error) {
      console.error('Error parsing chat message for parameters:', error);
      throw error;
    }
  };

  try {
    const gaParams = await parseChatMessageForGAParameters(message);

    if (!gaParams.metrics || !gaParams.dimensions) {
      throw new Error("GA parameters are missing metrics or dimensions.");
    }

    const url: string = 'https://oauth2.googleapis.com/token';
    const params = new URLSearchParams({
      client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
      client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: gaConnect.refresh_token,
    });

    const authResponse = await axios.post(url, params.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    const accessToken = authResponse.data.access_token;

    const gaResponse = await axios.post(
      `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
      {
        dateRanges: [{ startDate: gaParams.startDate, endDate: gaParams.endDate }],
        metrics: gaParams.metrics.map((metric) => ({ name: metric })),
        dimensions: gaParams.dimensions.map((dimension) => ({ name: dimension })),
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );

    console.log(JSON.stringify(transformDataset(gaResponse.data)));
    return JSON.stringify(transformDataset(gaResponse.data));
  } catch (error) {
    console.error(`Error: Failed to query Google Analytics --> ${error}`);
    return `Error: Failed to query Google Analytics --> ${error}`;
  }
};

export default queryGoogleAnalytics;
