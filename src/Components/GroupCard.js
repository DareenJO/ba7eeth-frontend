import React from 'react'
import { useToast, Box, Tabs,Tab, TabList,TabPanel,TabPanels, Flex, Thead, Th, Tr,Td,  Table, Tbody, Grid, Container, Text, Button, GridItem, HStack } from '@chakra-ui/react'





export default function GroupCard({id,title,field,workType,description,deleteUserGroup}) {
  return (
    <>
        <Box centerContent borderRadius={"10"} boxShadow='md' p='4' rounded='md' bg='white' key={id}>
            <GridItem w='100%' >
                <Text textAlign={"center"} mb={10}  fontWeight={"bold"}   color={"black"}>{title}</Text>
                <HStack    mt={4} spacing='15px'> 
                    <Text   w='70px' h='10' color={"black"}>التفاصيل:</Text>
                    <Text  w='70' h='10'  textAlign={"center"} color={"black"}>{description}</Text>
                </HStack> 
                <HStack mt={4} spacing='40px'> 
                    <Text  w='70' h='10'color={"black"}>التخصص :</Text>
                    <Box    borderRadius='md' bg='#fff9df' color='#373e5a'  w={40}   h={8}>
                        <Text w='75' h='10' textAlign={"center"} color={"#white"}>{field}</Text>
                    </Box>
                </HStack>
                <HStack  mt={4} spacing='15px'>
                    <Text    w='70' h='10' color={"black"}>طبيعة العمل :</Text>
                    <Box   mt={"5"} mb={"5"} mr={'5'} ml={'5'} borderRadius='md' bg='#373E5A' color='white'  w={40}    h={8}>
                        <Text  w='70' h='10' textAlign={"center"} color={"#white"}>{workType}</Text>
                    </Box>
                </HStack>
                <Button onClick={() => deleteUserGroup(id)} backgroundColor='white' textColor={'red.400'}>حذف</Button>
            </GridItem> 
            </Box>

    </>
  )
}
