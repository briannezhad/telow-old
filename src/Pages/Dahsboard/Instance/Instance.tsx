import { FC } from 'react';
import './Instance.scss';
import { PiBrainThin, PiGear } from 'react-icons/pi';
import { Outlet } from 'react-router-dom';
import { Box, Grid, GridItem, Spinner } from '@chakra-ui/react';
import MenuSidebar from '../../../Shared/SideMenu/SideMenu';
import { useActiveInstanceStore } from '../../../States/instancesStore';

interface InstanceProps {}

const Instance: FC<InstanceProps> = () => {
  const activeInstance = useActiveInstanceStore((state) => state.instance);
  const menu = [
    {
      name: 'Chat',
      icon: PiBrainThin,
      route: `chat`,
      handler: () => {},
      external: true,
    },
    {
      name: 'Settings',
      icon: PiGear,
      route: 'settings',
      handler: () => {},
      external: true,
    },
  ];

  return (
    <Box>
      <Grid templateColumns="repeat(24, 1fr)">
        {activeInstance ? (
          <>
            <GridItem
              colSpan={{ base: 24, md: 1 }}
              as="aside"
              background="white"
              mt={3}
              borderRadius="7px"
              border="1px solid #ccc;"
              boxShadow="md"
              py="30px"
              height="fit-content"
              px={{ base: '30px', md: '0px' }}
            >
              <Box className="InstanceMenu">
                <MenuSidebar
                  menuItems={menu}
                  divider={false}
                  notificationMenu={false}
                />
              </Box>
            </GridItem>
            <GridItem
              className="InstanceContainer"
              overflow="hidden"
              colSpan={{ base: 24, md: 23 }}
              as="main"
              m={3}
            >
              <Outlet />
            </GridItem>
          </>
        ) : (
          <Spinner />
        )}
      </Grid>
    </Box>
  );
};

export default Instance;
