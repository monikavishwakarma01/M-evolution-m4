import supabase from '@supabase/supabase-js';
import { supabase } from './../config/supabase.js';


export const   createTrip= async(req,res) =>{
    const { vehicle_id,location, start_date, end_date, distance_km } = req.body;
    const { data, error } = await supabase
        .from('trip')
        .insert([
            {
                vehicle_id: vehicle_id,
                location: location,
                start_date: start_date,
                end_date: end_date,
                distance_km: distance_km
            }
        ]);
    if(error){
        return res.status(400).json({error: error.message});
    }
    res.status(201).json({message:"Trip created successfully", trip: data});
}

export const getTripById = async(req,res)=>{
    const { id } = req.params;
    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .eq('id', id)
      .single()

      if(error){
        return res.status(400).json({error: error.mesage})
      }

      res.status(200).json({trip:data});
}

export const updateTrip = async(req,res)=>{
    const { id } = req.params;
    const { vehicle_id, start_location, end_location } = req.body;
    const { data, error } = await supabase
        .from('trips')
        .update({
            vehicle_id: vehicle_id,
            start_location: start_location,
            end_location: end_location
        })
        .eq('id', id)
    if(error){
        return res.status(400).json({error: error.message});
    }
    res.status(200).json({message:"Trip updated successfully", trip: data});
}

export const deleteTrip = async(req,res)=>{
    const { id } = req.params;
    const { error } = await supabase
       .from('trips')
       .delete()
       .eq('id', id)

       if(error){
        return res.status(400).json({error: error.message})
       }

       res.status(200).json({message:"Trip is delete"})
}