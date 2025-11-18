import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';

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
    Heading,
    Grid, GridItem,
    Image,
    Hide,
    Show,
  } 
  from '@chakra-ui/react';
  import {
    HamburgerIcon,
    CloseIcon,
    ChevronDownIcon,
    ChevronRightIcon,
    
  } from '@chakra-ui/icons';
  
export default function Home() {
  const [isHovering, setIsHovering] = useState(false);
 
  
  const [isLogged, setLogged] = useState(false);

 
  const navigate = useNavigate();


  const handleMouseOver = () => {
    setIsHovering(true);
  };

  const handleMouseOut = () => {
    setIsHovering(false);
  };

  // const Logged = (localStorage.getItem('token'));{
  //  if (true) {
  //   Hide()
    
  //  } 
  //  else{
  //   Show('reg','regb')
  //  }
  //   };
  
  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login')
  };


  return (
    <Box m={5}>
        <Box  borderBottom={1}
          // borderStyle={'solid'}
          borderColor={useColorModeValue('gray.200', 'gray.900')}
          align={'center'}
          padding={70}>
            <Heading paddingBottom={"5"} color={"#EFA303"}>
              <Image src={"/images/logo4.png"} w={"400px"}></Image>
            </Heading>
            <Heading as="h1" size="1xl" isTruncated paddingBottom={"5"}> المنصة البحثية الأولى من نوعها في مجال دعم الأبحاث </Heading>
            <Text fontSize="xl" color={"#373e5a"}>قم برفع استبانك العلمي على المنصة لتجمع العينة الخاصة بدراستك البحثية,أو جد فريقك البحثي الأن  </Text>
            {/* <Button borderRadius={1} width={"40"} bgColor='#EFA303' color={"white"} margin="30"  _hover={{
                bg: '45AAB4'}} >  */}

            






             <Stack>

            

             {localStorage.getItem('token')?
logout
:

             <Link href="/register"  >
          
               <Button
                
               id='regb'
              display={{ base: 'inline-flex', md: 'inline-flex' }}
              fontSize={'sm'}
              fontWeight={600}
              width={40}
              borderRadius={3}
              margin={30}
              color={'#efa50e'}
              bg={'#373E5A'}
              href={'#'}
              _hover={{
                bg: '#efa50e',
                color:"white"
              }}>
              انضم الان
            </Button>
            
            </Link> 
           
           
           }
            </Stack>
        </Box>

      

            
 {/* end of section one ______________________________________________________________________________________________________________________ */}
        <Box p={"0"}>
           <Image display={{base: "block" , md:"none"}} src={"/images/phone.png"} width={'100%'} h={'90px'}></Image>
           <Image display={{base: "none" , md:"block"}} src={"/images/Layer.png"} width={'100%'}></Image>
          <Box borderBottom={1}
            // borderStyle={'solid'}
            // borderColor={useColorModeValue('gray.200', 'gray.900')}
            bg={'#fff9df'}
            align={'center'}
            padding={30}
            >
        <Heading as="h1" size="2xl" isTruncated paddingBottom={"5"} color={'#f88d00'}> ماذا تقدم منصة باحث ؟</ Heading>
              <Text fontStyle={"bold"} color={'#373e5a'} > خدمات بحثية تساهم في تسهيل البحوث العلمية </Text>
        
        </Box>



        </Box>
        
      
{/* End of the section tow ______________________________________________________________________________________________ */}
        
      
       
   


        {/* __________________________________________________________________________________________________________________ */}



      <Box m={10} >
        <Flex flexDir={'column'} justifyContent={'center'} alignItems={'center'} >
          <Grid templateColumns={["repeat(1, 1fr)", "repeat(1, 1fr)", "repeat(2, 1fr)"  ]} templateRows={["repeat(2, 1fr)", "repeat(2, 1fr)" , "repeat(1, 1fr)" ]}  gap={["10", "10","40"]} > 
            
            <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} >
          
            <GridItem borderLeft={1} borderRight={1}
                // borderStyle={'solid'}
                borderColor={useColorModeValue('gray.200', 'gray.900')}>
                    <Link href="/Groups">
            {/* <Link href="/survey"> */}
              <Box maxWidth={{base:"68%",md:'60%'}} mr={'10%'}>
                <div class="content">
                <div class="content-overlay"></div> 
                <img class="content-image"  src="./images/4.png"></img>
                <div class="content-details fadeIn-bottom">
                <Heading as="h1" size="1xl" color={"white"}> المجموعات البحثية</Heading>
                        <Text paddingTop={"10"} color="white"> يقدم باحث خدمة الانشاء مجموعات بحثية تتكون من قبل المستخدمين الذين تشاركون نفس التخصصات او الاهتمامات </Text>          

              
                {/* <Heading as="h1" size="1xl" color={"white"}> الاستبانات</Heading>
                <Text paddingTop={"10"} color="white"> يقدم باحث خدمة لجمع الاستبانات ونشرها لجميع مستخدمين باحث لمساعده الباحثين في انشاء البحث الخاص بهم </Text> */}
                </div>
                </div>
              </Box>
              </Link>
            </GridItem>
              
            </Flex>
           
            
              <GridItem borderLeft={1} borderRight={1}
                // borderStyle={'solid'}
                borderColor={useColorModeValue('gray.200', 'gray.900')}>
                <Flex direction={'column'} justifyContent={'center'} alignItems={'center'}>
                <Link href="/survey">
             
                    <Box maxWidth={{base:"100%",md:'60%'}} ml={'20%'} mr={'20%'}>
                      <div class="content">
                      <div class="content-overlay"></div> 
                      <img class="content-image" src="./images/Group.png"></img>
                      <div class="content-details fadeIn-bottom">
                      <Heading as="h1" size="1xl" color={"white"}> الاستبانات</Heading>
                <Text paddingTop={"10"} color="white"> يقدم باحث خدمة لجمع الاستبانات ونشرها لجميع مستخدمين باحث لمساعده الباحثين في انشاء البحث الخاص بهم </Text>
            
                      </div>
                      </div>
                    </Box>
                  </Link>
                </Flex>
              </GridItem>


          </Grid>
        </Flex>
       </Box>









        {/* __________________________________________________________________________________________________________ */}
   
   <Box borderBottom={1}
          borderStyle={'solid'}
          borderColor={useColorModeValue('gray.200', 'gray.900')}
          bg={'#fff9df'}
          align={'center'}
          padding={30}
          mt={20}
          mb={15}
          >
   <Heading as="h1" fontSize={{base:"25px",md:"45px"}} color ={"#f88d00"} paddingBottom={"5"}> باحث لمختلف التخصصات </ Heading>
            <Text  color={"#373e5a"} fontStyle={"bold"} paddingBottom="50">باحث تساعدك في ايجاد المجتمع البحثي في تخصصك </Text>
            <Grid templateColumns="repeat(4, 1fr)" bg="fff9df" paddingTop={-10} gap={3}>
                <Box>
                    <img src='images/engineering.png' alt='engineering' width={120}></img>
                    {/* <Heading as="h1" size="1xl" isTruncated  pt="7">الهندسة </ Heading> */}
    </Box>
    <Box>
                    <img src='images/microscope.png' alt='engineering' width={120}></img>
                    {/* <Heading as="h1" size="1xl" isTruncated  pt="8" >الطب </ Heading> */}
    </Box>
    <Box>
                    <img src='images/information-technology.png' alt='engineering' width={120} padding="50"></img>
                    {/* <Heading as="h1" size="1xl"  pt="8" > علوم الحاسب</ Heading> */}
    </Box>
    <Box>
                    <img src='images/genetic-engineering.png' alt='engineering' width={120}></img>
                    {/* <Heading as="h1" size="1xl"  pr="8">العلوم </ Heading> */}
    </Box>

    </Grid>


    

   </Box>
   
   {/* ____________________________________________________________________________________________________________________ */}
   
   {/* <Box 
          borderStyle={'solid'}
          borderColor={useColorModeValue('gray.200', 'gray.900')}
          bg={"white"}
          align={'center'}
          
          color={"#EFA303"}>
          
          
   {/* <Heading as="h1" size="1xl"  paddingBottom={"5"}> لأن نجاحكم يهمنا ونعمل بإستمرار على تقديم نصائح و مواضيع تساعدكم في كتابة أبحاثكم بطريقة أفضل </ Heading> */}
   
   </Box>
  )
}

















