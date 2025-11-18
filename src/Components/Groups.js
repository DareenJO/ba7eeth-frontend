import React from 'react'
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
  Box,
  Heading,
  HStack,
  Center,
  useToast
  } from '@chakra-ui/react'
  import { Link } from 'react-router-dom'
import { useState, useEffect } from "react";

function Groups(){
    const [title,settitle]= useState('')
    const [description ,setdesc] = useState('')
    const [field ,setfield] = useState('')
    const [workType ,setworktype] = useState('')
    const [group, setGroup] = useState([]);
    const [question1 ,setQuestion1] = useState('')
    const [question2 ,setQuestion2] = useState('')
    const { isOpen : isOneOpen, onOpen:onOneOpen , onClose:onOneClose } = useDisclosure()
    const { isOpen : isTwoOpen, onOpen:onTwoOpen , onClose:onTwoClose } = useDisclosure()
    const toast = useToast();
    const  checkLogin = () => {
      if (localStorage.getItem('token')) {return onOneOpen} else {return () => toast({
        title: "الرجاء تسجيل الدخول لاضافة مجموعة بحثية ",
        status: 'error',
        duration: 3000,
        position: 'top',
      });
    }}
    const initialRef = React.useRef(null)
    const finalRef = React.useRef(null)

    const fetchGroups = async () => {
      const request = await fetch('/api/v1/groups', {
        method: 'GET',
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
      });
      const data = await request.json();
      setGroup(data);
    };
    
    const addNewGroup = async () => {
      try {
        
       if (isOneOpen){
        if (!(title && description && field && workType)) {
          console.log(isOneOpen)
          toast({
            title: "الرجاء تعبئة جميع الخانات",
            status: 'error',
            duration: 3000,
            position: 'top',
          });
          return;
        } else { onOneClose();
          onTwoOpen(); }
        return;
      } 
        if (isTwoOpen) {
        if (!(question1 && question2)) {
          toast({
            title: "الرجاء تعبئة جميع الخانات",
            status: 'error',
            duration: 3000,
            position: 'top',
          }); return 
        } 
        

        const request = await fetch('/api/v1/groups', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
          body: JSON.stringify({ title ,description, field, workType,question1, question2}),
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
        fetchGroups();
        settitle('');
        setdesc('');
        setfield('');
        setworktype('');
        setQuestion1('');
        setQuestion2('');
        
      } } catch (error) {
        console.log(error);
        toast({
          title: 'Server Error !',
          status: 'error',
          duration: 3000,
          position: 'top',
        });
      }
      onOneClose()
      onTwoClose()
    };

    useEffect(() => {
      fetchGroups();
    }, []);
   
    return (
      <>
      <Flex  mt={"10"} mb={"10"} mr={['5', '5', '10', '20']} ml={['5', '5', '10', '20']} justifyContent={"space-between"} alignItems={'center'} direction={['column', 'column', 'row','row']} gap={['5', '5']}>
      <Box w={['100%', '100%', '70%', '70%']}>
        <Heading>المجموعات البحثية</Heading>
        <Text>قم بعمل مجموعة بحثية او انضم لفريق بحثي </Text>
      </Box>
      <Box w={['100%', '100%', '30%', '30%']}> 
        <Center>
     
        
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
              onClick={checkLogin()}
            > اضافة مجموعة 
            </Button>
    
              <Modal
              initialFocusRef={initialRef}
              finalFocusRef={finalRef}
              isOpen={isOneOpen}
              onClose={onOneClose}
            >
              <ModalOverlay />
              <ModalContent>
                <ModalHeader>اضافة مجموعة </ModalHeader>
                <ModalCloseButton />
                <ModalBody pb={5}>
                  <FormControl isRequired>
                    <FormLabel>العنوان</FormLabel>
                    <Input value={title} onChange ={(e)=> settitle(e.target.value)}/>
                  </FormControl >
                  <FormControl mt={4} isRequired={true} >
                    <FormLabel>اضافة وصف</FormLabel>
                    <Input  value={description} onChange ={(e)=> setdesc(e.target.value)}/>
                  </FormControl>
                  <FormControl mt={4} isRequired>
                    <FormLabel>التخصص</FormLabel>
                    <Input value={field} onChange ={(e)=> setfield(e.target.value)} />
                  </FormControl>
                  <FormControl mt={4} isRequired>
                  <FormLabel fontWeight= 'bold'>نوع العمل </FormLabel>
                        <Select 
                          icon=""
                          placeholder='.'  
                          onChange={(e)=> setworktype(e.target.value)}> 
                              <option>عن بعد</option>
                              <option>حضوري</option>
                        </Select>
                        <br/>
                  </FormControl>
                </ModalBody>
                <ModalFooter>
                  <Button  onClick={()=>{
                  // onOneClose();
                  // onTwoOpen();
                  addNewGroup()
                  }} colorScheme='blue' ml={240}
                  color={'#efa50e'}
                  bg={'#373E5A'}
                  href={'#'}
                  _hover={{
                    bg: '#efa50e',
                    color:"white"
                  }} >
                  التالي 
                  </Button>
                  <Button  mr={5} onClick={onOneClose}>الغاء</Button> 
                </ModalFooter>
              </ModalContent>
            </Modal>
            
            <Modal
              initialFocusRef={initialRef}
              finalFocusRef={finalRef}
              isOpen={isTwoOpen}
              onClose={onTwoClose}
            >
              <ModalOverlay/>
                <ModalContent>
                <ModalHeader>الرجاء اضافة اسئلتك لمن يريد الانضمام  </ModalHeader>
                <ModalCloseButton />
                <ModalBody pb={5}>
                  <FormControl  isRequired>
                    <FormLabel>السؤال الاول</FormLabel>
                    <Input required value={question1} onChange ={(e)=> setQuestion1(e.target.value)}/>
                  </FormControl>
      
                  <FormControl mt={4}  isRequired>
                    <FormLabel>السؤال الثاني</FormLabel>
                    <Input   required value={question2} onChange ={(e)=> setQuestion2(e.target.value)}/>
                  </FormControl>
                </ModalBody>
      
                <ModalFooter> 
                  <Button  onClick={ addNewGroup} color={'#efa50e'}
              bg={'#373E5A'}
              href={'#'}
              _hover={{
                bg: '#efa50e',
                color:"white"
              }} ml={240}>
                  حفظ  
                  </Button>
                  <Button mr={5} onClick={onTwoClose}>الغاء</Button>
                </ModalFooter>

              </ModalContent>
            </Modal>
          </Center>
        </Box>
      </Flex>
      
      <Box mt={"5"} mb={"10"} mr={['5', '5', '10','20']} ml={['5', '5', '10','20']}>
        <Grid templateColumns={['repeat(1, 1fr)', 'repeat(1, 1fr)', 'repeat(2, 1fr)']} gap={"10"}>
          {group.map((item)=>{
            return (
              <Box key={item.id} centerContent borderRadius={"10"} boxShadow='md' p='4' rounded='md' bg='white' >
                <GridItem w='100%' >
                  <Text textAlign={"center"} mb={10}  fontWeight={"bold"}   color={"black"}>{item.title}</Text>
                  <HStack    mt={4} spacing='15px'> 
                    <Text   w='70px' h='10' color={"black"}>التفاصيل:</Text>
                    <Text  w='70' h='10'   textAlign={"center"} color={"black"}>{item.description}</Text>
                  </HStack> 
                    
                  <HStack mt={4} spacing='40px'> 
                    <Text  w='70' h='10'color={"black"}>التخصص:</Text>
                    <Box    borderRadius='md' bg='#fff9df' color='#373e5a'  w={40}   h={8}>
                      <Text w='75' h='10' textAlign={"center"} color={"#white"}>{item.field}</Text>
                    </Box>
                  </HStack>
                      
                  <HStack  mt={4} spacing='15px'>
                    <Text    w='70' h='10' color={"black"}>طبيعة العمل :</Text>
                    <Box   mt={"5"} mb={"5"} mr={'5'} ml={'5'} borderRadius='md' bg='#373E5A' color='white'  w={40}    h={8}>
                      <Text  w='70' h='10' textAlign={"center"} color={"#white"}>{item.workType}</Text>
                    </Box>
                  </HStack>

                </GridItem> 
                <Link  to={`/details/${item.id}`}>
                  <Button  mr={100} mt={4}>المزيد</Button>
                </Link>
              </Box>
            ) 
          })}
        </Grid>
      </Box>     
      </>
    );
}


export default Groups;