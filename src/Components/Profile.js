import { useToast, Box, Tabs,Tab, TabList,TabPanel,TabPanels, Flex, Thead, Th, Tr,Td,  Table, Tbody, Grid, Container, Text, Button, GridItem, HStack } from '@chakra-ui/react'
import React, {useState,useEffect} from 'react'
import { calcLength } from 'framer-motion'
import GroupCard from './GroupCard'
import SurveyCard from './SurveyCard'

function Profile() {
    const [surveyObj, setSurveyObj] = useState([])
    const [groupObj, setGroupObj] = useState([]) 
    const [orderObj, setOrderObj] = useState([]) 
    const toast = useToast();
    const user = JSON.parse(localStorage.getItem('user'))


    const fetchUserSurveys = async () => {
        const request = await fetch('/api/v1/survey/usersurvey', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
        });
        const data = await request.json();
        return data;
  
    };

    const fetchUserGroups = async () => {
        const request = await fetch('/api/v1/groups/usergroup', {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
        });
        const data = await request.json();
        return data;
        
    };
    
    const fetchGroupOrders = async () => {
        const request = await fetch(`/api/v1/groups/joined/${user.id}`, {
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
        });
        const data = await request.json();
        return data;
    };

    const deleteUserSurvey = async (id) => {
        try {
        const request = await fetch(`/api/v1/survey/${id}`, {
            method: 'DELETE',
            headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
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
        setSurveyObj(surveyObj.filter((survey) => {
            return id !== survey.id
        }))
        } catch (error) {
        toast({
            title: 'Server Error !',
            status: 'error',
            duration: 3000,
            position: 'top',
        });
        }
  };

    const deleteUserGroup = async (id) => {
      try {
        const request = await fetch(`/api/v1/groups/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
          },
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
        setGroupObj(groupObj.filter((group) => {
            return id !== group.id 
        }));
        window.location.reload();
      } catch (error) {
        console.log(error);
        toast({
          title: 'Server Error !',
          status: 'error',
          duration: 3000,
          position: 'top',
        });
      }
    };

    const deleteGroupOrder = async (groupid) => {
        try {
        const request = await fetch(`/api/v1/groups/answers/${groupid}`, {
            method: 'DELETE',
            headers: {
            Authorization: 'Bearer ' + localStorage.getItem('token'),
            },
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
        setOrderObj(orderObj.filter((order) =>
            groupid !== order.id 
        ));

        
        // fetchGroupOrders()
        } catch (error) {
        console.log(error);
        toast({
            title: 'Server Error !',
            status: 'error',
            duration: 3000,
            position: 'top',
        });
        }
  };
 

    useEffect(() => {
        const getData = async ()=>{
           const qq= await fetchUserSurveys();
           const qqq=await fetchUserGroups();
           const qqqq=await fetchGroupOrders();
           setSurveyObj(qq);
           setOrderObj(qqqq);
           setGroupObj(qqq);
        }
        getData();
      }, []);


  return (
    <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} gap={10}>
        <Box w={'90%'}  backgroundImage="url('../images/profileBackgroud.jpeg')">
            <Table borderRadius={10} boxShadow={'md'} mt={'80px'} mb={'80px'} bg={'white'}>
                <Thead>
                    <Tr>
                        <Th colSpan={5} textAlign={'center'} p={10} fontSize={'lg'}> أهلًا <Text as="span" color={'#efa303'}>{user && user.username}</Text></Th>
                    </Tr>
                </Thead>
                <Tbody>
                    <Tr textColor={'#45aab4'} >
                        <Td textAlign={'center'} borderBottom={'0px'}>البريد الالكتروني</Td>
                        <Td textAlign={'center'} borderBottom={'0px'}>الجنس</Td>
                        <Td textAlign={'center'} borderBottom={'0px'}>التخصص</Td>
                    </Tr>
                    <Tr>
                        <Td textAlign={'center'}>{user && user.email}</Td>
                        <Td textAlign={'center'}>{user && user.gender}</Td>
                        <Td textAlign={'center'}>{user && user.major}</Td>
                    </Tr>
                </Tbody>
            </Table>
        </Box>

        <Box w={'90%'}>
        <Tabs>
            <TabList>
                <Tab>استبياناتي</Tab>
                <Tab>مجموعاتي البحثية</Tab>
                <Tab>طلبات الانضمام لمجموعاتي</Tab>

            </TabList>

            <TabPanels>
                {/* my surveys */}
                <TabPanel>
                    <Grid templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)', 'repeat(3, 1fr)']} gap={"10"}>
                        {surveyObj.map((item,index)=>{
                            return (
                                <SurveyCard
                                id={item.id}
                                title={item.title}
                                duration={item.duration}
                                link={item.link}
                                field={item.field}
                                deleteUserSurvey={deleteUserSurvey}
                                
                                ></SurveyCard>
                                )
                            })}
                    </Grid>
                </TabPanel>
                {/* my groups */}
                <TabPanel>
                    <Box mt={"5"} mb={"10"} mr={['5', '5', '10','20']} ml={['5', '5', '10','20']}>
                        <Grid templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)', 'repeat(3, 1fr)']} gap={"10"}>
                        {groupObj.map((item,index)=>{
                            return (
                                <GroupCard 
                                id={item.id}
                                title={item.title}
                                workType={item.workType}
                                description={item.description}
                                field={item.field}
                                deleteUserGroup={deleteUserGroup}
                            
                                
                               
                                ></GroupCard>
                                
                            )
                        })}
                        </Grid>
                    </Box> 
                </TabPanel>
                
                {/* orders to join my groups */}
                <TabPanel>
                <Grid templateColumns={['repeat(1, 1fr)', 'repeat(2, 1fr)', 'repeat(3, 1fr)']} gap={"10"}>
                        {orderObj.length > 0 &&  orderObj.map((item,index)=>{
                            return (
                                <Box centercontent borderRadius={"10"} boxShadow='md' p='4' rounded='md' bg='white'key={index}>
                                <GridItem w='100%'>
                                    <Container centerContent>
                                        <Text borderRadius={"5"} backgroundColor={"#EFA303"} color={"white"} pl={"10"} pr={"10"} pt={"2"} pb={"2"} fontWeight={"bold"}>{item.group.title} </Text>
                                        <br/>
                                        <Text textAlign={"center"} color={"black"}>{item.group.question1}</Text>
                                        <Text textAlign={"center"} color={"#45AAB4"}>{item.answer1}</Text>
                                        <br/>
                                        <Text textAlign={"center"} color={"black"}>{item.group.question2}</Text>
                                        <Text textAlign={"center"} color={"#45AAB4"}>{item.answer2}</Text>
                                        <br/>
                                        <Text textAlign={"center"} color={"black"}>رقم التواصل</Text>
                                        <Text textAlign={"center"} color={"#45AAB4"}>{item.phone}</Text>
                                         
                                        <Button onClick={() => deleteGroupOrder(item.id)} backgroundColor='white' textColor={'red.400'}>حذف</Button>  
                                    </Container>
                                </GridItem>
                                </Box>
                                )
                            })}
                    </Grid>
                </TabPanel>
            </TabPanels>
        </Tabs>
        </Box>
    </Flex>
  )
}

export default Profile