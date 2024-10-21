// eslint-disable-next-line import/no-extraneous-dependencies
import { DynamicStructuredTool } from '@langchain/core/tools';
// eslint-disable-next-line import/no-extraneous-dependencies
import { z } from 'zod';
import axios from 'axios';
import { GAConnect } from '../../../../../../API/Model/Connects/GAModel';

const GoogleAnalyticsTool = (gaConnect: GAConnect) => {
  const DefinedDemensions = `achievementId, adFormat, adSourceName, adUnitName, appVersion, audienceId, audienceName, audienceResourceName, brandingInterest, browser, campaignId, campaignName, character, city, cityId, cohort, cohortNthDay, cohortNthMonth, cohortNthWeek, contentGroup, contentId, contentType, continent, continentId, country, countryId, currencyCode, date, dateHour, dateHourMinute, day, dayOfWeek, dayOfWeekName, defaultChannelGroup, deviceCategory, deviceModel, eventName, fileExtension, fileName, firstSessionDate, firstUserCampaignId, firstUserCampaignName, firstUserDefaultChannelGroup, firstUserGoogleAdsAccountName, firstUserGoogleAdsAdGroupId, firstUserGoogleAdsAdGroupName, firstUserGoogleAdsAdNetworkType, firstUserGoogleAdsCampaignId, firstUserGoogleAdsCampaignName, firstUserGoogleAdsCampaignType, firstUserGoogleAdsCreativeId, firstUserGoogleAdsCustomerId, firstUserGoogleAdsKeyword, firstUserGoogleAdsQuery, firstUserManualAdContent, firstUserManualTerm, firstUserMedium, firstUserPrimaryChannelGroup, firstUserSource, firstUserSourceMedium, firstUserSourcePlatform, fullPageUrl, googleAdsAccountName, googleAdsAdGroupId, googleAdsAdGroupName, googleAdsAdNetworkType, googleAdsCampaignId, googleAdsCampaignName, googleAdsCampaignType, googleAdsCreativeId, googleAdsCustomerId, googleAdsKeyword, googleAdsQuery, groupId, hostName, hour, isConversionEvent, isoWeek, isoYear, isoYearIsoWeek, itemAffiliation, itemBrand, itemCategory, itemCategory2, itemCategory3, itemCategory4, itemCategory5, itemId, itemListId, itemListName, itemListPosition, itemLocationID, itemName, itemPromotionCreativeName, itemPromotionCreativeSlot, itemPromotionId, itemPromotionName, itemVariant, landingPage, landingPagePlusQueryString, language, languageCode, level, linkClasses, linkDomain, linkId, linkText, linkUrl, manualAdContent, manualTerm, medium, method, minute, mobileDeviceBranding, mobileDeviceMarketingName, mobileDeviceModel, month, newVsReturning, nthDay, nthHour, nthMinute, nthMonth, nthWeek, nthYear, operatingSystem, operatingSystemVersion, operatingSystemWithVersion, orderCoupon, outbound, pageLocation, pagePath, pagePathPlusQueryString, pageReferrer, pageTitle, percentScrolled, platform, platformDeviceCategory, primaryChannelGroup, region, screenResolution, searchTerm, sessionCampaignId, sessionSource, sessionSourceMedium, sessionSourcePlatform, shippingTier, signedInWithUserId, source, sourceMedium, sourcePlatform, streamId, streamName, testDataFilterId, testDataFilterName, transactionId, unifiedPagePathScreen, unifiedScreenName, userAgeBracket, userGender, videoProvider, videoTitle, videoUrl, virtualCurrencyName, visible, week, year, yearMonth, yearWeek`;
  const DefinedMetrics = `active1DayUsers, active28DayUsers, active7DayUsers, activeUsers, adUnitExposure, addToCarts, advertiserAdClicks, advertiserAdCost, advertiserAdCostPerClick, advertiserAdCostPerConversion, advertiserAdImpressions, averagePurchaseRevenue, averagePurchaseRevenuePerPayingUser, averagePurchaseRevenuePerUser, averageRevenuePerUser, averageSessionDuration, bounceRate, cartToViewRate, checkouts, cohortActiveUsers, cohortTotalUsers, conversions, crashAffectedUsers, crashFreeUsersRate, dauPerMau, dauPerWau, ecommercePurchases, engagedSessions, engagementRate, eventCount, eventCountPerUser, eventValue, eventsPerSession, firstTimePurchaserConversionRate, firstTimePurchasers, firstTimePurchasersPerNewUser, grossItemRevenue, grossPurchaseRevenue, itemDiscountAmount, itemListClickEvents, itemListClickThroughRate, itemListViewEvents, itemPromotionClickThroughRate, itemRefundAmount, itemRevenue, itemViewEvents, itemsAddedToCart, itemsCheckedOut, itemsClickedInList, itemsClickedInPromotion, itemsPurchased, itemsViewed, itemsViewedInList, itemsViewedInPromotion, newUsers, organicGoogleSearchAveragePosition, organicGoogleSearchClickThroughRate, organicGoogleSearchClicks, organicGoogleSearchImpressions, promotionClicks, promotionViews, publisherAdClicks, publisherAdImpressions, purchaseRevenue, purchaseToViewRate, purchaserConversionRate, refundAmount, returnOnAdSpend, screenPageViews, screenPageViewsPerSession, screenPageViewsPerUser, scrolledUsers, sessionConversionRate, sessions, sessionsPerUser, shippingAmount, taxAmount, totalAdRevenue, totalPurchasers, totalRevenue, totalUsers, transactions, transactionsPerPurchaser, userConversionRate, userEngagementDuration, wauPerMau`;
  /**
   * Transform the Google Analytics dataset into a more readable format.
   * @param data The Google Analytics dataset.
   * @returns {TransformedRow[]} The transformed dataset.
   */
  const transformDataset: (data: Data) => TransformedRow[] = (data) => {
    if (!data.rows || !Array.isArray(data.rows)) {
      const noDataMessageParts = [];
      if (data.dimensionHeaders && Array.isArray(data.dimensionHeaders)) {
        noDataMessageParts.push(
          `dimensions: ${data.dimensionHeaders.map((d) => d.name).join(', ')}`
        );
      }
      if (data.metricHeaders && Array.isArray(data.metricHeaders)) {
        noDataMessageParts.push(
          `metrics: ${data.metricHeaders.map((m) => m.name).join(', ')}`
        );
      }

      const noDataMessage =
        noDataMessageParts.length > 0
          ? `As of now, there is no data for ${noDataMessageParts.join(' and ')}`
          : 'As of now, there is no data available';

      return [{ QueryRespond: noDataMessage }];
    }

    try {
      return data.rows.map((row) => {
        const transformed: TransformedRow = {};

        if (data.dimensionHeaders && Array.isArray(data.dimensionHeaders)) {
          row.dimensionValues.forEach((dimension, index) => {
            const headerName = data.dimensionHeaders[index]?.name;
            if (headerName) {
              transformed[headerName] = dimension.value;
            }
          });
        }

        if (data.metricHeaders && Array.isArray(data.metricHeaders)) {
          row.metricValues.forEach((metric, index) => {
            const headerName = data.metricHeaders[index]?.name;
            if (headerName) {
              transformed[headerName] = metric.value;
            }
          });
        }

        return transformed;
      });
    } catch (error) {
      throw new Error(`Failed to transform Google Analytics dataset. ${error}`);
    }
  };

  /**
   * Run a Google Analytics report.
   * @param metrics The metrics to retrieve.
   * @param dimensions The dimensions to retrieve.
   * @param startDate The start date for fetching analytics data (YYYY-MM-DD).
   * @param endDate The end date for fetching analytics data (YYYY-MM-DD).
   * @returns {string} The report data.
   */
  const runReport = async (
    metrics: string[],
    dimensions: string[],
    startDate: string,
    endDate: string
  ) => {
    if (!gaConnect) {
      return 'Google Analytics connect is not set up.';
    }
    const url: string = 'https://oauth2.googleapis.com/token';
    const params = new URLSearchParams({
      client_id: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_ID,
      client_secret: import.meta.env.VITE_OAUTH_GOOGLE_CLIENT_SECRET,
      grant_type: 'refresh_token',
      refresh_token: gaConnect.refresh_token,
    });

    try {
      const authResponse = await axios.post(url, params.toString(), {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      });

      const accessToken = authResponse.data.access_token;

      return await axios
        .post(
          `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
          {
            dateRanges: [{ startDate, endDate }],
            metrics: metrics.map((metric) => ({ name: metric })),
            dimensions: dimensions.map((dimension) => ({
              name: dimension,
            })),
          },
          {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          }
        )
        .then((response) => JSON.stringify(transformDataset(response.data)))
        .catch((error) => {
          return JSON.stringify(error);
        });
    } catch (error) {
      return JSON.stringify(error);
    }
  };

  const tool = new DynamicStructuredTool({
    name: 'google_analytics',
    description:
      'Return Google Analytics (GA) data base on metrics and dimensions with option of date range, Google Analytics (GA) emphasizes events and user engagement metrics, providing a more granular view of user interactions.',
    schema: z.object({
      metrics: z
        .array(z.string())
        .describe(
          `Metrics are quantitative measurements. The metric Sessions is the total number of sessions. The metric Pages/Session is the average number of pages viewed per session, e.g. "activeUsers", "totalRevenue" to retrieve. Valid Metrics (API Name) are ${DefinedMetrics}`
        ),
      dimensions: z
        .array(z.string())
        .describe(
          `Dimensions are attributes of data. For example, the dimension City indicates the city, for example, "Paris" or "New York", from which a session originates. The dimension Page indicates the URL of a page that is viewed. Valid Dimensions (API Name) are ${DefinedDemensions}`
        ),
      startDate: z
        .string()
        .describe('The start date for fetching analytics data (YYYY-MM-DD).'),
      endDate: z
        .string()
        .describe('The end date for fetching analytics data (YYYY-MM-DD).'),
    }),
    func: async ({ metrics, dimensions, startDate, endDate }) => {
      return runReport(metrics, dimensions, startDate, endDate);
    },
  });
  return tool;
};
export default GoogleAnalyticsTool;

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
