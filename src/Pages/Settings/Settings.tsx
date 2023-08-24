import React, { FC } from 'react';
import Header from '../../Shared/Header/Header';
import { Grid, GridItem, Tab, TabList, TabPanel, TabPanels, Tabs } from '@chakra-ui/react';


interface SettingsProps {}

const Settings: FC<SettingsProps> = () => {

  return (
    <div>
        <Header title="Settings | Telow" />
        <Grid templateColumns='repeat(6, 1fr)' gap={15}>
          <GridItem colSpan={{base: 6, md: 6}} as={'main'}>
              <Tabs>
                <TabList>
                  <Tab>My Profile</Tab>
                  <Tab>Billing and Usage</Tab>
                  <Tab>Email Notifications</Tab>
                  <Tab>Advanced</Tab>
                </TabList>

                <TabPanels>
                  <TabPanel>
                    <p>My Profile</p>
                  </TabPanel>
                  <TabPanel>
                    <p>Billing & Usage</p>
                  </TabPanel>
                  <TabPanel>
                    <p>Email Notifications</p>
                  </TabPanel>
                  <TabPanel>
                    <p>Advanced</p>
                  </TabPanel>
                </TabPanels>
              </Tabs>
          </GridItem>
        </Grid>
    </div>
  )
};

export default Settings;
