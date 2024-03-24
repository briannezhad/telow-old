import React, { FC, useMemo, useState, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import more from 'highcharts/highcharts-more';
import variablePie from 'highcharts/modules/variable-pie';
import { Box, Text, Center, Spinner } from '@chakra-ui/react';
import './BasicColumns.scss'
more(Highcharts);
variablePie(Highcharts);

type TransformedRow = {
  dimensions: Record<string, string>;
  metrics: Record<string, string>;
};

interface BasicColumnsProps {
  data:  TransformedRow[];
  title: string;
  description: string;
}

const BasicColumns: FC<BasicColumnsProps> = ({data, title, description}) => {
  const [isLoading, setIsLoading] = useState(true); // State to track loading status

  const hexToRgba = (hex: string, opacity: number) => {
    let r = 0, g = 0, b = 0;
    // 3 digits
    if (hex.length === 4) {
      r = parseInt(hex[1] + hex[1], 16);
      g = parseInt(hex[2] + hex[2], 16);
      b = parseInt(hex[3] + hex[3], 16);
    }
    // 6 digits
    else if (hex.length === 7) {
      r = parseInt(hex[1] + hex[2], 16);
      g = parseInt(hex[3] + hex[4], 16);
      b = parseInt(hex[5] + hex[6], 16);
    }
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };
  const hoverColors = [
    '#8C2A58', '#2B2B2B', '#3F768C', '#4694A6', '#2DA64B',
    '#164773', '#0B2B40', '#1E5959', '#3B8C6E', '#89D99D',
    '#FFAE00', '#634A00', '#383416', '#0C7D74', '#0F353D'  
  ];
  // Function to transform the input data into Highcharts series format
  const transformDataToSeries = (data: TransformedRow[]) => {
    if (data.length === 0) return [];
  
    // Automatically determine dimension and metric keys
    const sampleItem = data[0];
    const dimensionKeys = Object.keys(sampleItem.dimensions);
    const metricKeys = Object.keys(sampleItem.metrics);
  
    // Assuming the first key in dimensions is our primary dimension for aggregation
    // You might want to make this user-selectable for flexibility
    const primaryDimensionKey = dimensionKeys[0];
    
    // Assuming the first two metrics are our primary metrics
    // This also could be made user-selectable
    const yMetricKey = metricKeys[0];
    const zMetricKey = metricKeys[1] || metricKeys[0]; // Use the first metric if there's only one
  
    // Aggregate data by the primary dimension
    const aggregatedData = data.reduce((acc, item) => {
      const dimensionValue = item.dimensions[primaryDimensionKey] || 'Unknown';
      if (!acc[dimensionValue]) {
        // Initialize an object for this dimension with all metrics set to 0
        acc[dimensionValue] = metricKeys.reduce((metricsAcc, key) => {
          metricsAcc[key] = 0;
          return metricsAcc;
        }, {});
      }
  
      // Sum the metric values for each metric key
      metricKeys.forEach(metricKey => {
        const metricValue = parseFloat(item.metrics[metricKey]) || 0;
        acc[dimensionValue][metricKey] += metricValue;
      });
  
      return acc;
    }, {});
  
    // Transform aggregated data into series format
    const seriesData = Object.entries(aggregatedData).map(([name, metrics]) => {
      const dataPoint = {
        name,
        y: metrics[yMetricKey],
        ...metrics
      };
      // Only add 'z' if it's different from 'y'
      if (zMetricKey !== yMetricKey) {
        dataPoint.z = metrics[zMetricKey];
      }
      return dataPoint;
    });
  
    return [{
      minPointSize: 10,
      innerSize: '20%',
      zMin: 0,
      name: 'Data',
      showInLegend: true,
      data: seriesData,
    }];
  };

  const generateTooltipFormat = (metricKeys: any[]) => {
    return metricKeys.map(metricKey => {
      const formattedMetricName = metricKey.replace(/([A-Z])/g, ' $1')
                                           .replace(/^./, (str: string) => str.toUpperCase())
                                           .trim();
      // Ensure the span tag for the dot uses inline styles for color
      return `<span><span style="color: {point.color}">\u25CF</span> ${formattedMetricName}: <b>{point.${metricKey}}</b></span><br/>`;
    }).join('');
  };

  const chartOptions = useMemo(() => {
    const allMetricKeys = Array.from(new Set(data.flatMap((item: { metrics: {}; }) => Object.keys(item.metrics))));

    const transformedSeries = transformDataToSeries(data);

transformedSeries.forEach((series, seriesIndex) => {
      series.data.forEach((point, pointIndex) => {
        // Assign a color with 20% opacity for the normal state
        const baseColor = hoverColors[pointIndex % hoverColors.length]; // Cycle through colors array
        point.color = hexToRgba(baseColor, 0.5);

        // For hover state, use the same color but with full opacity
        const hoverColor = hexToRgba(baseColor, 1);
        point.states = {
          hover: {
            color: hoverColor
          }
        };
      });
    });

    return {
      chart: {
        type: 'variablepie',
        width: 300,
        height: 300,
        backgroundColor: 'transparent',
      },
      title: {
        text: '',
      },
      tooltip: {
        useHTML: true,
        headerFormat: '<h4 style="font-size: 18px; margin-bottom: 5px">{point.key}</h4>',
        pointFormat: generateTooltipFormat(allMetricKeys)
      },
      plotOptions: {
        variablepie: {
          dataLabels: {
            enabled: false,
          },
          states: {
            hover: {
              enabled: true,
              brightness: 0.5,
              halo: {
                size: 10,
              }
            }
          }
        }
      },
      credits: {
        enabled: false
      },
      legend: {
        enabled: true,
      },
      series: transformedSeries
    }
  }, [data]);

  useEffect(() => {
    if(data.length > 0) setIsLoading(false);
  }, [data]);
  return (
    <Box pb={3}>
      <Text fontSize="1.25rem" color="#fff" className="title">
       {isLoading ? (<Spinner margin="auto" size="md" />) : (<>{title}</>)}
      </Text>
      <Text fontSize="0.65rem" color="#fff">{description}</Text>
      {isLoading ? (
        <Center w="100%" py="5" color="#fff">
          <Spinner size="md" />
          <Text fontSize="0.65rem" color="#fff" ml="3">GenAI | Generating AI base chart.</Text>
        </Center>
      ) : (
        <>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} callback={(chart) => setIsLoading(false)} />
        </>
      )}
    </Box>
  );
}

export default BasicColumns;
