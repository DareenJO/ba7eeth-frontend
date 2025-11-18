import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container, Button, Input, Image,useMediaQuery,
  FormLabel, FormControl, Link, Grid, GridItem, Flex, Text, useToast, Select, Hide, Show, Center, Box
} from '@chakra-ui/react';
import {
  ChevronLeftIcon, PlusSquareIcon, EmailIcon, UnlockIcon,
  EditIcon
} from '@chakra-ui/icons'


export const RegisterPage = () =>{ 
  const [email, setEmail]=useState('')
  const [username, setUsername]=useState('')
  const [password, setPassword]= useState('')
  const [password2, setPassword2]= useState('')
  const [gender, setGender]= useState('')
  const [major, setMajor]= useState('')

  const [isLargerThan1280] = useMediaQuery('(min-width: 1280px)')

  const navigate= useNavigate();
 
  const toast =useToast();

  const submitRegister = async ()=>{
     try{
     if (password!==password2){
         toast({
         title: `كلمة المرور غير مطابقة`,
         status: 'error',
         duration: 3000,
         position: 'top',
         })
         return;
     }

     const request =await fetch('/api/v1/auth/register',{
         method: 'POST',
         headers:{
             'Content-Type':'application/json',
         },
         body: JSON.stringify({ username, password, email, gender, major }),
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
       navigate('/login')
     } catch (error) {
         toast({
           title: 'خطأ بالخادم !',
           status: 'error',
           duration: 3000,
           position: 'top',
         });
       }
  }

  return (
    <>
        <Box mt={10}>
          <Container
            as='b'
            fontSize={'3xl'}
            color="#f88d00"
            centerContent>
            منصـة باحــث
          </Container>
        </Box>  
       
               
      <Grid templateColumns={['repeat(1,1fr)','repeat(1,1fr)','repeat(1,1fr)','repeat(2,1fr)']} h={'60%'} m={'10'}  >
      {/* <Grid> */}
        {/* <GridItem> */}
          <GridItem colSpan={['2','2','2','1']}>
          {isLargerThan1280 ?
          <Center>
          <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} p={'12'} rowGap={4} width={800} height={550}>
            <FormControl>
            <FormLabel
                font-size='6xl'>
                اسم المستخدم <EditIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              <Input type='name'
                placeholder="أدخل اسمك"
                className="input-name"
                name="password"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                boxShadow='2xl'
                p='5'
                width="80"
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
                width="80"
                p='5'
              />
              <br /><br />

              <FormLabel
                font-size='6xl'>
               تأكيد كلمة المرور  <UnlockIcon w={5} h={5} color="#efa50e" />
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
            </FormControl>

            <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} p={'12'} rowGap={4} width={400} mr={290} mt={-527} >
              <FormControl>
              <br /><br />
              <br /><br />
              <br /><br />
              <br /><br />
                
              <FormLabel>
                البريد الإلكتروني <EmailIcon w={5} h={5} color={"#efa50e"} />
              </FormLabel>
              <Input type='email'
                placeholder="أدخل بريدك"
                className="input-email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                boxShadow='2xl'
                width="80"
                p='5'
              />
                <br /><br />
                <FormLabel
                font-size='6xl'>
                الجنس <ChevronLeftIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              
              <Select 
              type='gender'
                placeholder="إختر"
                className="input-gender"
                name="password"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                boxShadow='2x1'
                //p='5'
                width="80"
                
              >
                <option value='أنثى'>أنثى </option>
                <option value='ذكر'>ذكر  </option>
              </Select>
                <br></br>


                <FormLabel
                  font-size='6xl'>
                  التخصص
                </FormLabel>
                <Input type='name'
                placeholder="أدخل تخصصك"
                className="input-name"
                name="password"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                boxShadow='2xl'
                p='5'
                width="80"
              />
                <br></br>

              </FormControl>
            </Flex>

            <Box>
              <Flex direction={'column'} justifyContent={'center'} alignItems={'center'}>
              <Button
                className="submit1"
                onClick={submitRegister}
                w={250}
                color={'#efa50e'}
              bg={'#373E5A'}
              href={'#'}
              _hover={{
                bg: '#efa50e',
                color:"white"
              }} >
                تسجيل حساب
              </Button>
              <Link href="/login">
                <Button
                  color='#373e5a'
                  variant={'link'}> لديك حساب؟ قم بتسجيل الدخول
                </Button>
              </Link>
              </Flex>
            </Box>

          </Flex>

          </Center>
          
          :

          <Center
          >
            
          <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} p={'20'} rowGap={5}>
          
           
            <FormControl>
            <FormLabel
                font-size='6xl'>
                اسم المستخدم <EditIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              <Input type='name'
                placeholder="أدخل اسمك"
                className="input-name"
                name="password"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                boxShadow='2xl'
                p='5'
                width="80"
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
                width="80"
                p='5'
              />
              <br /><br />

              <FormLabel
                font-size='6xl'>
               تأكيد كلمة المرور  <UnlockIcon w={5} h={5} color="#efa50e" />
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
            
            <br /><br />
              <FormLabel>
                البريد الإلكتروني <EmailIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              <Input type='email'
                placeholder="أدخل بريدك"
                className="input-email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                boxShadow='2xl'
                width="80"
                p='5'
              />
                <br /><br />
                <FormLabel
                font-size='6xl'>
                الجنس <ChevronLeftIcon w={5} h={5} color="#efa50e" />
              </FormLabel>
              <Select type='gender'
                placeholder="إختر "
                className="input-gender"
                name="password"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                boxShadow='2xl'
                // p='5'
                width="80"
              >
                <option value='أنثى'>أنثى </option>
                <option value='ذكر'>ذكر  </option>
              </Select>
                <br></br>


                <FormLabel
                  font-size='6xl'>
                  التخصص
                </FormLabel>
                <Input type='name'
                placeholder="أدخل تخصصك"
                className="input-name"
                name="password"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                boxShadow='2xl'
                p='5'
                width="80"
              />
                <br></br>
                <br></br>
                <br></br>
                <Box>
              <Flex direction={'column'} justifyContent={'center'} alignItems={'center'}>
                <Button
                className="submit1"
                onClick={submitRegister}
                w={250}
                color={'#efa50e'}
              bg={'#373E5A'}
              href={'#'}
              _hover={{
                bg: '#efa50e',
                color:"white"
              }} >
                تسجيل حساب
              </Button>
              <Link href="/login">
                <br></br>
                
                <Button
                  color='#373e5a'
                  variant={'link'}> لديك حساب؟ قم بتسجيل الدخول
                </Button>
              </Link>
              </Flex>
            </Box>

              </FormControl>
            </Flex>

          </Center>
          }
        </GridItem>
 
        <GridItem >
          <Show breakpoint='(min-width: 1280px)'>
              <Flex direction={'column'} justifyContent={'center'} alignItems={'center'} w={'100%'} h={'50%'}>
                <Image src='/images/4.png'
                  width={"75%"}
                  h={"80%"}
                  mt={190}
                  ml={65}
                />
              </Flex>
            </Show>
        </GridItem> 

      </Grid>
    </>
  )

}
