import React, { FC, useEffect, useRef, useState } from 'react';
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { Card, CardBody } from '@chakra-ui/react';
import { Bug } from '../../API/Model/Bugs.model';
import _ from 'lodash';
import moment from 'moment';
import { LanguageColor } from '../LanguageIcons/LanguageIcons';

interface HistoryChartProps {
  data?: Bug[]
}

const HistoryChart: FC<HistoryChartProps> = (props) => {
  const chartComponentRef = useRef<HighchartsReact.RefObject>(null);
  const [datasets, setDatasets] = useState<any>([])

  useEffect(()=>{
    const groupbyLanguagesDates: any = _(props.data).groupBy((x:Bug)=>x.language)
      .map((items: any, language: any)=>{
        return {
          type: "spline",
          name: language,
          marker: {
            fillColor: LanguageColor(language)
          },
          color: LanguageColor(language),
          data: _(items).groupBy((d: Bug)=> moment(d.created_at).format("MM/DD/YYYY")).map((i, date)=>{
            return [new Date(date).getTime(), i.length]
          }).value()
        }
    }).value()
    setDatasets(groupbyLanguagesDates)

  }, [props.data])

  
  const options: Highcharts.Options = {
    chart: {
        type: 'spline',
        height: '300px'
    },
    title: {
        text: 'Bugs History',
        align: 'left',
        margin: 25
    },
    accessibility: {
      enabled: false
    },
    subtitle: {
        text: 'This chart tracks the history of bugs.',
        align: 'left',
        
    },
    xAxis: {
        type: 'datetime',
        dateTimeLabelFormats: {
            // don't display the year
            month: '%e. %b',
            year: '%b'
        },
        title: {
            text: 'Date'
        }
    },
    yAxis: {
      title: {
          text: 'Number of Bugs'
      },
      min: 0
    },
    tooltip: {
        headerFormat: '<b>{series.name}</b><br>',
        pointFormat: '{point.x:%b. %e }: {point.y} Bugs'
    },
    plotOptions: {
        series: {
            marker: {
                symbol: 'circle',
                fillColor: '#000',
                enabled: true,
                radius: 2.5,
                lineWidth: 1,
            }
        }
    },
    credits: {
      enabled: false
    },
    series: datasets
  };


  return (
    <>
      {props.data && (
        <Card borderTop={'5px solid #1a1a1a'} p={0}>
            <CardBody p={0}>
              <HighchartsReact
                highcharts={Highcharts}
                options={options}
                ref={chartComponentRef}
                {...props}
              />
            </CardBody>
        </Card>
      )}
    </>
  )
}

export default HistoryChart;
