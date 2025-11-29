import React, { useRef } from 'react';
import { mainsData } from "./assets/Mains";
import { dessertsData } from "./assets/Desserts";
import { snacksData } from "./assets/Snacks";
import { drinksData } from "./assets/Drinks";
import { breakfastsData } from "./assets/BreakFast";
import map from "./assets/map.png";
import emailjs from '@emailjs/browser';
import { toast, ToastContainer } from "react-toastify";

function Restraunt() {
 

  const ContactForm = useRef();
  const MessageForm = useRef();

  const sendMessage = (e) => {
    e.preventDefault()
    
    emailjs
      .sendForm('service_y8uvwgb', 'template_81tqwnj', MessageForm.current, {
        publicKey: 'NmE_jzVMzxbQPYOCB',
      })
      
      .then(
        () => {
          alert('SUCCESS!');
        },
        (error) => {
          alert('FAILED...', error.text);
        },
      );
 }

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_y8uvwgb', 'template_g00mfzf', ContactForm.current, {
        publicKey: 'NmE_jzVMzxbQPYOCB',
      })
      
      .then(
        () => {
          alert('SUCCESS!');
        },
        (error) => {
          alert('FAILED...', error.text);
        },
      );
  };

  return (
    <div className="bg-black text-white h-auto">
      <div className="h-16 flex fixed w-full z-999 bg-black px-5 border-b-1 border-orange-500 justify-between items-center">
        <div className="flex gap-3">
          <img
            src="https://img.freepik.com/premium-vector/restaurant-logo-with-spoon-fork-icon-modern-concept-lines_510136-228.jpg"
            className="h-11"
            alt=""
          />
          <h4 className="text-4xl font-bold">Food Pleasure</h4>
        </div>
        
          <nav className="flex text-2xl font-medium gap-5">
            <a className="cursor-pointer hover:text-orange-400" href="#">
              Home
            </a>
            <a className="cursor-pointer hover:text-orange-400" href="#menu">
              Menu
            </a>
            <a className="cursor-pointer hover:text-orange-400" href="#about">
              About
            </a>
            <a className="cursor-pointer hover:text-orange-400" href="#gallery">
              Gallery
            </a>
            <a className="cursor-pointer hover:text-orange-400" href="#contact">
              Contact
            </a>
          </nav>
          <a href="#table">
            <button className="bg-orange-500 cursor-pointer font-medium rounded-lg p-3">
              Book a Table
            </button>
          </a>
        
      </div>
      <section id="#" className="flex pt-20 flex-col text-center gap-4 px-60">
        <img
          src="https://www.access.sb/app/uploads/2024/05/5-paris-too-restaurant-restaurant-french-mediterranean-min.jpg"
          className="mb-5 h-85 w-full"
          alt=""
        />
        <h4 className="text-4xl font-bold">Welcome to Food Pleasure</h4>
        <p>
          Experience a sympathy of flavours where culinary meets the finest
          local ingredients. Our passion is to create memorable moments through
          exquisite dishes and a warm, inviting ambiance, making every meal &
          celebration
        </p>
        <div className="flex gap-3 font-bold justify-center">
          <a href="#menu">
            <button className="bg-orange-400 rounded-lg p-3 cursor-pointer border-1 border-orange-400 hover:bg-black">
              View our Menu
            </button>
          </a>
          <a href="#gallery">
            <button className="bg-orange-400 rounded-lg p-3 cursor-pointer hover:bg-white text-black">
              View Gallery
            </button>
          </a>
        </div>
      </section>
      <section className="px-40 text-center pt-16" id="menu">
        <h4 className="text-5xl font-bold">Our Menu</h4>
        <p className="mt-3">
          Crafted with passion, from our kitchen to your table.
        </p>

        <div className="flex gap-3 ml-5 mt-10 font-medium text-black ">
          <a className="bg-orange-300 rounded-3xl px-4 py-1" href="#mains">
            Mains
          </a>
          <a className="bg-orange-300 rounded-3xl px-4 py-1" href="#desserts">
            Desserts
          </a>
          <a className="bg-orange-300 rounded-3xl px-4 py-1" href="#snacks">
            Snacks
          </a>
          <a className="bg-orange-300 rounded-3xl px-4 py-1" href="#drinks">
            Drinks
          </a>
        </div>
        <div id="mains">
          <h4 className="text-5xl font-bold pt-15">Mains</h4>
          <div className="grid grid-cols-3 mt-5">
            {mainsData.map((item) => (
              <div
                key={item.id}
                className="p-5 hover:scale-102 cursor-pointer m-1 bg-orange-400/30 rounded-lg flex justify-between text-left flex-col gap-3"
              >
                <img src={item.image} className="h-60 w-full" alt={item.name} />
                <h3 className="text-2xl font-medium">{item.name}</h3>
                <p className="text-gray-500">{item.description}</p>
                <div>
                  <p className="text-right font-medium  text-green-400 text-xl">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="desserts">
          <h4 className="text-5xl font-bold pt-15">Desserts</h4>
          <div className="grid grid-cols-3 mt-5">
            {dessertsData.map((item) => (
              <div
                key={item.id}
                className="p-5 hover:scale-102 cursor-pointer m-1 bg-orange-400/30 rounded-lg flex justify-between text-left flex-col gap-3"
              >
                <img src={item.image} className="h-60 w-full" alt={item.name} />
                <h3 className="text-2xl font-medium">{item.name}</h3>
                <p className="text-gray-500">{item.description}</p>
                <div>
                  <p className="text-right font-medium  text-green-400 text-xl">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="snacks">
          <h4 className="text-5xl font-bold pt-15">Snacks</h4>
          <div className="grid grid-cols-3 mt-5">
            {snacksData.map((item) => (
              <div
                key={item.id}
                className="p-5 hover:scale-102 cursor-pointer m-1 bg-orange-400/30 rounded-lg flex justify-between text-left flex-col gap-3"
              >
                <img src={item.image} className="h-60 w-full" alt={item.name} />
                <h3 className="text-2xl font-medium">{item.name}</h3>
                <p className="text-gray-500">{item.description}</p>
                <div>
                  <p className="text-right font-medium  text-green-400 text-xl">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="breakfast">
          <h4 className="text-5xl font-bold pt-15">Breakfast</h4>
          <div className="grid grid-cols-3 mt-5">
            {breakfastsData.map((item) => (
              <div
                key={item.id}
                className="p-5 hover:scale-102 cursor-pointer m-1 bg-orange-400/30 rounded-lg flex justify-between text-left flex-col gap-3"
              >
                <img src={item.image} className="h-60 w-full" alt={item.name} />
                <h3 className="text-2xl font-medium">{item.name}</h3>
                <p className="text-gray-500">{item.description}</p>
                <div>
                  <p className="text-right font-medium  text-green-400 text-xl">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="drinks">
          <h4 className="text-5xl font-bold pt-15">Drinks</h4>
          <div className="grid grid-cols-3 mt-5">
            {drinksData.map((item) => (
              <div
                key={item.id}
                className="p-5 hover:scale-102 cursor-pointer m-1 bg-orange-400/30 rounded-lg flex justify-between text-left flex-col gap-3"
              >
                <img src={item.image} className="h-60 w-full" alt={item.name} />
                <h3 className="text-2xl font-medium">{item.name}</h3>
                <p className="text-gray-500">{item.description}</p>
                <div>
                  <p className="text-right font-medium  text-green-400 text-xl">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="about" className="px-60 pt-16">
        <h1 className="text-center text-5xl pb-10 font-bold">
          About <span className="text-orange-500">Us</span>
        </h1>
        <div className="flex flex-col px-10 items-center">
          <img
            src="https://www.access.sb/app/uploads/2024/05/5-paris-too-restaurant-restaurant-french-mediterranean-min.jpg"
            className="mb-5 w-full h-85 w-full"
            alt=""
          />
        </div>
        <div className="text-center py-8 px-30">
          <h4 className="text-5xl font-bold">Our Story</h4>
          <p>
            At Food Pleasure, we don’t just serve meals—we create experiences.
            Every dish is crafted with the finest ingredients, handpicked for
            flavor and freshness. Our chefs are passionate artists, blending
            tradition with innovation to delight your senses. Whether you're
            craving comfort food or a daring new taste, we’ve got something to
            satisfy every palate. Come taste the joy of exceptional dining,
            where every bite is a pleasure!
          </p>
        </div>
        <div className="py-10 px-10 border-y-1 border-gray-500 flex gap-7">
          <div>
            <img
              src="https://chefin.com/wp-content/uploads/2021/04/alain-ducasse.jpg"
              className="h-70 w- rounded-xl"
              alt=""
            />
          </div>
          <div className="py-5 w-90">
            <h3 className="text-2xl font-bold font-serif">
              Meet Our Head Chef, Alain Ducasse
            </h3>
            <p className="font-serif text-orange-500 text-xl">
              Director and Co-Founder
            </p>
            <p className="w-134 pt-5">
              {" "}
              With over 15 years of experience in Michelin-starred kitchens,
              Chef Julianne brings a philosophy of simplicity and respect for
              ingredients. Her culinary style is rooted in classic techniques,
              elevated with a creative, contemporary twist that surprises and
              delights every palate. She is dedicated to sourcing from local
              farms and artisans, ensuring every dish is fresh, seasonal, and
              vibrant.
            </p>
          </div>
        </div>
        <div className="py-10 text-center flex flex-col gap-5 px-15">
          <h4 className="text-3xl font-bold font-serif">
            Experience It Yourself
          </h4>
          <p>
            {" "}
            Join us for an unforgettable dining experience. Explore our menu
            crafted with passion, or make a reservation to secure your table.
          </p>
          <a href="#menu">
            <button className="bg-orange-500 font-medium rounded-lg p-3 cursor-pointer border-1 border-orange-500 hover:bg-black">
              View our Menu
            </button>
          </a>
        </div>
      </section>
      <section id="gallery" className="pt-16">
        <h4 className="text-center text-5xl font-bold font-serif">
          A Glimpse Inside
        </h4>
        <p className="text-center pt-3 text-gray-300">
          Explore the moments and meals that define our experience
        </p>
        <div className="h-120 py-10 px-40 flex justify-between gap-2">
          <div className="rounded-lg h-100 w-full">
            <img
              src="https://www.albahotels.co.ke/images/homepage/hero.webp"
              className="w-full h-full rounded-lg"
              alt=""
            />
          </div>
          <div className="grid grid-cols-2 gap-1 rounded-lg h-100 w-full">
            <div className="w-full rounded-lg">
              <img
                src="https://www.cvent.com/sites/default/files/image/2021-08/exterior%20view%20of%20the%20sign%20at%20the%20front%20of%20a%20hotel.jpg"
                className="w-full h-full rounded-lg"
                alt=""
              />
            </div>
            <div className="w-full rounded-lg">
              <img
                src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/336363084.jpg?k=5f3d3a11154643febdf80daff51cedfabb9d5e2f4634ac26d0fef4c716d35e66&o="
                className="w-full h-full rounded-lg"
                alt=""
              />
            </div>
            <div className="w-full rounded-lg">
              <img
                src="https://plus.unsplash.com/premium_photo-1661876403473-64980cbfdf0f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjBpbnRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
                className="w-full h-full rounded-lg"
                alt=""
              />
            </div>
            <div className="w-full rounded-lg">
              <img
                src="https://cdn-cms1.hotelrunner.com/assets/photos/large/02497519-1ac5-4bed-9d83-e49769b0498d.jpg"
                className="w-full h-full rounded-lg"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 h-80 py-3 px-40 gap-2">
          <div className="w-full">
            <img
              src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/336363084.jpg?k=5f3d3a11154643febdf80daff51cedfabb9d5e2f4634ac26d0fef4c716d35e66&o="
              className="w-full h-full"
              alt=""
            />
          </div>
          <div className="w-full">
            <img
              src="https://plus.unsplash.com/premium_photo-1661876403473-64980cbfdf0f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjBpbnRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
              className="w-full h-full"
              alt=""
            />
          </div>
          <div className="w-full">
            <img
              src="https://cdn-cms1.hotelrunner.com/assets/photos/large/02497519-1ac5-4bed-9d83-e49769b0498d.jpg"
              className="w-full h-full"
              alt=""
            />
          </div>
        </div>
        <div className="grid grid-cols-4 h-80 px-40 gap-2">
          <div className="w-full">
            <img
              src="https://cf.bstatic.com/xdata/images/hotel/max1024x768/336363084.jpg?k=5f3d3a11154643febdf80daff51cedfabb9d5e2f4634ac26d0fef4c716d35e66&o="
              className="w-full h-full"
              alt=""
            />
          </div>
          <div className="w-full">
            <img
              src="https://plus.unsplash.com/premium_photo-1661876403473-64980cbfdf0f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG90ZWwlMjBpbnRlcmlvcnxlbnwwfHwwfHx8MA%3D%3D&fm=jpg&q=60&w=3000"
              className="w-full h-full"
              alt=""
            />
          </div>
          <div className="w-full">
            <img
              src="https://cdn-cms1.hotelrunner.com/assets/photos/large/02497519-1ac5-4bed-9d83-e49769b0498d.jpg"
              className="w-full h-full"
              alt=""
            />
          </div>
          <div className="w-full">
            <img
              src="https://cdn-cms1.hotelrunner.com/assets/photos/large/02497519-1ac5-4bed-9d83-e49769b0498d.jpg"
              className="w-full h-full"
              alt=""
            />
          </div>
        </div>
      </section>
      <section id="table" className="pt-16">
        <h4 className="font-bold font-serif text-5xl text-center">
          Book Your Table
        </h4>
        <p className="text-center p-3 text-gray-300">
          Reserve your spot for an unforgettable dining experience.
        </p>
        <div className="py-5 px-40 h-auto">
          <div className="bg-orange-400/20 p-7 w-full h-full rounded-xl">
            <h3 className="text-2xl font-serif font-bold">
              Reservation Details
            </h3>
            <form ref={ContactForm} onSubmit={sendEmail} className="grid grid-cols-2 h-auto py-3">
              <div className="flex flex-col gap-7 h-full px-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="font-medium">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Your Full Name"
                    className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="font-medium">
                    Date
                  </label>
                  <input
                    type="date"
                    name='date'
                    className="bg-orange-500/10 text-gray-400 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="font-medium">
                    Number of guests
                  </label>
                  <input
                    type="number"
                    placeholder="e.g,, 2"
                    min={2}
                    name='guests'
                    max={20}
                    className="adjust-none bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    required
                  />
                </div>
              </div>
              <div className="flex flex-col gap-7 h-full px-2">
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="font-medium">
                    Phone number
                  </label>
                  <input
                    name='phone'
                    type="phone"
                    placeholder="Enter Your Phone number"
                    className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    required
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="font-medium">
                    Time
                  </label>
                  <input
                    type="time"
                    name='time'
                    placeholder="Enter Your Full Name"
                    className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="" className="font-medium">
                    Special Requests(optional)
                  </label>
                  <input
                    type="text"
                    name='request'
                    placeholder="e.g Anniversery, dietry restrictions"
                    className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                  />
                </div>
              </div>
            <button
              className="bg-orange-500 rounded-lg mt-3 cursor-pointer py-2 text-xl w-full font-bold"
              
            >
              Confirm Resesrvation
            </button>
            </form>
          </div>
          <hr className="mt-10 text-orange-400" />
          <div className="py-10 text-center">
            <h3 className="font-serif text-xl font-bold">
              Prefer to book by phone?
            </h3>
            <p className="text-gray-400">
              You can also make a reservation by calling us directly.
            </p>
            <div className="flex justify-center items-center">
              <div className="flex flex-col justify-center items-center py-5 px-20">
                <div className=" bg-orange-500/30 p-3 w-fit text-orange-500 rounded-full">
                  <i className="ri-phone-fill text-3xl"></i>
                </div>
                <h1 className="font-bold py-2 font-serif">Phone</h1>
                <p className="text-gray-400">+(254)745023175</p>
              </div>
              <div className="flex flex-col justify-center items-center py-5 px-20">
                <div className=" bg-orange-500/30 p-3 w-fit text-orange-500 rounded-full">
                  <i className="ri-mail-line text-3xl"></i>
                </div>
                <h1 className="font-bold py-2 font-serif">Email</h1>
                <p className="text-gray-400">foodpleasure@gmail.com</p>
              </div>
              <div className="flex flex-col justify-center items-center py-5 px-20">
                <div className=" bg-orange-500/30 p-3 w-fit text-orange-500 rounded-full">
                  <i className="ri-time-line text-3xl"></i>
                </div>
                <h1 className="font-bold py-2 font-serif">Operating Hours</h1>
                <p className="text-gray-400">Mon-Sun:8:00AM-10:30PM</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="px-40 pt-16 font-serif">
        <h1 className="text-5xl font-bold">Contact&Information</h1>
        <p className="py-5 text-gray-400 font-serif">
          We love to hear from you. Find us at our location below or send us a
          message.
        </p>
        <div className="">
          <a href="https://maps.app.goo.gl/3mYEZA22ZRd6U27i7" target="blank">
            <img src={map} alt="" className="h-120 w-full rounded-lg" />
          </a>

          <div className="flex flex-col w-full h-full pt-10">
            <h1 className="font-serif text-center font-bold text-3xl">
              Send Us a Message
            </h1>
            <p className="py-3 text-gray-400 text-center font-serif">
              Having question or a special request? Let us know.
            </p>
            <div className="grid grid-cols-2 gap-5 pb-10">
              <div className="">
                <h4 className="text-4xl font-bold">Get in Touch</h4>
                <p>
                  If you encounter any broken problem or have complaints or
                  suggestions, feel free to reach out — I’m always ready to
                  listen.
                </p>
                <h4 className="text-2xl font-bold mt-5">Contact information</h4>
                <div className="flex flex-col">
                  <a href="mailto:mesutabdi25@gmail.com"><i className="ri-mail-line text-xl"> mesutabdi25@gmail.com</i></a>
                  <i className="ri-earth-line text-xl">
                    {" "}
                    Connect with me on social media
                  </i>

                  <div className="flex mt-3">
                    <ul className="flex list-none">
                      <li className="h-8 w-8 border-1 rounded-4xl hover:bg-orange-500/60 cursor-pointer mx-2 flex justify-center items-center text-xl">
                        <a
                          href="https://www.instagram.com/mesut.ozil.260/"
                          target="blank"
                        >
                          <i className="ri-instagram-line"></i>
                        </a>
                      </li>
                      <li className="h-8 w-8 border-1 rounded-4xl hover:bg-orange-500/60 cursor-pointer mx-2 flex justify-center items-center text-xl">
                        <a
                          href="https://www.tiktok.com/@mesut.abdi4?is_from_webapp=1&sender_device=pc"
                          target="blank"
                        >
                          <i className="ri-tiktok-fill"></i>
                        </a>
                      </li>
                      <li className="h-8 w-8 border-1 rounded-4xl hover:bg-orange-500/60 cursor-pointer mx-2 flex justify-center items-center text-xl">
                        <a href="https://wa.me/+254745023175" target="blank">
                          <i className="ri-whatsapp-line"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="flex flex-col h-auto w-full">
                <form ref={MessageForm} onSubmit={sendMessage}>
                <div className="flex flex-col gap-7 h-full px-2">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="" className="font-medium">
                      Full Name
                    </label>
                      <input
                        name='fullname'
                      type="text"
                      placeholder="Enter Your Full Name"
                      className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="" className="font-medium">
                      Email
                    </label>
                    <input
                        type="email"
                        name='email'
                      placeholder="Enter Your Email"
                      className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="" className="font-medium">
                      Subject
                    </label>
                    <input
                        type="text"
                        name='subject'
                      placeholder="Subject"
                      className="bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label htmlFor="" className="font-medium">
                      Message
                    </label>
                    <textarea
                        type="text"
                        required
                        name='messages'
                      placeholder="Enter your message here..."
                      className="h-30 bg-orange-500/10 outline-none px-2 border-1 border-orange-400 py-3 rounded-lg resize-none"
                    />
                  </div>
                  <button className="font-bold w-full bg-orange-500 rounded-lg cursor-pointer py-2 text-xl" type='submit'>
                    Send Message
                  </button>
                  </div>
                  </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex justify-center items-center border-t-1 h-14 border-orange-500">
        <p>Copyright @ 2025 - All Rights Reserved</p>
      </section>
      <ToastContainer />
    </div>
  );
}

export default Restraunt;