import {
    Box,
    Flex,
    Text,
    IconButton,
    Button,
    Stack,
    Collapse,
    Icon,
    Link,
    Popover,
    PopoverTrigger,
    PopoverContent,
    useColorModeValue,
    useBreakpointValue,
    useDisclosure,
    Avatar, 
    Menu,
    MenuButton,
    MenuList,
    MenuItem,
    // AvatarBadge, 
    AvatarGroup
  } from '@chakra-ui/react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HamburgerIcon,
  CloseIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from '@chakra-ui/icons';

  


export default function Navbar() {
    const { isOpen, onToggle } = useDisclosure();
    const [showResults, setShowResults] = React.useState(false)
  
    const navigate = useNavigate();
    
    const logout = () => {
      localStorage.removeItem('token');
      navigate('/login')
    };

    return (
      <Box>
      
        <Flex
          bg={useColorModeValue('white', 'gray.800')}
          color={useColorModeValue('gray.600', 'white')}
          minH={'60px'}
          py={{ base: 2 }}
          px={{ base: 4 }}
          borderBottom={1}
          borderStyle={'solid'}
          borderColor={useColorModeValue('gray.200', 'gray.900')}
          align={'center'}
          justifyContent={'space-between'}>
          <Flex
            // flex={{ base: 1, md: 'auto' }}
            // ml={{ base: -2 }}
            display={{ base: 'flex', md: 'none' }}>
            <IconButton
              onClick={onToggle}
              icon={
                isOpen ? <CloseIcon w={3} h={3} /> : <HamburgerIcon w={5} h={5} />
              }
              variant={'ghost'}
              aria-label={'Toggle Navigation'}
            />
          </Flex>
   
          <Flex 
          // flex={{ base: 1 }} 
          justify={{ base: 'center', md: 'start' }} paddingRight="1">
            
          
            <Text
              textAlign={useBreakpointValue({ base: 'center', md: "Right" })}
              fontFamily={'heading'}
              color={useColorModeValue('gray.800', 'white')}>
               <Link href='/'><img src='/images/logo.png' alt='logo ba7eeth' width={"95"} ></img></Link>
            </Text>
            <Flex display={{ base: 'none', md: 'flex' }} ml={10} paddingTop="5" justifyContent={"space-between"}>
              <DesktopNav />
            </Flex>
          </Flex> 


          <Stack
            // flex={{ base: 1, md: 0 }}
            justify={'space-around'}
            // direction={'row'}
            spacing={6}
            paddingLeft={{ base: "0", md: '20' }}
            paddingBottom={{base: "5",md:"0"}}>
              

            {localStorage.getItem('token') ?
            <Menu>
             <MenuButton as={"button"}>
               <AvatarGroup spacing='1rem' paddingTop={5}>
                  <Link href="/profile">
                      <Avatar bg='teal.500'  />
                  </Link>
                </AvatarGroup>
            </MenuButton>
            <MenuList>
              <MenuItem as="a" fontSize={"24px"} href="/profile" >حسابي
              </MenuItem>
              <MenuItem as="a" fontSize={"24px"} onClick={logout} >تسجيل خروج
              </MenuItem>
            </MenuList>
            </Menu>
                :
              <Link href="/login">   
                    <Button
                      as={'a'}
                      borderRadius={3}
                      fontSize={"24px"}
                      fontWeight={400}
                      variant={'link'}
                      paddingLeft={10}
                      paddingTop={10}
                      paddingBottom={{base: "5",md:"10"}}
                    >
                       دخول
                   </Button>
                </Link> 
            } 
          </Stack>
        </Flex>
  
        <Collapse in={isOpen} animateOpacity>
          <MobileNav />
        </Collapse>
      </Box>
    );
  }
  
  const DesktopNav = () => {
    const linkColor = useColorModeValue('gray.600', 'gray.200');
    const linkHoverColor = useColorModeValue('gray.800', 'white');
    const popoverContentBgColor = useColorModeValue('white', 'gray.800');
  
    return (
      <Stack direction={'row'} spacing={4}>
        {NAV_ITEMS.map((navItem) => (
          <Box key={navItem.label}>
            <Popover trigger={'hover'} placement={'bottom-start'}>
              <PopoverTrigger>
                <Link
                  p={2}
                  href={navItem.href ?? '#'}
                  fontSize={'24px'}
                  fontWeight={500}
                  color={linkColor}
                  _hover={{
                    textDecoration: 'none',
                    color: linkHoverColor,
                  }}>
                  {navItem.label}
                </Link>
              </PopoverTrigger>
  
              {navItem.children && (
                <PopoverContent
                  border={0}
                  boxShadow={'xl'}
                  bg={popoverContentBgColor}
                  p={4}
                  rounded={'xl'}
                  minW={'sm'}>
                  <Stack>
                    {navItem.children.map((child) => (
                      <DesktopSubNav key={child.label} {...child} />
                    ))}
                  </Stack>
                </PopoverContent>
              )}
            </Popover>
          </Box>
        ))}
      </Stack>
    );
  };
  
  const DesktopSubNav = ({ label, href, subLabel }) => {
    return (
      <Link
        href={href}
        role={'group'}
        display={'block'}
        p={2}
        rounded={'md'}
        _hover={{ bg: useColorModeValue('pink.50', 'gray.900') }}>
        <Stack direction={'row'} align={'center'}>
          <Box>
            <Text
              transition={'all .3s ease'}
              _groupHover={{ color: 'pink.400' }}
              fontWeight={500}>
              {label}
            </Text>
            <Text fontSize={'55px'}>{subLabel}</Text>
          </Box>
          <Flex
            transition={'all .3s ease'}
            transform={'translateX(-10px)'}
            opacity={0}
            _groupHover={{ opacity: '100%', transform: 'translateX(0)' }}
            justify={'flex-end'}
            align={'center'}
            flex={1}>
            <Icon color={'pink.400'} w={5} h={5} as={ChevronRightIcon} />
          </Flex>
        </Stack>
      </Link>
    );
  };
  
  const MobileNav = () => {
    return (
      <Stack
        bg={useColorModeValue('white', 'gray.800')}
        p={4}
        display={{ md: 'none' }}>
        {NAV_ITEMS.map((navItem) => (
          <MobileNavItem key={navItem.label} {...navItem} />
        ))}
      </Stack>
    );
  };
  
  const MobileNavItem = ({ label, children, href }) => {
    const { isOpen, onToggle } = useDisclosure();
  
    return (
      <Stack spacing={4} onClick={children && onToggle}>
        <Flex
          py={2}
          as={Link}
          href={href ?? '#'}
          justify={'space-between'}
          align={'center'}
          _hover={{
            textDecoration: 'none',
          }}>
          <Text
            fontWeight={600}
            color={useColorModeValue('gray.600', 'gray.200')}
            fontSize={"24px"}>
            {label}
          </Text>
          {children && (
            <Icon
              as={ChevronDownIcon}
              transition={'all .25s ease-in-out'}
              transform={isOpen ? 'rotate(180deg)' : ''}
              w={6}
              h={6}
            />
          )}
        </Flex>
      </Stack>
    );
  };
  
  const NAV_ITEMS = [
    {
      label: "الرئيسية",
    href:"/"},
    {
      label: 'الاستبانات',
    href:"/survey"},
    {
      label: 'المجموعات البحثية',
    href:"/Groups"},
    // {
    //   label: 'تواصل معنا'},
   
   
   
  ];


 