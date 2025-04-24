import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
import  styles from './HomeView.module.css';


export default function HomeView() {
  const user = useContext(UserContext);
  const imgPath = 'src/assets/images/chefftossing.jpg';


  return (
    <div id='home-page' className={styles.homeContainer}>
      <h1 className='homeTitle'>The Saucy Slice</h1>
      <br />
      <p className={styles.homeSlogan}>Get Sauced!</p>
      <p className={styles.homeJoke}>No Pinapple on Pizza Allowed Here!</p>
      <div id='homeImg' className={styles.imgGrid}></div>
      <img className='home-pictures' src={imgPath} alt='dynamic image'></img>
     
     
    </div>
  );
}