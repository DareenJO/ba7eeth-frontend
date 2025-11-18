import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useNavigate } from "react-router-dom";
import {
    Container, Button, Input, Image,useToast,Stack,VStack,
    FormLabel, FormControl, Checkbox,Box, Link, Grid, GridItem, Flex, Text, Hide, Show, Center
  } from '@chakra-ui/react';
import { EmailIcon, UnlockIcon } from '@chakra-ui/icons'
import { RestPassEmail } from './RestPassEmail';
import { Login } from './Login';



export default function ResetPass() {
    const resettoken = useParams().token;
    const [password, setPassword]= useState('')
    const [password2, setPassword2]= useState('')
    const navigate = useNavigate();
    const toast = useToast();

    const submitLogin = async () => {
        try {

            if (password!==password2){
                toast({
                title: `You passwords doesn't match`,
                status: 'error',
                duration: 3000,
                position: 'top',
                })
                return;
            }  

          const request = await fetch('/api/v1/auth/reset-password', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ password,resettoken }),
          });
          const data = await request.json();
          if (request.status !== 200) {
            toast({
              title: data.message,
              status: 'error',
              duration: 3000,
              position: 'top',
            });
            navigate("/reset-password")
            return;
          }
          toast({
            title: data.message,
            status: 'success',
            duration: 3000,
            position: 'top',
          });
          navigate("/login")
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
            <VStack>
            <Box   mt={10}>
            <Container centerConten  maxW='500px'>
    
            <Grid templateColumns={'repeat(2,1fr)'} templateRows={'repeate(2,1fr)'} h={'60%'} m={'10'}>
            <GridItem colSpan={['2', '2', '1']}>
              <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} p={'20'} rowGap={5}>
                <FormControl>
                <FormLabel
                font-size='6xl'>
                كلمة المرور  <UnlockIcon w={5} h={5} color="#45AAB4" />
              </FormLabel>
              <Input type='password'
                placeholder="********"
                className="input-password"
                name="password"
                value={password.password}
                onChange={(e) => setPassword(e.target.value)}
                boxShadow='2xl'
                width="80"
                p='5'
              />
                  <br /><br />
                  <FormLabel
                font-size='6xl'>
               تأكيد كلمة المرور  <UnlockIcon w={5} h={5} color="#45AAB4" />
              </FormLabel>
              <Input type='password'
                placeholder="********"
                className="input-password"
                name="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                boxShadow='2xl'
                width="80"
                p='5'
              />
                  {/* <Text color={'red'} textAlign={'center'}>{err}</Text> */}
                </FormControl>
              
                <Button
               
                   marginTop={30}
                  className="submit1"
                  onClick={submitLogin}
                 //  w={{ base: '500', md: '500', lg: '500' }}
                 
                  color="#45AAB4" >
                 {/* // disabled={submit} */}
            
                 
                  تغيير كلمة السر
                </Button>
                
                
                
               
    
              </Flex>
            </GridItem>
    
    
          </Grid>
          </Container>
          </Box>
          </VStack>
        </>
      )
    }
    
    // export default Login
{/* <Button
              className="submit1"
              onClick={submitEmail}
              w={195}
              color="#45AAB4" >
              ارسال
            </Button> */}