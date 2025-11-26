import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
  <h1>Home Page Working</h1>
<Link to="/about"><button>About</button></Link>

<Link to="/service"><button>Service</button></Link>
    
    </>

  
);
};

export default Home;
