import {useForm} from "react-hook-form"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod";
import studentSchema from '../lib/studentSchema'

const StudentForm = ({addOn}) => {
    const { register, reset, handleSubmit, formState: { errors } } = useForm({resolver:zodResolver(studentSchema)})

    const submit=(data)=>{
        addOn(data);
        reset();
    }

    const inputStyle = {
        width: '100%',
        padding: '3px 5px',
        fontSize: '12px',
        border: '1px solid #4a5568',
        background: '#f0f2f5',
        color: '#2d3748',
        outline: 'none',
        boxSizing: 'border-box',
    }

    return(
        <div style={{
            width: '200px',
            background: '#e8eaed',
            border: '3px solid #1a2a4a',
            padding: '5px 10px 5px 10px',
            boxSizing: 'border-box',
            margin: '12px 12px 0px 12px',
        }}>
            <form onSubmit={handleSubmit(submit)} style={{display:'flex', flexDirection:'column', gap:'2px'}}>
                <input {...register("name")} placeholder="enter the name" style={inputStyle}/>
                {errors.name && <p style={{color:'red', fontSize:'10px', margin:0}}>{errors.name.message}</p>}

                <input {...register("email")} placeholder="enter the email" style={inputStyle}/>
                {errors.email && <p style={{color:'red', fontSize:'10px', margin:0}}>{errors.email.message}</p>}

                <input {...register("age")} placeholder="enter the age" style={inputStyle}/>
                {errors.age && <p style={{color:'red', fontSize:'10px', margin:0}}>{errors.age.message}</p>}

                <select {...register("course")} style={inputStyle}>
                    <option value="">Select a course</option>
                    <option>CSE</option>
                    <option>IT</option>
                    <option>ECE</option>
                    <option>EEE</option>
                </select>
                {errors.course && <p style={{color:'red', fontSize:'10px', margin:0}}>{errors.course.message}</p>}

                <button type="submit" style={{
                    marginTop: '3px',
                    padding: '3px 10px',
                    background: '#2a52be',
                    color: '#fff',
                    fontSize: '12px',
                    border: 'none',
                    cursor: 'pointer',
                    alignSelf: 'flex-start',
                }}>Add Student</button>
            </form>
        </div>
    )
}

export default StudentForm
