'use client'

import React, { useEffect, useState } from 'react'
import { FaGithubAlt } from "react-icons/fa";
import axios from 'axios';
import CustomText from '@/components/CustomText';
import { ColorRing } from 'react-loader-spinner';

export default function page() {

  const [searchtext, setSearchtext] = React.useState("")
  const [errorData, setErrorData] = React.useState({
    isError: false,
    errMessage: '',
  })
  const [isLoading, setIsLoading] = React.useState(false)
  const [userData, setUserData] = useState({})

  const searchUser = async() => {
    await axios.get(`https://api.github.com/users/${searchtext}`)
    .then(response => {
      console.log(response.data, 'THIS IS RESPOES')
      setUserData(response.data)
      setIsLoading(false)
      setErrorData({
        isError: false,
        errMessage: '',
      })
    })
    .catch(e => {
      console.log('Error in getting response', e.message)
      setIsLoading(false)
      setErrorData({
        isError: true,
        errMessage: e.message ?? 'Invalid user or check your internet connection',
      })
    })
  }

  useEffect(() => {
    if (searchtext.length) {
      setIsLoading(true);

      const handler = setTimeout(() => {
        console.log('EXECUTED AFTER 500 MS OF INACTIVITY');

        const fetchUser = async () => {
          await searchUser();
          setIsLoading(false); // set loading to false after search
        };

        fetchUser();
      }, 500);

      return () => {
        clearTimeout(handler);
      };
    } else {
      setIsLoading(false);
    }
  }, [searchtext]);


  const { errMessage, isError } = errorData
  const {
    avatar_url, name,
    bio, location,followers,
    following,
  } = userData
  return (
    <div className='bg-white flex flex-col align-center justify-center m-5'>
      <div className='flex flex-row align-center'>
        <FaGithubAlt
          size={20}
          color='black'
        />
        <p className='text-black ml-2'>Git Search</p>
      </div>
      <input
        onChange={(e) => {
          setSearchtext(e.target.value)
        }}
        className='border-2 pl-3 pt-1 pb-1 border-black w-50 flex justify-center text-black rounded-2xl'
      />
      {
        (isError && !isLoading) ? (
          <CustomText>{errMessage}</CustomText>
        ) : null
      }
      <ColorRing
        visible={isLoading}
        height="80"
        width="80"
        ariaLabel="color-ring-loading"
        wrapperStyle={{}}
        wrapperClass="color-ring-wrapper"
        colors={['#2dba4e', '#2b3137', '#24292e']}
        />
      {
        !searchtext.length ? (
          <CustomText>Please enter a input</CustomText>
        ) : null
      }
      {
        (Object.values(userData).length && !isError && searchtext.length) ? (
          <div>
            <img
              src={avatar_url}
              width={100}
              height={100}
            />
            <CustomText>Name: {name ?? 'No name found'}</CustomText>
            <CustomText>Bio: {bio ?? 'No Bio Found'}</CustomText>
            <CustomText>Location: {location ?? 'No Location Found'}</CustomText>
            <CustomText>Followers: {followers}</CustomText>
            <CustomText>Following: {following}</CustomText>
          </div>
        ) : null
      }
    </div>
  )
}
