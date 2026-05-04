import 'bootstrap/dist/css/bootstrap.min.css'

import Header from '../components/Header';
import Footer from '../components/Footer';


import {Link} from "react-router-dom"

export default function Restaurants() {
  return (
    
    <>
    <Header/>
    <main className="container py-4">
        <p class="fs-1">Featured Styas</p>


      <div>
        <div className="card mb-3" style={{maxwidth: "540px"}}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src='https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D' className="img-fluid rounded-start" alt="Restaurant interior"/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Luxurious Taj Mahal View Apartment</h5>
        <p className="card-text">Wake up to a breathtaking view of the Taj Mahal from this luxurious apartment. Explore the rich history and beauty of this iconic monument right from your window.</p>
        <p className="card-text"><small className="text-body-secondary">Last updated 3 mins ago</small></p>
        <Link to="/stays/1" className="btm btn-primary">see more</Link>
      </div>
    </div>
  </div>
</div>












      <div className="card mb-3" style={{maxwidth: "540px"}}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src='https://plus.unsplash.com/premium_photo-1670984935550-5ce2e220977a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D' className="img-fluid rounded-start" alt="Restaurant interior"/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Cozy Retreat in the Mountains</h5>
        <p className="card-text">scape to nature with this cozy mountain retreat. Enjoy tranquility and stunning views while being surrounded by lush forests and fresh mountain air.</p>
        <p className="card-text"><small className="text-body-secondary">Last updated 10 mins ago</small></p>
        <Link to="/stays/2" className="btm btn-primary">see more</Link>
      </div>
    </div>
  </div>
</div>






     <div className="card mb-3" style={{maxwidth: "540px"}}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src='https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D' className="img-fluid rounded-start" alt="Restaurant interior"/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Seaside Villa with Private Beach Access</h5>
        <p className="card-text">ndulge in luxury with this stunning seaside villa. Relax on pristine beaches, take a dip in the private pool, and soak up the sun in this exclusive coastal retreat.</p>
        <p className="card-text"><small className="text-body-secondary">Last updated 15 mins ago</small></p>
        <Link to="/stays/3" className="btm btn-primary">see more</Link>
      </div>
    </div>
  </div>
</div>



















        


        <div className="card mb-3" style={{maxwidth: "540px"}}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src='https://images.unsplash.com/photo-1538334421852-687c439c92f4?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjV8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D' className="img-fluid rounded-start" alt="Restaurant interior"/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Modern Loft in the City Center</h5>
        <p className="card-text">Experience urban living at its finest with this modern loft. Conveniently located in the city center, it offers style, comfort, and easy access to dining and entertainment options.</p>
        <p className="card-text"><small className="text-body-secondary">Last updated 20 mins ago</small></p>
        <Link to="/stays/4" className="btm btn-primary">see more</Link>
      </div>
    </div>
  </div>
</div>
</div>


    

     
   

      

    </main>
    <Footer/>
    </>
    
  );
}