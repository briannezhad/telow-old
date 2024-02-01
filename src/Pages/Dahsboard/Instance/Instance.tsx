import { FC } from 'react';
import './Instance.scss';
import { PiBrainThin, PiGear } from 'react-icons/pi';
import { Outlet } from 'react-router-dom';
import { Box, Grid, GridItem, Spinner } from '@chakra-ui/react';
import MenuSidebar from '../../../Shared/SideMenu/SideMenu';
import useActiveInstanceStore from '../../../States/instancesStore';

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
      <Grid templateColumns="repeat(24, 1fr)" background="#131313">
        {activeInstance ? (
          <GridItem
            className="InstanceContainer"
            height="96.2vh"
            overflow="hidden"
            colSpan={{ base: 24, md: 23 }}
            as="main"
            my={3}
            mt={0}
            mx={0}
            p={0}
          >
            <Box
              position="absolute"
              zIndex={10}
              as="aside"
              background="#262626"
              mt={3}
              borderRadius="7px"
              boxShadow="md"
              py="30px"
              width="50px"
              height="fit-content"
              px={3}
              ml={3}
            >
              <Box className="InstanceMenu">
                <MenuSidebar
                  menuItems={menu}
                  divider={false}
                  iconColor="#fff"
                  notificationMenu={false}
                />
              </Box>
            </Box>
            <Outlet />
          </GridItem>
        ) : (
          <Spinner />
        )}
      </Grid>
    </Box>
  );
};

export default Instance;
