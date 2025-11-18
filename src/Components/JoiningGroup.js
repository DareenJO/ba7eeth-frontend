import React from "react";
import {
    useToast,
    Text,
    Grid, 
    GridItem,
    Box,
    HStack,
    Button,
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    useDisclosure,
    FormControl,
    FormLabel,
    Input,
    // useToast
} from '@chakra-ui/react'
import { useState, useEffect } from 'react';
import { useParams } from "react-router-dom";


function JoiningGroup(){
    const group = useParams();
    const group_id = group.id
    const [groupCall, setGroupCall] = useState({});
    const initialRef = React.useRef(null)
    const finalRef = React.useRef(null)
    const { isOpen : isOneOpen, onOpen:onOneOpen , onClose:onOneClose } = useDisclosure()
    const { isOpen : isTwoOpen, onOpen:onTwoOpen , onClose:onTwoClose } = useDisclosure()
    const [answer1, setAnswer1] = useState('');
    const [answer2, setAnswer2] = useState('');
    const [phone, setPhone] = useState('');
    const toast = useToast();
    const user = JSON.parse(localStorage.getItem('user'));
    const joined_user_id = user.id;
    const [groupTitle, setGroupTitle] = useState('')
    const [leaderId, setLeaderId] = useState('')



    const fetchcardrGroups1 = async () => {
    const request = await fetch(`/api/v1/groups/${group_id}`, {
        method: 'GET',
        headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
        },
    });
    const data = await request.json();
    console.log(data)
    setGroupCall(data);
    setLeaderId(data.user_id)
    };
    
    const fetchGroupsAnswers = async () => {
        console.log(answer1, answer2, phone, leaderId, joined_user_id, group_id)
        const request = await fetch(`/api/v1/groups/answers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
            body: JSON.stringify({answer1, answer2, phone,leaderId ,joined_user_id, group_id})
        });
        const data = await request.json();
        if (request.status !== 200) {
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
        };


    useEffect(() => {
    fetchcardrGroups1();
    }, []);
   
    return (
      <Box mt={"5"} mb={"10"} mr={['5', '5', '10','20']} ml={['5', '5', '10','20']}>
      <Grid templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)', 'repeat(3, 1fr)']} gap={"10"}>
              <Box centerContent borderRadius={"10"} boxShadow='md' p='4' rounded='md' bg='white' key={groupCall.id}>
                  <GridItem w='100%' >
                      <Text textAlign={"center"} mb={10}  fontWeight={"bold"}   color={"black"}>{groupCall.title}</Text>
                      <HStack    mt={4} spacing='15px'> 
                          <Text   w='70px' h='10' color={"black"}>التفاصيل:</Text>
                          <Text  w='70' h='10'  textAlign={"center"} color={"black"}>{groupCall.description}</Text>
                      </HStack> 
                      <HStack mt={4}spacing='40px'> 
                          <Text  w='70' h='10'color={"black"}>التخصص :</Text>
                          <Box    borderRadius='md' bg='#fff9df' color='#373e5a'  w={40}   h={8}>
                              <Text w='75' h='10' textAlign={"center"} color={"#white"}>{groupCall.field}</Text>
                          </Box>
                      </HStack>
                      <HStack  mt={4}spacing='15px'>
                          <Text    w='70' h='10' color={"black"}>طبيعة العمل :</Text>
                          <Box   mt={"5"} mb={"5"} mr={'5'} ml={'5'} borderRadius='md' bg='#373E5A' color='white'  w={40}    h={8}>
                              <Text  w='70' h='10' textAlign={"center"} color={"#white"}>{groupCall.workType}</Text>
                          </Box>
                      </HStack>
                  </GridItem> 

                  <Button 
                  mr={100} mt={4}
                    fontFamily={'Noto Sans Arabic'}
                    onClick={onOneOpen}
                    >انضمام
                  </Button>
                    <Modal
                    initialFocusRef={initialRef}
                    finalFocusRef={finalRef}
                    isOpen={isOneOpen}
                    onClose={onOneClose}
                    >
                    <ModalOverlay />
                    <ModalContent>
                        <ModalHeader>طلب انضمام</ModalHeader>
                        <ModalCloseButton />
                        <ModalBody pb={5}>
                            <FormControl>
                                <FormLabel>{groupCall.question1}</FormLabel>
                                <Input required value={answer1} onChange ={(e)=> setAnswer1(e.target.value)}/>
                            </FormControl>
                            <FormControl mt={4}>
                                <FormLabel>{groupCall.question2}</FormLabel>
                                <Input       required value={answer2} onChange ={(e)=> setAnswer2(e.target.value)}/>
                            </FormControl>
                            <FormControl mt={4}>
                                <FormLabel>رقم الجوال</FormLabel>
                                <Input placeholder="05****" maxLength={10} minLength={10} required  value={phone} onChange ={(e)=> setPhone(e.target.value)}/>
                            </FormControl>
                        </ModalBody>
                        <ModalFooter>
                            <Button onClick={()=>{
                                onOneClose();
                                onTwoOpen();
                                fetchGroupsAnswers();
                                }} colorScheme='blue' ml={240}>
                                انضمام 
                            </Button>
                            <Button mr={6} >الغاء</Button> 
                        </ModalFooter>
                    </ModalContent>
                    </Modal>



              </Box>
            </Grid>
        </Box> 
    )
}


export default JoiningGroup;