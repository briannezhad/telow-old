import { FC, useEffect, useState } from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import { Box, Text } from '@chakra-ui/react';
// eslint-disable-next-line import/no-extraneous-dependencies
import axios from 'axios';
import { useGetGAConnect } from '../../../../../API/Hooks/Connects/GAHook';
import useActiveInstanceStore from '../../../../../States/instancesStore';
import { GAConnect } from '../../../../../API/Model/Connects/GAModel';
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
  const [gaData, setGAData] = useState<TransformedRow[]>([]);
  const [choosenDimension, setChoosenDimension] = useState<string>('');

  const dimensions = [
    'achievementId',
    'adFormat',
    'adSourceName',
    'adUnitName',
    'appVersion',
    'audienceId',
    'audienceName',
    'audienceResourceName',
    'brandingInterest',
    'browser',
    'campaignId',
    'campaignName',
    'character',
    'city',
    'cityId',
    'cohort',
    'cohortNthDay',
    'cohortNthMonth',
    'cohortNthWeek',
    'contentGroup',
    'contentId',
    'contentType',
    'continent',
    'continentId',
    'country',
    'countryId',
    'currencyCode',
    'date',
    'dateHour',
    'dateHourMinute',
    'day',
    'dayOfWeek',
    'dayOfWeekName',
    'defaultChannelGroup',
    'deviceCategory',
    'deviceModel',
    'eventName',
    'fileExtension',
    'fileName',
    'firstSessionDate',
    'firstUserCampaignId',
    'firstUserCampaignName',
    'firstUserDefaultChannelGroup',
    'firstUserGoogleAdsAccountName',
    'firstUserGoogleAdsAdGroupId',
    'firstUserGoogleAdsAdGroupName',
    'firstUserGoogleAdsAdNetworkType',
    'firstUserGoogleAdsCampaignId',
    'firstUserGoogleAdsCampaignName',
    'firstUserGoogleAdsCampaignType',
    'firstUserGoogleAdsCreativeId',
    'firstUserGoogleAdsCustomerId',
    'firstUserGoogleAdsKeyword',
    'firstUserGoogleAdsQuery',
    'firstUserManualAdContent',
    'firstUserManualTerm',
    'firstUserMedium',
    'firstUserPrimaryChannelGroup',
    'firstUserSource',
    'firstUserSourceMedium',
    'firstUserSourcePlatform',
    'fullPageUrl',
    'googleAdsAccountName',
    'googleAdsAdGroupId',
    'googleAdsAdGroupName',
    'googleAdsAdNetworkType',
    'googleAdsCampaignId',
    'googleAdsCampaignName',
    'googleAdsCampaignType',
    'googleAdsCreativeId',
    'googleAdsCustomerId',
    'googleAdsKeyword',
    'googleAdsQuery',
    'groupId',
    'hostName',
    'hour',
    'isConversionEvent',
    'isoWeek',
    'isoYear',
    'isoYearIsoWeek',
    'itemAffiliation',
    'itemBrand',
    'itemCategory',
    'itemCategory2',
    'itemId',
    'itemListId',
    'itemListName',
    'itemListPosition',
    'itemLocationID',
    'itemName',
    'itemPromotionCreativeName',
    'itemPromotionCreativeSlot',
    'itemPromotionId',
    'itemPromotionName',
    'itemVariant',
    'landingPage',
    'landingPagePlusQueryString',
    'language',
    'languageCode',
    'level',
    'linkClasses',
    'linkDomain',
    'linkId',
    'linkText',
    'linkUrl',
    'manualAdContent',
    'manualTerm',
    'medium',
    'method',
    'minute',
    'mobileDeviceBranding',
    'mobileDeviceMarketingName',
    'mobileDeviceModel',
    'month',
    'newVsReturning',
    'nthDay',
    'operatingSystem',
    'operatingSystemVersion',
    'operatingSystemWithVersion',
    'orderCoupon',
    'outbound',
    'pageLocation',
    'pagePath',
    'pagePathPlusQueryString',
    'pageReferrer',
    'pageTitle',
    'percentScrolled',
    'platform',
    'platformDeviceCategory',
    'primaryChannelGroup',
    'region',
    'screenResolution',
    'searchTerm',
    'sessionCampaignId',
    'shippingTier',
    'signedInWithUserId',
    'source',
    'sourceMedium',
    'sourcePlatform',
    'streamId',
    'streamName',
    'testDataFilterId',
    'testDataFilterName',
    'transactionId',
    'unifiedPagePathScreen',
    'userAgeBracket',
    'userGender',
    'videoProvider',
    'videoTitle',
    'videoUrl',
    'virtualCurrencyName',
    'visible',
    'week',
    'year',
    'yearMonth',
    'yearWeek',
  ];

  const metrics = [
    'active1DayUsers',
    'active28DayUsers',
    'active7DayUsers',
    'activeUsers',
    'adUnitExposure',
    'addToCarts',
    'advertiserAdClicks',
    'advertiserAdCost',
    'advertiserAdCostPerClick',
    'advertiserAdCostPerConversion',
    'advertiserAdImpressions',
    'averagePurchaseRevenue',
    'averagePurchaseRevenuePerPayingUser',
    'averagePurchaseRevenuePerUser',
    'averageRevenuePerUser',
    'averageSessionDuration',
    'bounceRate',
    'cartToViewRate',
    'checkouts',
    'cohortActiveUsers',
    'cohortTotalUsers',
    'conversions',
    'crashAffectedUsers',
    'crashFreeUsersRate',
    'dauPerMau',
    'dauPerWau',
    'ecommercePurchases',
    'engagedSessions',
    'engagementRate',
    'eventCount',
    'eventCountPerUser',
    'eventValue',
    'eventsPerSession',
    'firstTimePurchaserConversionRate',
    'firstTimePurchasers',
    'firstTimePurchasersPerNewUser',
    'grossItemRevenue',
    'grossPurchaseRevenue',
    'itemDiscountAmount',
    'itemListClickEvents',
    'itemListClickThroughRate',
    'itemListViewEvents',
    'itemPromotionClickThroughRate',
    'itemRefundAmount',
    'itemRevenue',
    'itemViewEvents',
    'itemsAddedToCart',
    'itemsCheckedOut',
    'itemsClickedInList',
    'itemsClickedInPromotion',
    'itemsPurchased',
    'itemsViewed',
    'itemsViewedInList',
    'itemsViewedInPromotion',
    'newUsers',
    'organicGoogleSearchAveragePosition',
    'organicGoogleSearchClickThroughRate',
    'organicGoogleSearchClicks',
    'organicGoogleSearchImpressions',
    'promotionClicks',
    'promotionViews',
    'publisherAdClicks',
    'publisherAdImpressions',
    'purchaseRevenue',
    'purchaseToViewRate',
    'purchaserConversionRate',
    'refundAmount',
    'returnOnAdSpend',
    'screenPageViews',
    'screenPageViewsPerSession',
    'screenPageViewsPerUser',
    'scrolledUsers',
    'sessionConversionRate',
    'sessions',
    'sessionsPerUser',
    'shippingAmount',
    'taxAmount',
    'totalAdRevenue',
    'totalPurchasers',
    'totalRevenue',
    'totalUsers',
    'transactions',
    'transactionsPerPurchaser',
    'userConversionRate',
    'userEngagementDuration',
    'wauPerMau',
  ];
  const transformDataset: (data: Data) => TransformedRow[] = (data) => {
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
  // eslint-disable-next-line consistent-return
  const queryGoogleAnalytics = async (gaConnect: GAConnect) => {
    const chooseDimension =
      dimensions[Math.floor(Math.random() * dimensions.length)];
    const randomMetrics = metrics.sort(() => 0.5 - Math.random()).slice(0, 3);
    setChoosenDimension(chooseDimension);
    try {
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

      try {
        const gaResponse = await axios.post(
          `https://analyticsdata.googleapis.com/v1beta/${gaConnect.view_id}:runReport`,
          {
            dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
            metrics: randomMetrics.map((metric) => ({ name: metric })),
            dimensions: [
              {
                name: chooseDimension,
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
        queryGoogleAnalytics(getGAConnects);
      }
    } catch (error) {
      console.error(`Error: ${error}`);
      return `Error: Failed to query Google Analytics --> ${error}`;
    }
  };
  /* eslint-enable */

  useEffect(() => {
    if (!getGAConnects) return;
    queryGoogleAnalytics(getGAConnects);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getGAConnects]);

  return (
    <Box display="flex">
      {getGAConnects ? (
        <BasicColumns
          data={gaData}
          title={`${choosenDimension}`}
          description="Random Fact about your Google Analytics Data (30 Days Focus)"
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
