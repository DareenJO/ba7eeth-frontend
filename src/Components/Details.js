// import React from 'react'
import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Details(){



    return (

        <>
          <div>

<input placeholder='Title' ></input>
<input placeholder='Description '></input>
<select name="worktype" >
  <option value="Remote">Remotly</option>
  <option value="onsite">Onsite</option>
</select>
<select name="Field" >
  <option value="Science ">Remotly</option>
  <option value="Engineering ">Onsite</option>
  <option value="Medicine  ">Onsite</option>
  <option value="Computer  ">Onsite</option>
  <option value="Other  ">Onsite</option>
</select>

<input placeholder='question'></input>


<button>Add</button>
</div>



        </>
    )




}


export default Details;