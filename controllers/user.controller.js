import supabase from '@supabase/supabase-js'
import { supabase } from './../config/supabase.js';

export const addUsers = async (req, res)=>{
     const { name, email, password, role } = req.body;

    if(!name || !email || !password || !role){
        return res.status(404).send("put all require fields")
    }

     const { data,error } = await supabase
      .from('users')
      .insert([{
        name:name,
        email:email,
        password:password,
        role:role
      }])

      if(error){
        return res.status(400).send({error:error.message})
      }

      res.status(200).send({message:"user is added", data})
    
      
}