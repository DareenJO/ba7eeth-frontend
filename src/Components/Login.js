import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container, Button, Input, Image,useToast,
  FormLabel, FormControl, Checkbox,Box, Link, Grid, GridItem, Flex, Text, Hide, Show
} from '@chakra-ui/react';
import { EmailIcon, UnlockIcon } from '@chakra-ui/icons'

const fetchUserInfo = async () => {
  const request = await fetch('/api/v1/auth/user', {
      method: 'GET',
      headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token'),
      },
  });
  const data = await request.json();
  localStorage.setItem('user', JSON.stringify(data))
};

export const Login = (props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const toast = useToast();

  const submitLogin = async () => {
    try {
      const request = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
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
      localStorage.setItem('token', data.token);
      fetchUserInfo()
      navigate('/');
    } catch (error) {
      toast({
        title: 'خطأ بالخادم !',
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
            color="#f88d00"
            centerContent>
            منصـة باحــث
          </Container>
        </Box>  
        {/* </GridItem> */}

        <Grid templateColumns={'repeat(2,1fr)'} templateRows={'repeate(2,1fr)'} h={'60%'} m={'10'}>
        <GridItem colSpan={['2', '2', '1']}>
          <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} p={'20'} rowGap={5}>
            <FormControl>
              <FormLabel>
                البريد الإلكتروني <EmailIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              <Input type='email'
                placeholder="أدخل بريدك"
                className="input-email"
                name="email"
                value={email.email}
                onChange={(e) => setEmail(e.target.value)}
                boxShadow='2xl'
                p='5'
              />
              <br /><br />
              <FormLabel
                font-size='6xl'>
                كلمة المرور  <UnlockIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              <Input type='password'
                placeholder="********"
                className="input-password"
                name="password"
                value={password.password}
                onChange={(e) => setPassword(e.target.value)}
                boxShadow='2xl'
                p='5'
              />
              {/* <Text color={'red'} textAlign={'center'}>{err}</Text> */}
            </FormControl>

            <Flex justifyContent={'space-between'} w={"100%"}>
              <Checkbox colorScheme='teal' color={"#373e5a"}> تذكرني</Checkbox>
              <Link color='#373e5a' href="/reset-password">
                نسيان كلمة المرور
              </Link>
            </Flex>

            <Button
              className="submit1"
              onClick={submitLogin}

             // disabled={submit}
              w={195}
              color={'#efa50e'}
              bg={'#373E5A'}
              href={'#'}
              _hover={{
                bg: '#efa50e',
                color:"white"
              }} >
              تسجيل الدخول
            </Button>

            <Link href="/register">
              <Button
                color='#373e5a'
                mr={-1}
                variant={'link'}
              > ليس لديك حساب؟ قم بالتسجيل
              </Button>
            </Link>

          </Flex>
        </GridItem>

        
          <Show breakpoint='(min-width: 768px)'>
          <GridItem>
            <Flex justifyContent={'center'} alignItems={'center'} w={'100%'} h={'100%'}>
                <Image src='./images/4.png'
                  width={"70%"}
                  h={"70%"}
                />
              </Flex>    
            </GridItem>    
          </Show>

      </Grid>
    </>
  )
}

// export default Login