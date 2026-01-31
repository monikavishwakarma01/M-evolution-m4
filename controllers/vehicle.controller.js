import supabase from '@supabase/supabase-js';
import { supabase } from './../config/supabase.js';

export const addvehicle = async(req,res)=>{
  const {  ownerid, name, rate_per_km, registration_number } = req.body;

  const{ data, error} = await supabase
   .from('vehicle')
   .insert([{
    owner_id: ownerid,
    name: name,
    rate_per_km: rate_per_km,
    registration_number: registration_number
   }])
     
   if(error){
    return res.status(400).json({error: error.message});
   }

   res.status(201).json({message:"vehicle added successfully", vehicle: data});
}

export const assignDriverToVehicle = async(req,res)=>{
    const { vehicleId} = req.params;
    const { driverId}= req.body;

    const { data, error } = await supabase
     .from('vehicle')
     .update({ driver_id: driverId })
     .eq('id', vehicleId)

     if(error){
        return res.status(400).json({error: error.message})
     }
 
     res.status(200).json({message:"driver assigned to vehicle successfully", vehicle:data});
}


export const getVehicleById = async(req, res)=>{
    const { id } = req.params;

    const{ data, error } = await supabase
     .from('vehicle')
     .select('*')
     .eq('id',id)
    .single();

    if(error){
        return res.status(400).json({error:error.message})
    }

    res.status(200).json({vehicle:data});

}