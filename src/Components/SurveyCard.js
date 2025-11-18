import React from 'react'
import { useToast, Box, Tabs,Tab, TabList,TabPanel,TabPanels, Flex, Thead, Th, Tr,Td,  Table, Tbody, Grid, Container, Text, Button, GridItem, HStack } from '@chakra-ui/react'
import {ArrowForwardIcon } from '@chakra-ui/icons'





export default function SurveyCard({id,title,field,duration,link,deleteUserSurvey}) {
  return (
    <>
        <Box centercontent borderRadius={"10"} boxShadow='md' p='4' rounded='md' bg='white' key={id}>
            <GridItem w='100%'>
                <Container centerContent>
                    <Text borderRadius={"5"} backgroundColor={"#EFA303"} color={"white"} pl={"10"} pr={"10"} pt={"2"} pb={"2"} fontWeight={"bold"}>{field} </Text>
                    <Text pt={"4"} pb={"4"} textAlign={"center"} color={"#373e5a"}>{title}</Text>
                    <a target="_blank" href={link} >
                        <Button textAlign={"center"} color={"#EFA303"} leftIcon={<ArrowForwardIcon/>} bg={"white"} _hover={'white'}>{duration}</Button>
                    </a>
                    <Button onClick={() => deleteUserSurvey(id)} backgroundColor='white' textColor={'red.400'}>حذف</Button>
                </Container>
            </GridItem>
        </Box>
    </>
  )
}
