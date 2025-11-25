import React from "react";
import "./Events.css";
import SpotlightCard from '../../assets/SpotlightCard';
import { Link } from "react-router-dom";
import { motion } from 'framer-motion';
import "../../index.css";
const Events = () => {
  return (
    <><div className="events-background">
       
        <motion.h2
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
            delay: 0.4,
          }}
          className="events-title"
        >
          Events
        </motion.h2>
         <div className="events-container">
         <motion.div
            className="events-list"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.4,
            }}
          >
        <SpotlightCard className="custom-spotlight-card1" spotlightColor="rgba(0, 229, 255, 0.2)">
      
         
            <h3>Literature & Cultural</h3>
            <div className="list1">
              <ul>
                <li> <a href='/Eventslist/literature/finearts.html'>Fine Arts</a></li>
                <li><a href='/Eventslist/literature/musicnband.html'>Music and Band(Solo and Group)</a></li>
                <li><a href="/Eventslist/literature/dance.html">Dance(Solo and Group)</a></li>
                <li><a href='/Eventslist/literature/event1.html'>Dramatics</a></li>
                <li><a href='/Eventslist/literature/fashionshow.html'>Fashion Show</a></li>
                <li><a href='/Eventslist/literature/tekcrafts.html'>Tekraft Events</a></li>
                <li><a href='/Eventslist/literature/musicnband.html'>Literary Events</a></li>
              </ul>
            </div>
          
      
          </SpotlightCard>
          </motion.div>
           <motion.div
            className="events-list2"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.5,
            }}
          >
           <SpotlightCard className="custom-spotlight-card2" spotlightColor="rgba(0, 229, 255, 0.2)"style={{height:'400px'}}>
         
            <h3 style={{marginTop:'10px'}}>Technical</h3>
            <div className="list1" >
              <ul>
                <li><a href='/Eventslist/technical/civil.html'>Civil Carnival(CE)</a></li>
                <li><a href='/Eventslist/technical/check.html'>ChECK(CHE)</a></li>
                <li>Vidyut Tarang(EEE)</li>
                <li>CIS'SOIRE</li>
                <li>TECHSPARDHA(ECE)</li>
                <li>MANMEET(MBA)</li>
                <li>MECHMANTRA</li>
              </ul>
            </div>
          
          </SpotlightCard>
          </motion.div>
          <motion.div
            className="events-list3"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.08 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 10,
              delay: 0.6,
            }}
          >
           <SpotlightCard className="custom-spotlight-card3" spotlightColor="rgba(0, 229, 255, 0.2)"style={{height:'400px'}}>
          
            <h3>Sports</h3>
            <div className="list1">
              <h4>
                <i>BoysEvents</i>
              </h4>
              <ul>
                <li><a href='/Eventslist/sports/sports.html'>Basketball</a></li>
                <li><a href='/Eventslist/sports/sports.html'>Volleyball</a></li>
                <li><a href='/Eventslist/sports/sports.html'>Table Tennis</a></li>
              </ul>
              <h4>
                Girls-Events
              </h4>
              <ul>
                <li><a href='/Eventslist/sports/sports.html'>Throwball</a></li>
                <li><a href='/Eventslist/sports/sports.html'>Tennikoit</a></li>
                <li><a href='/Eventslist/sports/sports.html'>Table Tennis</a></li>
              </ul>
            </div>
          
          </SpotlightCard>
          </motion.div>
        </div>
       
</div>

    </>
  );
};
export default Events;
