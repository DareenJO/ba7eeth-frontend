import React from 'react'
import  {useState,useEffect} from 'react'
import {ArrowForwardIcon } from '@chakra-ui/icons'
import {
  FormControl,
  FormLabel,
  Input,
  Flex, 
  Select,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  useDisclosure,
  Text,
  Grid, 
  GridItem,
  Container,
  Box,
  Heading,
  Center,
  useToast,
} from '@chakra-ui/react'



const re = /^(http(s):\/\/.)[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/;
function testInfo(linkInput) {
  const ok = re.exec(linkInput);

  if (!ok){
    return true
  } else { return false}
}



function AllSurvey() {
  const [survey, setSurvey] = useState([]);
  const { isOpen, onOpen, onClose } = useDisclosure()
  const initialRef = React.useRef(null)
  const finalRef = React.useRef(null)
  const [title, setTitle] = useState('');
  const [field, setField] = useState('');
  const [link, setLink] = useState('');
  const [duration, setDuration] = useState('');
  const [count, setCount] = useState();
  const toast = useToast(); 
 

  const  checkLogin = () => {
    if (localStorage.getItem('token')) {return onOpen} else {return () => toast({
      title: "الرجاء تسجيل الدخول لاضافة الاستبيان ",
      status: 'error',
      duration: 3000,
      position: 'top',
    });
  }}

  // const checkLogin = ""

  const fetchSurevy = async () => {

    const request = await fetch('/api/v1/survey', {
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    });

    const data = await request.json();
    setSurvey(data);
  };

  const isAllowed = async () => {
    const request = await fetch('/api/v1/survey/count', {
      method: 'GET',
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    });
    const data = await request.json();
    setCount(data);
    
  };

  useEffect(() => {
    localStorage.getItem('token') && isAllowed();
  }, []);

  const addNewSurvey = async () => {
    try {
      if (!(title && link && field && duration)) {
        return;
      }
      isAllowed();
      // if(count<3){
      //   const surveysNeeded = 3 - count;
      //   toast({
      //     title: `الرجاء قم بتعبئة ${surveysNeeded} أولًا`,
      //     status: 'error',
      //     duration: 3000,
      //     position: 'top',
      //   });
      //   return;
      // }


      if (testInfo(link)){

        toast({
        title: "الرجاء كتابة رابط صحيح",
        status: 'error',
        duration: 3000,
        position: 'top',
        })
        return;}
      const request = await fetch('/api/v1/survey', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
        body: JSON.stringify({ title , field, link, duration}),
      });
      const data = await request.json();
      if (request.status !== 201) {
        toast({
          title: data.message,
          status: 'error',
          duration: 3000,
          position: 'top',
        });
        return;
      }
      toast({
        title: data.message,
        status: 'success',
        duration: 3000,
        position: 'top',
      });
      setTitle('');
      setField('');
      setLink('');
      setDuration('');
    } catch (error) {
      console.log(error);
      toast({
        title: 'خطأ في الخادم !',
        status: 'error',
        duration: 3000,
        position: 'top',
      });
    }
     fetchSurevy();
      await fetch('/api/v1/survey/zerocount', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
    });
    onClose()
  };

  const countIncrement = async () => {
    try{      
      if (localStorage.getItem('token')){
      await fetch('/api/v1/survey/count', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },        
      });
      isAllowed();
    } else {return;}
    }catch(error){
      console.log(error);
      toast({
        title: 'خطأ في الخادم !',
        status: 'error',
        duration: 3000,
        position: 'top',
      });
    }
  };
 
  useEffect(() => {
    fetchSurevy();
  }, []);
  
    return (
      <>
      <Flex  mt={"10"} mb={"10"} mr={['5', '5', '10', '20']} ml={['5', '5', '10', '20']} justifyContent={"space-between"} alignItems={'center'} direction={['column', 'column', 'row','row']} gap={['5', '5']}>
          <Box w={['100%', '100%', '70%', '70%']}>
            <Heading>الاستبيانات</Heading>
            <Text>قم برفع استبيانك العلمي على المنصة لتجمع العينة الخاصة بدراستك البحثية</Text>
          </Box>
          <Box w={['100%', '100%', '30%', '30%']}> 
            <Center>
            {/* {localStorage.getItem('token')?  <Button
                height='30px'
                width='150px'
                backgroundColor='#45aab4'
                color='white'
                variant={'outline'}
                fontFamily={'Noto Sans Arabic'}
                onClick={onOpen}
              > اضافة استبيان
              </Button>: null } */}
              <Button
                height='30px'
                width='150px'
                color={'#efa50e'}
                bg={'#373E5A'}
                  href={'#'}
                _hover={{
                  bg: '#efa50e',
                  color:"white"
                }}
                variant={'outline'}
                fontFamily={'Noto Sans Arabic'}
                onClick= {checkLogin()}
              > اضافة استبيان
              </Button>
                <Modal
                  initialFocusRef={initialRef}
                  finalFocusRef={finalRef}
                  isOpen={isOpen}
                  onClose={onClose}
                >
                  <ModalOverlay />
                  <ModalContent>
                    <ModalHeader>قم بتعبئة الخانات أدناه لإضافة الاستبيان</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody pb={5}>
                    <Flex direction={'column'}>
                      <FormControl p={"10px"} isRequired>
                          <FormLabel fontWeight= 'bold'>العنوان</FormLabel>
                          <Input 
                              type='text'  
                              onChange={(e)=>setTitle(e.target.value)}
                              maxLength={200}
                          /> 
                          <FormLabel fontWeight= 'bold'>المجال</FormLabel>
                          <Input 
                              type='text' 
                              onChange={(e)=>setField(e.target.value)}
                          /> 
                          <FormLabel fontWeight= 'bold'>الرابط</FormLabel>
                          <Input 
                              type='text' 
                              onChange={(e)=>setLink(e.target.value)}
                          /> 
                            <FormLabel fontWeight= 'bold'>المدة الزمنية</FormLabel>
                            <Select 
                              placeholder='.' 
                              onChange={(e)=> setDuration(e.target.value)}> 
                                  <option>5 دقائق</option>
                                  <option>10 دقائق</option>
                                  <option>15 دقيقة</option>
                                  <option>20 دقيقة</option>
                            </Select>
                            <br/> 
                      </FormControl> 
                    </Flex>
                    </ModalBody>
          
                    <ModalFooter>
                      <Button 
                          colorScheme='blue' 
                          ml={240}
                          onClick={addNewSurvey}
                          color={'#efa50e'}
                          bg={'#373E5A'}
                          href={'#'}
                          _hover={{
                            bg: '#efa50e',
                            color:"white"
                          }} >
                        اضافة
                      </Button>
                      <Button  mr={5} onClick={onClose}>الغاء</Button>
                    </ModalFooter>
                  </ModalContent>
                </Modal>
                </Center>
            </Box>
      </Flex>

      <Box mt={"5"} mb={"10"} mr={['5', '5', '10','20']} ml={['5', '5', '10','20']}>
        <Grid templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)', 'repeat(3, 1fr)']} gap={"10"}>
          {survey.map((item)=>{
             return (
                <Box centercontent borderRadius={"10"} boxShadow='md' p='4' rounded='md' bg='white'>
                  <GridItem w='100%'>
                    <Container centerContent>
                    <Text borderRadius={"5"} backgroundColor={"#EFA303"} color={"white"} pl={"10"} pr={"10"} pt={"2"} pb={"2"} fontWeight={"bold"}>{item.field} </Text>
                    <Text pt={"4"} pb={"4"} textAlign={"center"} color={"#373e5a"}>{item.title}</Text>
                    <a target="_blank" rel="noreferrer" href={item.link} >
                       <Button onClick={countIncrement} textAlign={"center"} color={"#EFA303"} leftIcon={<ArrowForwardIcon/>} bg={"white"} _hover={'white'}>{item.duration}</Button>
                    </a>
                    </Container>
                  </GridItem>
              </Box>
             )
           } )}
        </Grid>
       </Box>
      </>
    )

}

export default AllSurvey