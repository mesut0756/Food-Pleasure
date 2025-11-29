import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';

export const ContactUs = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_y8uvwgb', 'template_11so61e', form.current, {
        publicKey: 'NmE_jzVMzxbQPYOCB',
      })
      .then(
        () => {
          console.log('SUCCESS!');
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <form ref={form} onSubmit={sendEmail} className='flex flex-col text-white bg-black'>
      <label>Name</label>
      <input className='border-1' type="text" name="user_name" />
      <label>Email</label>
      <input className='border-1' type="email" name="user_email" />
      <label>Message</label>
      <textarea name="message" />
      <input className='border-1' type="submit" value="Send" />
    </form>
  );
};