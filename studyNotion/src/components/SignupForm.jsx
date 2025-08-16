import React, { useState } from 'react'
import toast from 'react-hot-toast'
import {AiOutlineEyeInvisible, AiOutlineEye} from 'react-icons/ai'
import { useNavigate } from 'react-router-dom'

const SignupForm = ({setIsLoggedIn}) => {
    const [formData, setFormData] = useState({
        firstName:'',
        lastName:'',
        email:'',
        password:'',
        confirmPassword:''
    })
    
    const navigate = useNavigate()

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false); 

    const [accountType, setAccountType] = useState('student');

    function changeHandler(event){
        setFormData( (prevData) =>(
            {
                ...prevData,
                [event.target.name]:event.target.value
            }
        ))
    }
    
    function submitHandler(event){
        event.preventDefault()
        if(formData.password != formData.confirmPassword){
            toast.error("Password do not match")
            return
        }

        setIsLoggedIn(true)
        toast.success('Account Created')
        const accountData = {
            ...formData
        }

        const finalData = {
            ...accountData,
            accountType
        }
        console.log('printing Final account data')
        console.log(finalData)

        navigate('/dashboard')

    }

  return (
    <div>
      {/* student-instructor tab */}
      <div className='flex bg-slate-800 p-1 gap-x-1 my-6 rounded-full max-w-max'>

        <button 
        className={`${accountType === 'student' ? 
        'bg-slate-900 text-slate-50' : 
        'bg-transparent text-slate-400'} py-2 px-5 rounded-full transition-all duration-200`}
        onClick={() => setAccountType('student')}>
            Student
        </button>

        <button 
        className={`${accountType === 'instructor' ? 
        'bg-slate-900 text-slate-50' : 
        'bg-transparent text-slate-400'} py-2 px-5 rounded-full transition-all duration-200`}
        onClick={() => setAccountType('instructor')}>
            Instructor
        </button>

      </div>

      <form onSubmit={submitHandler}>
        {/* firstName and lastName */}
        <div className='flex gap-x-4 mt-4'>

            <label className='w-full mt-4'>
            <p className='text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]'>
                First Name <sup className='text-pink-200'>*</sup></p>
            <input
                required
                type='text'
                placeholder='Enter First Name'
                name='firstName'
                onChange={changeHandler}
                value={formData.firstName}
                className='bg-gray-800 rounded-[0.5rem] text-slate-50 w-full p-[12px]'
            />
            </label>

            <label className='w-full mt-4'>
                <p className='text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]'>
                Last Name <sup className='text-pink-200'>*</sup></p>
                <input
                    required
                    type='text'
                    placeholder='Enter Last Name'
                    name='lastName'
                    onChange={changeHandler}
                    value={formData.lastName}
                    className='bg-gray-800 rounded-[0.5rem] text-slate-50 w-full p-[12px]'
                />
            </label>
        </div>
        {/* email Address */}
        <div className='mt-4'>
            <label className='w-full mt-4'>
                <p className='text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]'>
                    Email Address <sup className='text-pink-200'>*</sup></p>
                <input
                    required
                    type='email'
                    placeholder='Enter email Address'
                    name='email'
                    onChange={changeHandler}
                    value={formData.email}
                    className='bg-gray-800 rounded-[0.5rem] text-slate-50 w-full p-[12px]'
                />
            </label>
        </div>
        

        {/* createPassword and confirmPassword */}
        <div className='flex justify-between mt-4'>
            <label className='relative'>
                <p className='text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]'>
                    Create Password<sup className='text-pink-200'>*</sup></p>
                <input
                    required
                    type={showPassword ? ('text'): ('password')}
                    placeholder='Enter Password'
                    name='password'
                    onChange={changeHandler}
                    value={formData.password}
                    className='bg-gray-800 rounded-[0.5rem] text-slate-50 w-full p-[12px]'
                />
                <span 
                className='absolute right-3 top-[38px] cursor-pointer'
                onClick={() => setShowPassword((prev) => !prev)}>
                    {showPassword ? 

                    (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>) : 

                    (<AiOutlineEye fontSize={24} fill='#AFB2BF'/>)}
                </span>
            </label>

            <label className='relative'>
                <p className='text-[0.875rem] text-slate-50 mb-1 leading-[1.375rem]'>
                    Confirm Password<sup className='text-pink-200'>*</sup></p>
                <input
                    required
                    type={showConfirmPassword ? ('text'): ('password')}
                    placeholder='Confirm Password'
                    name='confirmPassword'
                    onChange={changeHandler}
                    value={formData.confirmPassword}
                    className='bg-gray-800 rounded-[0.5rem] text-slate-50 w-full p-[12px]'
                />
                <span 
                className='absolute right-3 top-[38px] cursor-pointer'
                onClick={() => setShowConfirmPassword((prev) => !prev)}>
                    {showConfirmPassword ? 

                    (<AiOutlineEyeInvisible fontSize={24} fill='#AFB2BF'/>) : 

                    (<AiOutlineEye fontSize={24} fill='#AFB2BF'/>)}
                </span>
            </label>
        </div>

        <button className=' w-full bg-yellow-300 rounded-[8px] font-medium text-black px-[12px] py-[8px] mt-6'>
            Create Account
        </button>
 
      </form>
    </div>
  )
}

export default SignupForm
