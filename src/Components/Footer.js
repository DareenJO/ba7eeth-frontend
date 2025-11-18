import {
    Box,
    chakra,
    Container,
    Stack,
    Text,
    useColorModeValue,
    VisuallyHidden,
    Button,
  } from '@chakra-ui/react';
  import {EmailIcon} from '@chakra-ui/icons';
  import { FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
  import { IconButton , PhoneIcon } from '@chakra-ui/react'

  import { ReactNode } from 'react';
  
  const Logo = () => { 
    return (


       <img src='/images/logo.png' alt='Ba7eeth-logo' width={"100"} ></img>
   
    );
  };
  
  const SocialButton = ({
    children,
    label,
    href }) => {

    return (



      <chakra.button
        bg={useColorModeValue('blackAlpha.100', 'whiteAlpha.100')}
        rounded={'full'}
        w={8}
        h={8}
        cursor={'pointer'}
        as={'a'}
        href={href}
        display={'inline-flex'}
        alignItems={'center'}
        justifyContent={'center'}
        transition={'background 0.3s ease'}
        _hover={{
          bg: useColorModeValue('blackAlpha.200', 'whiteAlpha.200'),
        }}>
        <VisuallyHidden>{label}</VisuallyHidden>
        {children}
      </chakra.button>
    );
  };


  



  
  export default function Footer() {
    return (


 

      
      
      <Box   
     
    
      
      width={'100%'}
       position={'relative'}
      bottom={-196}
       
        bg={useColorModeValue('gray.50', 'gray.900')}
        color={useColorModeValue('gray.700', 'gray.200')}>
        <Container
          as={Stack}
          maxW={'8xl'}
          py={4}
          direction={{ base: 'column', md: 'row' }}
          spacing={4}
          
          justify={{ base: 'center', md: 'space-around'}}
          align={{ base: 'center', md: 'center' }}
         

          >
            
         <Logo />
          <Stack direction="row" spacing={10}  >
             <a > باحث</a>
            <a> عن باحث</a>
            <a> الشروط و الاحكام</a>
          </Stack>
          <Stack direction={'row'} spacing={6}>
          <SocialButton label={'Twitter'} href={'https://twitter.com/Baheeth_'}>
            <FaTwitter />
          </SocialButton>
          <SocialButton label={'YouTube'} href={'https://www.youtube.com/channel/UCOBQKNO1tJoZJDOU7L608dQ'}>
            <FaYoutube />
          </SocialButton> 
          <SocialButton label={'YouTube'} href='mailto:support@baheeth.com'>{<EmailIcon/>}</SocialButton> 
        </Stack>
      </Container>
        <box 
          align="center"  >
        <Text bg= 'gray.200'>© جميع الحقوق محفوظة لمنصة باحث</Text>
       </box>
       </Box>
      
    );
  }