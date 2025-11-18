import React from 'react'
import {Routes, Route} from 'react-router-dom'
import {Login} from './Login'
import {RegisterPage}  from './Register'
import AllSurveys from './AllSurveys'
import Footer from './Footer'
import Navbar from './NavBar'
import Home from './Home'
import Groups from '../Components/Groups'
import {ChakraProvider, theme,} from '@chakra-ui/react'
import ProtectedRoute from './ProtectedRoute';
import Profile from '../Components/Profile'
import { tsConstructorType } from '@babel/types'
import JoiningGroup from './JoiningGroup'
import { RestPassEmail } from './RestPassEmail'
import ResetPass from './ResetPass'




function Routers() {
//  class constructor(props){
//     super(props)
//     this.state = {
//       //1-logged in , 0- not logged in
//       auth:0,
// }
//   }
//  const authHandler =() =>{
//   this.setState({auth: !this.state.auth})
//   }
  return (
    <div>
      <Navbar 
      // login ={this.authHandler} status={this.state.auth}
      />
      {/* <BrowserRouter> */}
      {/* <ChakraProvider theme={theme}> */}
        <Routes> 
            <Route exact path="/" element={<Home/>}  />  
            <Route path = "/register" element = {<RegisterPage />}/> 
            <Route path = "/login" element = {<Login/>}/>
            <Route path="/reset-password/:token" element={<ResetPass/>}/>
            <Route path="/reset-password" element={<RestPassEmail/>}/>
            <Route path = "/survey" element = {<AllSurveys/>}/>
            <Route element={<ProtectedRoute />}>
                <Route path='/profile' element = {<Profile/>}/>
            </Route>
              
            <Route path = "/Groups" element = {<Groups/>}/>
            <Route element={<ProtectedRoute />}>
                 <Route path = "/details/:id" element={<JoiningGroup/>}/>
            </Route>
        </Routes>
        {/* </ChakraProvider> */}
        {/* </BrowserRouter> */}
        <Footer
         
        
        />
    </div>
  )
}


export default Routers