import { FC, useEffect, useState } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Box, Text } from '@chakra-ui/react';
// eslint-disable-next-line import/no-extraneous-dependencies
import axios from 'axios';
/* eslint-disable */
import { OllamaFunctions } from 'langchain/experimental/chat_models/ollama_functions';
import {
  ChatPromptTemplate,
  MessagesPlaceholder,
} from '@langchain/core/prompts';
/* eslint-enable */
import { useGetGAConnect } from '../../../../../API/Hooks/Connects/GAHook';
import useActiveInstanceStore from '../../../../../States/instancesStore';
import { GAConnect, GAParams } from '../../../../../API/Model/Connects/GAModel';
import BasicColumns from '../Charts/BasicColumns/BasicColumns';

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

type TransformedRow = {
  dimensions: Record<string, string>;
  metrics: Record<string, string>;
};

const GAConnectWidget: FC = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const getGAConnects = useGetGAConnect(activeInstance!.id);
  const [choosenDimension, setChoosenDimension] = useState<string>('');
  const [gaData, setGAData] = useState<TransformedRow[]>([]);

  const parseChatMessageForGAParameters = async (
    message: string
  ): Promise<GAParams> => {
    const today = new Date();
    const formatDate = (date: { toISOString: () => string }) =>
      date.toISOString().split('T')[0];

    const functionalModel = new OllamaFunctions({
      temperature: 0.001,
      baseUrl: import.meta.env.VITE_OLLAMA_HOST as string,
      model: 'wizardlm2:7b-q5_K_M',
    }).bind({
      functions: [
        {
          name: 'generative_google_analytics',
          description: 'Get random Google Analytics 4 query parameters',
          parameters: {
            type: 'object',
            properties: {
              metrics: {
                type: 'array',
                items: {
                  type: 'string',
                },
                // eslint-disable-next-line @typescript-eslint/no-use-before-define
                description: `${DefinedMetrics}. JSON ["metric1", "metric2", ...]`,
              },
              dimensions: {
                type: 'array',
                items: {
                  type: 'string',
                },
                // eslint-disable-next-line @typescript-eslint/no-use-before-define
                description: `${DefinedDemensions}, JSON ["dimension1", "dimension2", ...]`,
              },
              startDate: {
                type: 'string',
                description: 'YYYY-MM-DD. without parantesis.',
              },
              endDate: {
                type: 'string',
                description: 'YYYY-MM-DD. without parantesis',
              },
            },
            required: ['instance'],
          },
        },
      ],
    });

    const prompt = ChatPromptTemplate.fromMessages([
      ['system', `today date is ${formatDate(today)}`],
      ['human', '{input}'],
    ]);

    const telowFunc = prompt.pipe(functionalModel);

    try {
      const response = await telowFunc.invoke({
        input: message,
      });

      if (!response || !response.additional_kwargs.function_call?.arguments) {
        console.error(
          'GA metrics and dimensions response is empty or malformed'
        );
      }

      const parsedResponse = JSON.parse(
        response.additional_kwargs.function_call?.arguments as string
      );

      if (!parsedResponse.metrics || !parsedResponse.dimensions) {
        console.error('Parsed response is missing required fields.');
      }

      setChoosenDimension(parsedResponse.dimensions[0]);

      return parsedResponse;
    } catch (error) {
      console.error('Error parsing chat message for parameters:', error);
      throw error;
    }
  };
  /* eslint-disable */
  const queryGoogleAnalytics = async (
    gaConnect: GAConnect,
    message: string
  ) => {
    if (!gaConnect) {
      return 'You must connect to Google Analytics first.';
    }

    try {
      const gaParams = await parseChatMessageForGAParameters(message);

      if (
        !Array.isArray(gaParams.metrics) ||
        !Array.isArray(gaParams.dimensions)
      ) {
        throw new Error(
          "GA parameters 'metrics' or 'dimensions' are not arrays."
        );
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
      if (!authResponse.data || !authResponse.data.access_token) {
        console.error('Failed to obtain access token from Google OAuth');
        return 'Error: Failed to authenticate with Google Analytics.';
      }

      const accessToken = authResponse.data.access_token;

      const gaResponse = await axios.post(
        `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
        {
          dateRanges: [
            { startDate: gaParams.startDate, endDate: gaParams.endDate },
          ],
          metrics: gaParams.metrics.map((metric) => ({ name: metric })),
          dimensions: [
            {
              name: gaParams.dimensions[
                Math.floor(Math.random() * gaParams.dimensions.length)
              ],
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!gaResponse.data) {
        console.error('Google Analytics response is empty or malformed');
      }

      setGAData(transformDataset(gaResponse.data));
    } catch (error) {
      console.error(`Error: ${error}`);
      return `Error: Failed to query Google Analytics --> ${error}`;
    }
  };
  /* eslint-enable */

  const transformDataset: (data: Data) => TransformedRow[] = (data) => {
    if (!data.rows || !Array.isArray(data.rows)) {
      queryGoogleAnalytics(
        getGAConnects,
        'Pick 3 random metrics from listed and 10 dimensions from the list, the list is seprated by , and provide me data for past 30 day'
      );
      return [];
    }

    try {
      return data.rows.map((row) => {
        const transformed: TransformedRow = {
          dimensions: {},
          metrics: {},
        };

        row.dimensionValues.forEach((dimension, index) => {
          const headerName = data.dimensionHeaders[index]?.name;
          if (headerName) {
            transformed.dimensions[headerName] = dimension.value;
          }
        });

        row.metricValues.forEach((metric, index) => {
          const headerName = data.metricHeaders[index]?.name;
          if (headerName) {
            transformed.metrics[headerName] = metric.value;
          }
        });

        return transformed;
      });
    } catch (error) {
      throw new Error(`Failed to transform Google Analytics dataset. ${error}`);
    }
  };

  useEffect(() => {
    if (!getGAConnects) return;
    queryGoogleAnalytics(
      getGAConnects,
      'Pick 3 random metrics from listed and 10 dimensions from the list, the list is seprated by , and provide me data for past 30 days'
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getGAConnects]);

  return (
    <Box display="flex">
      {getGAConnects ? (
        <BasicColumns
          data={gaData}
          title={`${choosenDimension}`}
          description="The chart below was created using artificial intelligence to provide deeper insights into your Google Analytics Metrics & Dimensions. (30 Days Focus)"
        />
      ) : (
        <Box>
          <Text>Google Analytics Account not Connected</Text>
        </Box>
      )}
    </Box>
  );
};

export default GAConnectWidget;

/**
 * Dimensions Value / API Names
 */

const DefinedDemensions = `
achievementId,adFormat,adSourceName,adUnitName,appVersion,audienceId,audienceName,audienceResourceName,brandingInterest,browser,campaignId,campaignName,character,city,cityId,cohort,cohortNthDay,cohortNthMonth,cohortNthWeek,contentGroup,contentId,contentType,continent,continentId,country,countryId,currencyCode,date,dateHour,dateHourMinute,day,dayOfWeek,dayOfWeekName,defaultChannelGroup,deviceCategory,deviceModel,eventName,fileExtension,fileName,firstSessionDate,firstUserCampaignId,firstUserCampaignName,firstUserDefaultChannelGroup,firstUserGoogleAdsAccountName,firstUserGoogleAdsAdGroupId,firstUserGoogleAdsAdGroupName,firstUserGoogleAdsAdNetworkType,firstUserGoogleAdsCampaignId,firstUserGoogleAdsCampaignName,firstUserGoogleAdsCampaignType,firstUserGoogleAdsCreativeId,firstUserGoogleAdsCustomerId,firstUserGoogleAdsKeyword,firstUserGoogleAdsQuery,firstUserManualAdContent,firstUserManualTerm,firstUserMedium,firstUserPrimaryChannelGroup,firstUserSource,firstUserSourceMedium,firstUserSourcePlatform,fullPageUrl,googleAdsAccountName,googleAdsAdGroupId,googleAdsAdGroupName,googleAdsAdNetworkType,googleAdsCampaignId,googleAdsCampaignName,googleAdsCampaignType,googleAdsCreativeId,googleAdsCustomerId,googleAdsKeyword,googleAdsQuery,groupId,hostName,hour,isConversionEvent,isoWeek,isoYear,isoYearIsoWeek,itemAffiliation,itemBrand,itemCategory,itemCategory2,itemId,itemListId,itemListName,itemListPosition,itemLocationID,itemName,itemPromotionCreativeName,itemPromotionCreativeSlot,itemPromotionId,itemPromotionName,itemVariant,landingPage,landingPagePlusQueryString,language,languageCode,level,linkClasses,linkDomain,linkId,linkText,linkUrl,manualAdContent,manualTerm,medium,method,minute,mobileDeviceBranding,mobileDeviceMarketingName,mobileDeviceModel,month,newVsReturning,nthDay,operatingSystem,operatingSystemVersion,operatingSystemWithVersion,orderCoupon,outbound,pageLocation,pagePath,pagePathPlusQueryString,pageReferrer,pageTitle,percentScrolled,platform,platformDeviceCategory,primaryChannelGroup,region,screenResolution,searchTerm,sessionCampaignId,shippingTier,signedInWithUserId,source,sourceMedium,sourcePlatform,streamId,streamName,testDataFilterId,testDataFilterName,transactionId,unifiedPagePathScreen,userAgeBracket,userGender,videoProvider,videoTitle,videoUrl,virtualCurrencyName,visible,week,year,yearMonth,yearWeek
`;

/**
 * Metrics Value / API Names
 */

const DefinedMetrics = `
active1DayUsers,active28DayUsers,active7DayUsers,activeUsers,adUnitExposure,addToCarts,advertiserAdClicks,advertiserAdCost,advertiserAdCostPerClick,advertiserAdCostPerConversion,advertiserAdImpressions,averagePurchaseRevenue,averagePurchaseRevenuePerPayingUser,averagePurchaseRevenuePerUser,averageRevenuePerUser,averageSessionDuration,bounceRate,cartToViewRate,checkouts,cohortActiveUsers,cohortTotalUsers,conversions,crashAffectedUsers,crashFreeUsersRate,dauPerMau,dauPerWau,ecommercePurchases,engagedSessions,engagementRate,eventCount,eventCountPerUser,eventValue,eventsPerSession,firstTimePurchaserConversionRate,firstTimePurchasers,firstTimePurchasersPerNewUser,grossItemRevenue,grossPurchaseRevenue,itemDiscountAmount,itemListClickEvents,itemListClickThroughRate,itemListViewEvents,itemPromotionClickThroughRate,itemRefundAmount,itemRevenue,itemViewEvents,itemsAddedToCart,itemsCheckedOut,itemsClickedInList,itemsClickedInPromotion,itemsPurchased,itemsViewed,itemsViewedInList,itemsViewedInPromotion,newUsers,organicGoogleSearchAveragePosition,organicGoogleSearchClickThroughRate,organicGoogleSearchClicks,organicGoogleSearchImpressions,promotionClicks,promotionViews,publisherAdClicks,publisherAdImpressions,purchaseRevenue,purchaseToViewRate,purchaserConversionRate,refundAmount,returnOnAdSpend,screenPageViews,screenPageViewsPerSession,screenPageViewsPerUser,scrolledUsers,sessionConversionRate,sessions,sessionsPerUser,shippingAmount,taxAmount,totalAdRevenue,totalPurchasers,totalRevenue,totalUsers,transactions,transactionsPerPurchaser,userConversionRate,userEngagementDuration,wauPerMau`;
