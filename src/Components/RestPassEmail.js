import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container, Button, Input, Image,useToast,Stack,
  FormLabel, FormControl, Checkbox,Box, Link, Grid, GridItem, Flex, Text, Hide, Show
} from '@chakra-ui/react';
import { EmailIcon, UnlockIcon } from '@chakra-ui/icons'



export const RestPassEmail = (props) => {
  const [email, setEmail] = useState('');
  const [inputtype , setinputtype] = useState('email')
  const navigate = useNavigate();
  const toast = useToast();



  const submitLogin = async () => {
    try {
      const request = await fetch("/api/v1/auth/email-reset-password", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({email}),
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
      navigate('/');
    } catch (error) {
      toast({
        title: 'Server Error !',
        status: 'error',
        duration: 3000,
        position: 'top',
      });
    }
  };




  return (
    <>
      {/* <Grid templateColumns={'repeat(2,1fr)'} templateRows={'repeate(2,1fr)'} h={'60%'} m={'10'}> */}
        {/* <GridItem colSpan={'2'}> */}

        <Box mt={10}>
          <Container
            as='b'
            fontSize={'3xl'}
            color="#45AAB4"
            centerContent>
            منصـة باحــث
          </Container>
        </Box>  
        {/* </GridItem> */}
  

        <Box  mt={10}>
            <Container centerConten  maxW='500px' >

        <Grid templateColumns={'repeat(2,1fr)'} templateRows={'repeate(2,1fr)'} h={'60%'} m={'10'}>
        <GridItem colSpan={['2', '2', '1']}>
          <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} p={'20'} rowGap={5}>
            { inputtype === 'email' &&
            <FormControl>
              <FormLabel>
                البريد الإلكتروني <EmailIcon w={5} h={5} color="#45AAB4" />
              </FormLabel>
              <Input type='email'
                placeholder="أدخل بريدك"
                className="input-email"
                name="email"
                value={email.email}
                onChange={(e) => setEmail(e.target.value)}
                boxShadow='2xl'
                width="80"
                p='5'
              />
              <br /><br />
              {/* <Text color={'red'} textAlign={'center'}>{err}</Text> */}
            </FormControl>}
            
            

            <Button
              className="submit1"
              onClick={submitLogin}

             // disabled={submit}
              // w={{ base: '200', md: '250', lg: '180' }}
              
              color="#45AAB4" >
             استعادة كلمة السر
            </Button>

          </Flex>
        </GridItem>

      </Grid>
      </Container>
      </Box>
    </>
  )
}
