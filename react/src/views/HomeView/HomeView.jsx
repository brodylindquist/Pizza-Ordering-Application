import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
import  styles from './HomeView.module.css';
import Slider from '../../components/HomeSlides/Slider';


export default function HomeView() {
  const user = useContext(UserContext);
 


  return (
    <div id='home-page' className={styles.homeContainer}>
      <h1 className='homeTitle'>The Saucy Slice</h1>
      <br />
      <p className={styles.homeSlogan}>Get Sauced!</p>
      <p className={styles.homeJoke}>No Pinapple on Pizza Allowed Here!</p>
      <Slider/>
      
     
     
    </div>
  );
}