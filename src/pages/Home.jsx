import React from 'react'
import Topnav from '../Component/Topnav';
import Banner from '../Component/Banner';
import Info from '../Component/Info';
import Grid from '../Component/Grid';

export default function Home() {
  return (
    <main >
        <Topnav />
        <Banner />
        <Info />
        <Grid />
      
    </main>
  )
};
