import {
  Flex,
  Modal,
  ModalBody,
  ModalContent,
  ModalOverlay,
  useDisclosure,
  Image,
  ModalHeader,
  Text,
  GridItem,
  Box,
} from '@chakra-ui/react';
import { FC } from 'react';
import { CiCircleCheck } from 'react-icons/ci';
import { Instances } from '../../../../../API/Model/InstancesModel';
import useActiveInstanceStore from '../../../../../States/instancesStore';
import { useGetWooCommerceConnect } from '../../../../../API/Hooks/Connects/WooCommerceHook';
import { useGetGoogleSearchConsole } from '../../../../../API/Hooks/Connects/GoogleSearchConsoleHook';
import { useGetGAConnect } from '../../../../../API/Hooks/Connects/GAHook';
import { useGetGoogleSheets } from '../../../../../API/Hooks/Connects/GoogleSheetsHook';

interface IntegrationProps {
  name: string;
  svgIcon?: string[];
  AuthViewComponent?: FC;
  instance?: Instances;
}

const Integration: FC<IntegrationProps> = ({
  name,
  svgIcon,
  AuthViewComponent,
  instance,
}) => {
  const AuthComponent = AuthViewComponent || (() => null);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const activeInstance = useActiveInstanceStore((state) => state.instance);

  /**
   * Get Current Active Instance Connected Integration
   */
  const getWooCommerceConnect = useGetWooCommerceConnect(activeInstance!.id);
  const getGoogleSearchConsoleConnect = useGetGoogleSearchConsole(
    activeInstance!.id
  );
  const getGAConnect = useGetGAConnect(activeInstance!.id);
  const getGoogleSheetsConnect = useGetGoogleSheets(activeInstance!.id);

  const connectModules = [
    { name: 'Google Analytics', module: getGAConnect },
    { name: 'Google Search Console', module: getGoogleSearchConsoleConnect },
    { name: 'WooCommerce', module: getWooCommerceConnect },
    { name: 'Google Sheets & Drive', module: getGoogleSheetsConnect },
  ];
  return (
    <>
      <GridItem
        position="relative"
        cursor="pointer"
        _hover={{
          background: '#f7fbee',
        }}
        borderRadius="5px"
        m={2}
        p={4}
        colSpan={6}
        justifyContent="flex-start"
        onClick={() => {
          onOpen();
        }}
        boxShadow="sm"
        background="#FCFFFF"
      >
        {connectModules.map(
          (m) =>
            m.name === name &&
            m.module && (
              <Box
                position="absolute"
                right={2}
                top={2}
                key={m.name}
                background="#E8FFBE"
                display="inline-block"
                borderRadius="25px"
                p={1}
              >
                <CiCircleCheck />
              </Box>
            )
        )}
        <Flex
          textAlign="center"
          flexFlow="column"
          gap={3}
          alignItems="center"
          lineHeight="20px"
          fontSize="14px"
        >
          <Box display="flex">
            {svgIcon?.map((icon) => (
              <Image src={icon} key={icon} width="20px" height="20px" mr={3} />
            ))}
          </Box>

          {name}
        </Flex>
      </GridItem>
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay bg="blackAlpha.300" backdropFilter="blur(10px)" />
        <ModalContent mx={5} className="addInstanceInput">
          <ModalHeader
            borderBottom="1px solid #ebebeb"
            display="flex"
            alignItems="center"
          >
            <Box display="flex">
              {svgIcon?.map((icon) => (
                <Image
                  src={icon}
                  key={icon}
                  width="20px"
                  height="20px"
                  mr={3}
                />
              ))}
            </Box>
            {name} Connection
          </ModalHeader>
          <ModalBody>
            <Text display="block" fontSize="14px" mb={2} fontWeight={800}>
              You are connecting {name} to {instance?.domain}.
            </Text>
            <p
              color="#858585"
              style={{
                fontSize: '0.9rem',
                color: '#6e6e6ecc',
              }}
            >
              Allow Telow to access your {name} data, proceed with the account
              authentication process below.
            </p>
          </ModalBody>
          <ModalBody pb={6}>
            <AuthComponent />
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default Integration;
